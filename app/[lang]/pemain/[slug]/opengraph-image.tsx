import { dict } from "@/lib/i18n";
import { preview, size as ogSize } from "@/lib/og";
import { isLocale, locales } from "@/lib/paths";
import { players, season } from "@/lib/players";

export const alt = "SGX Esport Semarang";
export const size = ogSize;
export const contentType = "image/png";
export const dynamicParams = false;

// Gambar dibuat untuk setiap bahasa dan setiap pemain.
export function generateStaticParams() {
  return locales.flatMap((lang) => players.map(({ slug }) => ({ lang, slug })));
}

export default async function Image({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const t = dict(isLocale(lang) ? lang : "id").data;
  const player = players.find((p) => p.slug === slug)!;
  return preview({
    title: player.name,
    image: player.image,
    lines: [
      player.rating ? `ELO ${player.rating.value}, ${player.rating.chara}` : t.noRating,
      player.rank ? `${player.rank.name}, ${player.rank.chara}` : t.noRank(season),
    ],
  });
}
