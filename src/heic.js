import { execFile } from 'node:child_process';
import path from 'node:path';

const IMAGE_TYPES = new Set(['image/heic', 'image/heif']);
const MAX_PNG_BYTES = 64 * 1024 * 1024;
const PNG_SIGNATURE = Buffer.from('89504e470d0a1a0a', 'hex');

// Windows discovers the HEIF decoder through WIC. Only image bytes cross the
// process boundary. This helper never opens the clipboard or takes file paths.
const convertScript = [
  "$ErrorActionPreference = 'Stop'",
  'Add-Type -AssemblyName PresentationCore',
  '$inputStream = New-Object IO.MemoryStream',
  '[Console]::OpenStandardInput().CopyTo($inputStream)',
  '$inputStream.Position = 0',
  '$decoder = [Windows.Media.Imaging.BitmapDecoder]::Create($inputStream, [Windows.Media.Imaging.BitmapCreateOptions]::PreservePixelFormat, [Windows.Media.Imaging.BitmapCacheOption]::OnDemand)',
  '$frame = $decoder.Frames[0]',
  'if (!$frame -or $frame.PixelWidth -le 0 -or $frame.PixelHeight -le 0 -or ([long]$frame.PixelWidth * $frame.PixelHeight) -gt 40000000) { throw "Invalid image dimensions" }',
  '$encoder = New-Object Windows.Media.Imaging.PngBitmapEncoder',
  '$encoder.Frames.Add([Windows.Media.Imaging.BitmapFrame]::Create([Windows.Media.Imaging.BitmapSource]$frame))',
  '$outputStream = New-Object IO.MemoryStream',
  '$encoder.Save($outputStream)',
  'if ($outputStream.Length -gt 67108864) { throw "PNG output too large" }',
  '$outputStream.WriteTo([Console]::OpenStandardOutput())'
].join('; ');

async function decodeHeic(data) {
  if (process.platform !== 'win32' || !Buffer.isBuffer(data) || !data.length) {
    throw new Error('Windows HEIF decoding requires a nonempty image.');
  }
  const executable = path.join(process.env.SystemRoot || 'C:\\Windows', 'System32', 'WindowsPowerShell', 'v1.0', 'powershell.exe');
  return new Promise((resolve, reject) => {
    const child = execFile(executable, ['-NoProfile', '-NonInteractive', '-STA', '-Command', convertScript], {
      windowsHide: true, timeout: 20_000, maxBuffer: MAX_PNG_BYTES, encoding: 'buffer'
    }, (error, output) => {
      if (error || !output.subarray(0, 8).equals(PNG_SIGNATURE)) {
        reject(new Error('Windows could not convert the HEIF image to PNG.'));
        return;
      }
      resolve(output);
    });
    child.stdin.on('error', () => {}); // The child may exit before reading all input.
    child.stdin.end(data);
  });
}

export async function normalizeIncomingImage(item, decode = decodeHeic) {
  if (item.type !== 'image' || !IMAGE_TYPES.has(item.mimeType)) return item;
  const data = await decode(item.data);
  const stem = path.parse(path.basename(item.filename || '')).name || 'ClipBridge';
  return { ...item, data, size: data.length, filename: stem.slice(0, 116) + '.png', mimeType: 'image/png' };
}
