import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return { name: "Свой Свет", short_name: "Свой Свет", description: "Солнечные станции под ключ в Крыму", start_url: "/", display: "standalone", background_color: "#ffffff", theme_color: "#0B2733", lang: "ru", icons: [{ src: "/favicon.svg", sizes: "64x64", type: "image/svg+xml" }] };
}
