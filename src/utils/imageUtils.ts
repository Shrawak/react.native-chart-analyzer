import { readAsStringAsync } from 'expo-file-system';

export async function getImageBase64(uri: string): Promise<string> {
  const base64 = await readAsStringAsync(uri, {
    encoding: 'base64',
  });
  return base64;
}

export function getMimeType(uri: string): string {
  const extension = uri.split('.').pop()?.toLowerCase();
  switch (extension) {
    case 'png':
      return 'image/png';
    case 'webp':
      return 'image/webp';
    case 'gif':
      return 'image/gif';
    default:
      return 'image/jpeg';
  }
}
