import { Plus_Jakarta_Sans, Merriweather } from "next/font/google";
import "./globals.css";
import { ORGANIZATION } from "@/lib/data/siteContent";
import { MotionProvider } from "@/components/motion/MotionPrimitives";
import { PagePreloader } from "@/components/layout/PagePreloader";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-merriweather",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sdiummeed.org";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SDI Ummeed | Education, Career Guidance & Healthcare",
    template: "%s | SDI Ummeed",
  },
  description:
    "SDI Ummeed Progressive Foundation empowers students, educators, and communities across India through structured education, career guidance, and accessible healthcare.",
  authors: [{ name: ORGANIZATION.legalName }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: ORGANIZATION.name,
    title: "SDI Ummeed | Education, Career Guidance & Healthcare",
    description:
      "Empowering the Ummah through structured education, psychometric career guidance, professional development, and community healthcare.",
    images: [
      {
        url: "/images/sdi-logo.png",
        width: 1080,
        height: 1080,
        alt: "SDI Ummeed Progressive Foundation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SDI Ummeed | Education, Career Guidance & Healthcare",
    description:
      "Empowering students and communities through education, career guidance, and healthcare support.",
    images: ["/images/sdi-logo.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: ORGANIZATION.legalName,
    alternateName: ORGANIZATION.name,
    url: siteUrl,
    logo: `${siteUrl}/images/sdi-logo.png`,
    email: ORGANIZATION.email,
    telephone: ORGANIZATION.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "5E, Floor-GDR, Plot-144/152, Bootwalla Building, Dimtimkar Road, Nagpada",
      addressLocality: "Mumbai",
      postalCode: "400008",
      addressCountry: "IN",
    },
    sameAs: ORGANIZATION.socials.map((s) => s.url),
  };

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${merriweather.variable}`}
    >
      <body className="min-h-screen bg-surface-warm font-sans text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <MotionProvider>
          <PagePreloader />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
