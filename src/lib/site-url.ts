export function getSiteUrl(): URL {
  const configured = process.env.NEXT_PUBLIC_SITE_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  const origin = configured
    ? configured.startsWith("http") ? configured : "https://" + configured
    : "https://keiway.vercel.app";
  return new URL(origin);
}
