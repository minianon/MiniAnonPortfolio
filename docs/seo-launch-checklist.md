# SEO, AEO and GEO launch checklist

- Verify Google Search Console ownership and submit https://minianon.in/sitemap.xml.
- Inspect homepage, projects, media-kit, FAQ, now and uses URLs. Monitor indexing and Core Web Vitals.
- Confirm www.minianon.in resolves to the deployment and permanently redirects to minianon.in with path and query preserved.
- Test /robots.txt, /sitemap.xml and /llms.txt. Keep 404s unindexed and do not index API routes or external canonical mirrors.
- The public site is allowed for standard and named AI crawlers; no bot list can guarantee placement or inclusion.
- Set NEXT_PUBLIC_GA_MEASUREMENT_ID in the production Vercel environment from the actual GA4 web stream, then redeploy. Verify consent and Realtime/DebugView. No placeholder ID.
- The optional analytics control is production-host-only. Track outbound clicks as intent; completed purchases, bookings and email signups require reliable provider-side conversion reporting.
- Review privacy disclosures against actual Databuddy and Google settings. Retain no private employer details or unpublished project roadmap.
- Review the article drafts in docs/launch-content.md before publishing. Publish unique, evidence-based content and link to the relevant landing pages. Avoid keyword stuffing.
- Monitor Search Console search queries and analytics monthly; improve pages based on audience questions and real evidence.
