/** StayLine sunucusu (demo randevuları). next.config.ts de CSP için buradan okur. */
export const API_URL = (
  process.env.NEXT_PUBLIC_STAYLINE_API_URL || "https://pc.tailad7ba8.ts.net/api/v1"
).replace(/\/+$/, "");
