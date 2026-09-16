import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactModalProvider } from "@/context/contact-modal";
import { ContactModal } from "@/components/ContactModal";
import { SITE_URL } from "@/lib/site-config";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Raptor Technologies",
    template: "%s | Raptor Technologies",
  },
  description:
    "Raptor Technologies builds intelligent systems — AI, automation, data infrastructure, IoT, analytics, and cloud — designed to perform across industries.",
  openGraph: {
    type: "website",
    siteName: "Raptor Technologies",
    title: "Raptor Technologies",
    description:
      "Raptor Technologies builds intelligent systems — AI, automation, data infrastructure, IoT, analytics, and cloud — designed to perform across industries.",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "Raptor Technologies",
    description:
      "Raptor Technologies builds intelligent systems — AI, automation, data infrastructure, IoT, analytics, and cloud — designed to perform across industries.",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Raptor Technologies",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  email: "sales@raptortechnologies.tech",
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: "sales@raptortechnologies.tech",
      telephone: "+91-87662-73146",
    },
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Raptor Technologies",
  url: SITE_URL,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <ContactModalProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <ContactModal />
        </ContactModalProvider>
      </body>
    </html>
  );
}
