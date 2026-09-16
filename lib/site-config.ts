// Falls back to the production domain if SITE_URL isn't set (e.g. local dev,
// preview deployments). Override via the SITE_URL env var per environment.
export const SITE_URL = (process.env.SITE_URL ?? "https://www.raptortechnologies.tech").replace(/\/$/, "");
