import { articles } from "@/lib/articles";
import { cities, services } from "@/lib/content";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const escapeXml = (value: string) => value
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&apos;");

export async function GET() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || site.url;
  const homepageImages = [
    "/images/solnechnye-paneli-krym-dom-u-morya.webp",
    "/images/svet-pri-otklyuchenii-gibridnaya-stanciya-krym.webp",
    "/images/monokristallicheskie-solnechnye-paneli-550vt.webp",
    "/images/solnechnaya-stanciya-gostevoy-dom-krym.webp",
    "/images/gibridnyy-invertor-akkumulyatory-lifepo4.webp",
    "/images/karta-kryma-solnechnaya-energetika.webp",
    "/images/komplekt-rezerv-solnechnaya-stanciya-krym.webp",
    "/images/komplekt-dom-solnechnaya-stanciya-krym.webp",
    "/images/komplekt-avtonomiya-solnechnaya-stanciya-krym.webp",
  ];

  const entries = [
    { page: "/", images: homepageImages },
    ...services.map((item) => ({ page: `/${item.slug}/`, images: [item.image] })),
    ...articles.map((item) => ({ page: `/${item.slug}/`, images: [item.image] })),
    ...cities.map((item) => ({ page: `/${item.slug}/`, images: ["/images/solnechnye-paneli-krym-dom-u-morya.webp"] })),
    { page: "/kontakty/", images: ["/images/og-svoy-svet-preview.webp"] },
  ];

  const urls = entries.map(({ page, images }) => [
    "  <url>",
    `    <loc>${escapeXml(`${base}${page}`)}</loc>`,
    ...images.map((image) => [
      "    <image:image>",
      `      <image:loc>${escapeXml(`${base}${image}`)}</image:loc>`,
      "    </image:image>",
    ].join("\n")),
    "  </url>",
  ].join("\n")).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
