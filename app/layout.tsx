import type { Metadata } from "next";
import { Archivo, Space_Mono, Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { siteContent } from "@/lib/content";
import Script from "next/script";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  weight: ["900"],
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  variable: "--font-space-mono",
  weight: ["400", "700"],
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: siteContent.metadata.title,
  description: siteContent.metadata.description,
  metadataBase: new URL(siteContent.metadata.url),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteContent.metadata.title,
    description: siteContent.metadata.description,
    url: siteContent.metadata.url,
    siteName: siteContent.brand.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteContent.metadata.title,
    description: siteContent.metadata.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // JSON-LD schemas structured as graph
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteContent.metadata.url}/#website`,
        "url": siteContent.metadata.url,
        "name": siteContent.brand.name,
        "description": siteContent.metadata.description,
      },
      {
        "@type": "SportsActivityLocation",
        "@id": `${siteContent.metadata.url}/#localbusiness`,
        "name": `${siteContent.brand.name} Surf School`,
        "image": `${siteContent.metadata.url}${siteContent.hero.heroImg}`,
        "telephone": siteContent.footer.phone,
        "email": siteContent.footer.email,
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": siteContent.footer.address[0],
          "addressLocality": siteContent.footer.address[1].split(",")[0].trim(),
          "addressRegion": siteContent.footer.address[1].split(",")[1].trim().split(" ")[0].trim(),
          "postalCode": siteContent.footer.address[1].split(",")[1].trim().split(" ")[1].trim(),
          "addressCountry": "US"
        },
        "url": siteContent.metadata.url
      }
    ]
  };

  return (
    <html
      lang="en"
      className={`${archivo.variable} ${spaceMono.variable} ${fraunces.variable} ${inter.variable}`}
      data-pack="poster"
      style={{
        backgroundColor: "#F6F7E0"
      }}
      suppressHydrationWarning
    >
      <head>
        {/* Prevent flash of un-styled content/themes on reload */}
        <Script
          id="theme-initializer"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const savedPalette = localStorage.getItem('swell-palette');
                  const savedPack = localStorage.getItem('swell-font-pack');
                  if (savedPalette) {
                    const palette = JSON.parse(savedPalette);
                    document.documentElement.style.setProperty('--accent', palette.accent);
                    document.documentElement.style.setProperty('--ink', palette.ink);
                    document.documentElement.style.setProperty('--on-accent', palette.onAccent);
                  }
                  if (savedPack) {
                    document.documentElement.setAttribute('data-pack', savedPack);
                  }
                } catch (e) {
                  console.error("Theme flash prevention error:", e);
                }
              })();
            `
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
