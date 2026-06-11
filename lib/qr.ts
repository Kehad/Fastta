import QRCode from "qrcode";

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export function locationUrl(slug: string): string {
  return `${BASE_URL}/b/${slug}`;
}

/** Returns a base64 PNG data URL for the given location slug */
export async function generateQRDataUrl(slug: string): Promise<string> {
  const url = locationUrl(slug);
  return QRCode.toDataURL(url, {
    width: 300,
    margin: 2,
    color: { dark: "#7B61FF", light: "#FFFFFF" },
  });
}

/** Slugify any string for use in URLs */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
