import { dict } from "@/lib/i18n";
import type { Locale } from "@/lib/paths";
import { season, updatedLabel } from "@/lib/players";

export function DataNote({ lang }: { lang: Locale }) {
  const [before, after] = dict(lang).data.note(season, updatedLabel(lang));
  return (
    <p className="data-note">
      {before} <a href="https://wank.wavu.wiki">Wavu Wank</a>
      {after}
    </p>
  );
}
