const CDN_BASE = process.env.NEXT_PUBLIC_ASSET_BASE_URL || "https://media-ramahlo.njmtech.co.za";

export function assetPath(path: string) {
  return `${CDN_BASE}/site${path}`;
}

export function mediaPath(path: string) {
  return `${CDN_BASE}${path}`;
}
