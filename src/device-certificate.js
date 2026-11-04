import { X509Certificate } from 'node:crypto';
import { assertRuntimeContext } from './runtime-context.js';
import { networkKey, matchesApprovedNetwork, canTrust } from './network-policy.js';
import { sameSubnet } from './local-network.js';
import { operationError } from './errors.js';

// A certificate-delivery session, NOT a device registry or credential issuer.
// Never prepares identity, rotates a key, rewrites setup state or restarts TLS.
export async function createDeviceCertificate({ context, status: localStatus, networkReader, grantPermission, readCertificate, startBootstrap, now = Date.now }) {
  assertRuntimeContext(context);
  for (const fn of [localStatus, networkReader, grantPermission, readCertificate, startBootstrap]) if (typeof fn !== 'function') throw new Error('Complete certificate-session adapters required.');
  let phase = 'idle', transport, fingerprint, selectedNetwork, busy = false, closed = false, closing;
  const pending = new Set();
  const checkpoint = () => { if (closed) throw operationError('ERR_CERTIFICATE_SESSION'); };
  const status = () => ({ phase: transport && now() >= transport.expiresAt ? 'expired' : phase, busy,
    available: !closed && localStatus().state === 'ready', sharedAccessKey: true, deviceRegistered: false, phoneEndToEndVerified: false,
    ...(transport ? { downloadUrl: transport.url, fingerprint, expiresAt: transport.expiresAt } : {}) });
  async function selected() {
    const state = localStatus();
    if (state.state !== 'ready' || !state.configured) throw operationError('ERR_NETWORK_CHANGED');
    const keys = new Set((state.allowedNetworks || []).filter(net => net.active).map(net => net.key));
    const network = (await networkReader()).find(net => canTrust(net) && net.category === 'Private' &&
      net.address === state.address && keys.has(networkKey(net)));
    if (!network) throw operationError('ERR_NETWORK_CHANGED');
    return network;
  }
  const same = (a, b) => matchesApprovedNetwork(a,b) && a.address === b.address && a.prefixLength === b.prefixLength;
  const actions = {
    async begin({ confirmed } = {}) {
      if (confirmed !== true || busy) throw operationError('ERR_CERTIFICATE_SESSION');
      busy = true;
      try {
        await transport?.close(); transport = null; fingerprint = undefined; phase = 'preparing';
        const network = await selected(); checkpoint();
        // Repair fixed, owned rules on an already trusted Private network only.
        await grantPermission(network); checkpoint();
        if (!same(network, await selected())) throw operationError('ERR_NETWORK_CHANGED');
        const certificate = await readCertificate(); checkpoint();
        fingerprint = new X509Certificate(certificate).fingerprint256;
        transport = await startBootstrap({ context, certificate, address: network.address,
          // Existing runtime ports/identity remain unchanged. local+1 is reserved
          // solely for bounded public-CA download, alongside the running TLS port.
          port: context.ports.local + 1,
          isAllowed: async req => {
            try { const current = await selected(); return !closed && same(network,current) && sameSubnet(req.socket.remoteAddress,current.address,current.prefixLength); }
            catch { return false; }
          } });
        checkpoint(); selectedNetwork = network; phase = 'certificate'; busy = false; return status();
      } catch (error) { await transport?.close(); transport = null; fingerprint = undefined; phase = 'idle'; throw error; }
      finally { busy = false; }
    },
    async confirm({ fingerprintFromPhone, confirmedTrust } = {}) {
      if (busy || !transport || now() >= transport.expiresAt || phase !== 'certificate') throw operationError('ERR_CERTIFICATE_SESSION');
      const normalize = value => String(value || '').replace(/[:\s]/g,'').toUpperCase();
      if (confirmedTrust !== true || normalize(fingerprintFromPhone) !== normalize(fingerprint)) throw operationError('ERR_FINGERPRINT_MISMATCH');
      busy = true;
      try {
        if (!same(selectedNetwork,await selected())) throw operationError('ERR_NETWORK_CHANGED');
        checkpoint(); await transport.close(); transport = null; fingerprint = undefined; phase = 'complete'; busy = false; return status();
      }
      finally { busy = false; }
    },
    async cancel() {
      if (busy) throw operationError('ERR_CERTIFICATE_SESSION');
      busy = true;
      try { await transport?.close(); transport = null; fingerprint = undefined; phase = 'idle'; return status(); }
      finally { busy = false; }
    }
  };
  return { status, ...Object.fromEntries(Object.entries(actions).map(([name,fn]) => [name, (...args) => {
    if (closed) return Promise.reject(operationError('ERR_CERTIFICATE_SESSION'));
    const task = Promise.resolve().then(() => { checkpoint(); return fn(...args); });
    pending.add(task); void task.then(() => pending.delete(task), () => pending.delete(task)); return task;
  }])), close() {
    closed = true;
    return closing ||= (async () => { await Promise.allSettled([...pending]); await transport?.close(); transport = null; fingerprint = undefined; })();
  } };
}
