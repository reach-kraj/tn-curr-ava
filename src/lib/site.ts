/** Site identity used by metadata, the sitemap, structured data and share images. */
export const SITE_NAME = "Bogiey";
export const SITE_TAGLINE = "Train timings and booking times for Tamil Nadu";
export const SITE_DESCRIPTION =
  "Find exactly when current availability and 60-day advance booking open for every train at any Tamil Nadu station, with Tatkal times, holiday and long-weekend planning, and reminders.";

/**
 * The public address (Firebase Hosting). Canonical links, the sitemap and share previews use it.
 * Override with NEXT_PUBLIC_SITE_URL at build time (e.g. after adding a custom domain).
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://bogiey.web.app").replace(/\/$/, "");
