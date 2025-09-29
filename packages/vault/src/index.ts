
export async function genKey() {
  return crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt','decrypt']);
}
export async function encrypt(key: CryptoKey, data: Uint8Array) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, data);
  return { iv: Array.from(iv), ct: Array.from(new Uint8Array(ct)) };
}
export async function decrypt(key: CryptoKey, iv: number[], ct: number[]) {
  const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: new Uint8Array(iv) }, key, new Uint8Array(ct));
  return new Uint8Array(pt);
}
// "FHE-like" mock sum: server keeps masked total; mask known to client.
export function addMasked(totalMasked: number, value: number, mask: number) {
  return totalMasked + value + mask; // meaningless to server; client subtracts k*mask
}
