import Link from "next/link";
import { dict } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { href } from "@/lib/paths";

export default async function NotFound() {
  const lang = await getLang();
  const t = dict(lang).notFound;
  return (
    <div className="wrap page">
      <h1>{t.title}</h1>
      <p>{t.text}</p>
      <p>
        <Link className="button button-red" href={href(lang, "/pemain")}>
          {t.action}
        </Link>
      </p>
    </div>
  );
}
