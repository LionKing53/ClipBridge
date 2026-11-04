import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, rm, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { X509Certificate } from 'node:crypto';
import { createDeviceCertificate } from '../src/device-certificate.js';
import { createLocalServices } from '../src/local-services.js';
import { resolveRuntime } from '../src/runtime-context.js';
import { networkKey } from '../src/network-policy.js';
import { testCA } from './support/public-ca.js';
const net = {id:'{11111111-1111-1111-1111-111111111111}',name:'Demo Network',interfaceAlias:'WLAN',interfaceDescription:'Demo Adapter',category:'Private',address:'192.168.50.2',prefixLength:24};
const deferred = () => { let resolve; const promise = new Promise(r=>resolve=r); return {promise,resolve}; };
async function fixture(t, overrides={}) {
  const root=await mkdtemp(path.join(os.tmpdir(),'ClipBridge-device-certificate-'));
  t.after(()=>rm(root,{recursive:true,force:true}));
  const context=resolveRuntime({env:{LOCALAPPDATA:path.join(root,'local'),CLIPBRIDGE_MODE:'test',CLIPBRIDGE_DATA_ROOT:path.join(root,'data'),CLIPBRIDGE_API_PORT:'46145',CLIPBRIDGE_DESKTOP_PORT:'46146',CLIPBRIDGE_LOCAL_PORT:'46147'}});
  await mkdir(context.dataRoot);
  let networks=[{...net}], state={configured:true,state:'ready',address:net.address,allowedNetworks:[{key:networkKey(net),active:true}]}, now=Date.now();
  let grants=0, boots=0, closes=0, guard, requestedPort;
  const adapters={context,status:()=>state,networkReader:async()=>networks,grantPermission:async()=>{grants++;},readCertificate:async()=>testCA,now:()=>now,
    startBootstrap:async options=>{boots++;guard=options.isAllowed;requestedPort=options.port;return {url:'http://example.invalid/certificate/synthetic.cer',expiresAt:now+120000,close:async()=>{closes++;}};},...overrides};
  const service=await createDeviceCertificate(adapters);t.after(()=>service.close());
  return {root,context,service,adapters,setNetworks:value=>networks=value,setState:value=>state=value,advance:value=>now+=value,
    counts:()=>({grants,boots,closes,requestedPort}),allowed:address=>guard({socket:{remoteAddress:address}})};
}
test('another-device session reuses public CA, has no device key/registration and requires explicit trust confirmation',async t=>{
  const f=await fixture(t);
  const sentinel=path.join(f.context.dataRoot,'identity-sentinel');await writeFile(sentinel,'synthetic unchanged identity');
  await assert.rejects(f.service.begin({confirmed:false}));assert.equal(f.counts().grants,0);
  await f.service.begin({confirmed:true});
  const state=f.service.status();assert.equal(state.phase,'certificate');assert.equal(state.sharedAccessKey,true);assert.equal(state.deviceRegistered,false);
  assert.equal(state.fingerprint,new X509Certificate(testCA).fingerprint256);assert.equal(f.counts().requestedPort,f.context.ports.local+1);
  assert.equal(JSON.stringify(state).includes('Bearer'),false);assert.equal(await f.allowed('192.168.50.30'),true);assert.equal(await f.allowed('192.168.51.30'),false);
  await assert.rejects(f.service.confirm({confirmedTrust:true,fingerprintFromPhone:'wrong'}),{code:'ERR_FINGERPRINT_MISMATCH'});
  await f.service.confirm({confirmedTrust:true,fingerprintFromPhone:state.fingerprint.replaceAll(':','').toLowerCase()});
  assert.equal(f.service.status().phase,'complete');assert.equal(f.service.status().phoneEndToEndVerified,false);
  assert.equal(f.service.status().downloadUrl,undefined);assert.equal(f.counts().closes,1);assert.equal(await readFile(sentinel,'utf8'),'synthetic unchanged identity');
});
test('untrusted/Public/changed networks and cancelled permissions cannot create a certificate listener',async t=>{
  for (const kind of ['untrusted','public','changed']) {
    const f=await fixture(t);
    if(kind==='untrusted')f.setState({configured:true,state:'ready',address:net.address,allowedNetworks:[]});
    else f.setNetworks([{...net,...(kind==='public'?{category:'Public'}:{address:'192.168.60.2'})}]);
    await assert.rejects(f.service.begin({confirmed:true}),{code:'ERR_NETWORK_CHANGED'});assert.equal(f.counts().boots,0);
  }
  const f=await fixture(t,{grantPermission:async()=>{throw Object.assign(new Error('synthetic'),{code:'ERR_PERMISSION_CANCELLED'});}});
  await assert.rejects(f.service.begin({confirmed:true}),{code:'ERR_PERMISSION_CANCELLED'});assert.equal(f.counts().boots,0);assert.equal(f.service.status().busy,false);
});
test('network revocation is checked per download, sessions expire and renewal/cancel close old links',async t=>{
  const f=await fixture(t);await f.service.begin({confirmed:true});
  f.setState({configured:true,state:'ready',address:net.address,allowedNetworks:[]});assert.equal(await f.allowed('192.168.50.30'),false);
  f.setState({configured:true,state:'ready',address:net.address,allowedNetworks:[{key:networkKey(net),active:true}]});
  f.advance(130000);assert.equal(f.service.status().phase,'expired');
  await assert.rejects(f.service.confirm({confirmedTrust:true,fingerprintFromPhone:f.service.status().fingerprint}),{code:'ERR_CERTIFICATE_SESSION'});
  await f.service.begin({confirmed:true});assert.equal(f.counts().closes,1);
  await f.service.cancel();assert.equal(f.counts().closes,2);assert.equal(f.service.status().downloadUrl,undefined);
});
test('closing during a permission prompt drains it and cannot open a late download listener',async t=>{
  const entered=deferred(),finish=deferred();
  const f=await fixture(t,{grantPermission:async()=>{entered.resolve();await finish.promise;}});
  const begin=f.service.begin({confirmed:true}), rejected=assert.rejects(begin);
  await entered.promise;const close=f.service.close();finish.resolve();await rejected;await close;
  assert.equal(f.counts().boots,0);await assert.rejects(f.service.begin({confirmed:true}));
});
test('configured local services add a certificate session without recreating identity, closing TLS or changing configuration',async t=>{
  const f=await fixture(t);let tlsCloses=0,grants=0;
  await mkdir(path.join(f.context.dataRoot,'lan'));const file=path.join(f.context.dataRoot,'lan/config.json');await writeFile(file,'{"synthetic":"unchanged"}');
  const service=await createLocalServices(f.context,{}, {factory:async()=>({status:f.adapters.status,close:async()=>{tlsCloses++;},handleSetup:()=>false}),networkReader:f.adapters.networkReader,
    prepareIdentity:async()=>{throw new Error('Identity must not be prepared');},manager:async()=>{throw new Error('Trust config must not be changed');},
    readCertificate:f.adapters.readCertificate,startBootstrap:f.adapters.startBootstrap,grantCertificatePermission:async()=>{grants++;}});
  try {
    await service.deviceCertificate.begin({confirmed:true});assert.equal(grants,1);assert.equal(tlsCloses,0);
    assert.equal(await readFile(file,'utf8'),'{"synthetic":"unchanged"}');await service.deviceCertificate.cancel();assert.equal(tlsCloses,0);
  }finally{await service.close();}
  assert.equal(tlsCloses,1);
});
