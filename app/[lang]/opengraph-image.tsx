import { dict } from "@/lib/i18n";
import { preview, size as ogSize } from "@/lib/og";
import { isLocale, locales } from "@/lib/paths";
import { cards } from "@/lib/players";

export const alt = "SGX Esport Semarang";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return preview({
    title: "Welcome to SGX",
    banner: "naga.webp",
    lines: [dict(isLocale(lang) ? lang : "id").home.description(cards.length)],
  });
}
