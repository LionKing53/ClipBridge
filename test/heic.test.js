import assert from 'node:assert/strict';
import test from 'node:test';
import { normalizeIncomingImage } from '../src/heic.js';

test('only HEIC/HEIF image uploads are converted and named PNG', async () => {
  const png = Buffer.from('synthetic decoder output');
  for (const mimeType of ['image/heic', 'image/heif']) {
    const item = { type: 'image', data: Buffer.from('input'), mimeType, filename: 'notes.HEIC', size: 5 };
    const image = await normalizeIncomingImage(item, async input => {
      assert.equal(input, item.data);
      return png;
    });
    assert.deepEqual(image, { type: 'image', data: png, mimeType: 'image/png', filename: 'notes.png', size: png.length });
  }
  for (const item of [{ type: 'image', mimeType: 'image/jpeg' }, { type: 'image', mimeType: 'image/png' },
    { type: 'text' }, { type: 'file', mimeType: 'image/heic' }]) {
    assert.equal(await normalizeIncomingImage(item, () => assert.fail('Unexpected decode')), item);
  }
});
