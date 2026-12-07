// Bahasa halaman yang sedang dibuat, dibaca dari folder app/[lang]. Hanya untuk Server Component.
import { lang } from "next/root-params";
import { isLocale, type Locale } from "./paths";

export async function getLang(): Promise<Locale> {
  const value = await lang();
  return value && isLocale(value) ? value : "id";
}
