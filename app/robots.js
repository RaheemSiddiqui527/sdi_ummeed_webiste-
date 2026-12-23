export default function robots() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sdiummeed.org";

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/ummeed-2027", "/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
