let siteURL = "https://bikeshedpod.com";
let defaultDescription = "Where developers debate the small stuff that matters";

/** The title, description, and social card tags for a page. */
export function SiteMeta({
  title = "The Bikeshed Pod",
  socialTitle = title,
  description = defaultDescription,
}: {
  title?: string;
  socialTitle?: string;
  description?: string;
}) {
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={socialTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={`${siteURL}/social-card-2026.png`} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={siteURL} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content={`${siteURL}/social-card-2026.png`} />
    </>
  );
}
