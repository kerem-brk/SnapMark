/** Sitenin adresi: önce NEXT_PUBLIC_SITE_URL, yoksa Vercel'in verdiği yayın adresi, o da yoksa yerel adres. */
const fromEnv = process.env.NEXT_PUBLIC_SITE_URL;
const fromVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = (
  fromEnv || (fromVercel ? `https://${fromVercel}` : "http://localhost:3000")
).replace(/\/+$/, "");
