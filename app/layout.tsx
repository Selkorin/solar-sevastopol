import type { Metadata, Viewport } from "next";
import "@fontsource-variable/unbounded";
import "@fontsource-variable/manrope";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBar } from "@/components/MobileBar";
import { site } from "@/lib/site";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || site.url;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Солнечные электростанции под ключ в Крыму — Свой Свет",
    template: "%s | Свой Свет",
  },
  description: "Автономные и гибридные солнечные станции под ключ в Крыму и Севастополе. Смета за 1 день, монтаж за 1–3 дня. Расчёт бесплатно: +7 978 947-45-93.",
  keywords: ["солнечные электростанции Крым", "солнечные панели Севастополь", "автономная солнечная станция", "гибридная солнечная электростанция", "солнечные панели под ключ"],
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.svg", apple: "/favicon.svg" },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: "/",
    siteName: site.name,
    title: "Свой Свет — автономная энергия для дома",
    description: "Подберём, привезём и установим солнечную станцию под ключ в Крыму. Один договор и фиксированная смета.",
    images: [{ url: "/images/og-svoy-svet-preview.webp", width: 1200, height: 630, alt: "Свой Свет — солнечные станции под ключ в Крыму" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Свой Свет — солнечные станции под ключ в Крыму",
    description: "Свет при отключениях и меньше зависимость от сети. Бесплатный расчёт за 1 день.",
    images: ["/images/og-svoy-svet-preview.webp"],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B2733",
};

const localBusiness = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "Electrician"],
  "@id": `${siteUrl}/#business`,
  name: "Свой Свет",
  description: "Комплектация и монтаж солнечных электростанций под ключ в Крыму и Севастополе",
  url: siteUrl,
  logo: `${siteUrl}/brand/znak-cvetnoy.svg`,
  image: `${siteUrl}/images/og-svoy-svet-preview.webp`,
  telephone: site.phone,
  contactPoint: { "@type": "ContactPoint", telephone: site.phone, contactType: "sales", availableLanguage: ["ru"], areaServed: "Крым" },
  priceRange: "₽₽",
  address: { "@type": "PostalAddress", addressLocality: "Севастополь", addressRegion: "Крым", addressCountry: "RU" },
  areaServed: ["Севастополь", "Симферополь", "Ялта", "Евпатория", "Феодосия", "Керчь", "Алушта", "Бахчисарай"].map((name) => ({ "@type": "City", name })),
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "09:00", closes: "20:00" }],
  knowsAbout: ["Солнечные панели", "Гибридные инверторы", "Аккумуляторы LiFePO4", "Резервное электроснабжение"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Готовые комплектации солнечных станций",
    itemListElement: [
      { "@type": "Offer", name: "Резерв 3 кВт и 5 кВт·ч", price: "390000", priceCurrency: "RUB", url: `${siteUrl}/#packages` },
      { "@type": "Offer", name: "Дом 5 кВт и 10 кВт·ч", price: "690000", priceCurrency: "RUB", url: `${siteUrl}/#packages` },
      { "@type": "Offer", name: "Автономия 10 кВт и 20 кВт·ч", price: "1190000", priceCurrency: "RUB", url: `${siteUrl}/#packages` },
    ],
  },
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: site.name,
  url: siteUrl,
  inLanguage: "ru-RU",
  description: site.descriptor,
  publisher: { "@id": `${siteUrl}/#business` },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>
        <a className="skip-link" href="#content">Перейти к содержанию</a>
        <Header />
        <main id="content">{children}</main>
        <Footer />
        <MobileBar />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
      </body>
    </html>
  );
}
