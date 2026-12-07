// Versi Indonesia tampil tanpa awalan (/pemain), versi Inggris di /en dengan nama halaman Inggris
// (/en/players). Keduanya diarahkan ke folder app/[lang] yang sama.
import { type NextRequest, NextResponse } from "next/server";
import { routeSegments } from "./lib/paths";

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const [first, second, ...rest] = url.pathname.split("/").filter(Boolean);

  if (first === "en") {
    const route = second && routeSegments[second];
    if (!route) return NextResponse.next();
    url.pathname = `/${["en", route, ...rest].join("/")}`;
    return NextResponse.rewrite(url);
  }
  // /kelola (halaman isi data) hanya ada saat pengembangan dan tidak punya versi bahasa. Di situs publik
  // alamat itu diteruskan ke halaman "tidak ditemukan" seperti alamat asing lainnya.
  if (first === "id" || (first === "kelola" && process.env.NODE_ENV === "development")) return NextResponse.next();

  url.pathname = `/id${url.pathname === "/" ? "" : url.pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Lewati berkas Next.js dan berkas statis (apa pun yang punya titik, misalnya .webp atau robots.txt).
  // kelola/api dilewati juga, karena proxy membatasi ukuran badan permintaan dan unggahan foto bisa besar.
  matcher: ["/((?!_next/|kelola/api|.*\\..*).*)"],
};
