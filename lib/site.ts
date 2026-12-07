import type { Metadata } from "next";
import tournaments from "@/data/tournaments.json";
import { dict, type NavKey } from "./i18n";
import { href, type Locale, locales } from "./paths";

// Alamat situs untuk tautan pratinjau dan sitemap.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

// Menu utama, berupa folder halaman. Turnamen baru muncul setelah ada data di data/tournaments.json.
export const navRoutes: { route: string; key: NavKey }[] = [
  { route: "/", key: "home" },
  { route: "/pemain", key: "players" },
  { route: "/dashboard", key: "dashboard" },
  ...(tournaments.length ? [{ route: "/turnamen", key: "tournaments" as const }] : []),
  { route: "/tentang", key: "about" },
  { route: "/kontak", key: "contact" },
];

// Metadata halaman beserta alamat versi bahasa lain.
export function pageMeta(
  lang: Locale,
  route: string,
  { title, description, ogTitle, ownImage = false }: { title?: string; description: string; ogTitle?: string; ownImage?: boolean },
): Metadata {
  return {
    ...(title && { title }),
    description,
    alternates: {
      canonical: href(lang, route),
      languages: { ...Object.fromEntries(locales.map((l) => [l, href(l, route)])), "x-default": href("id", route) },
    },
    openGraph: {
      ...(ogTitle && { title: ogTitle }),
      description,
      siteName: "SGX Esport Semarang",
      locale: dict(lang).ogLocale,
      type: "website",
      // Gambar pratinjau beranda, kecuali halaman yang punya opengraph-image sendiri (kartu pemain).
      ...(!ownImage && {
        images: [{ url: href(lang, "/opengraph-image"), width: 1200, height: 630, alt: "SGX Esport Semarang" }],
      }),
    },
  };
}
