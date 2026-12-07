import type { Metadata } from "next";
import type { ReactNode } from "react";
import { fontClasses } from "@/lib/fonts";
import "../globals.css";
import "./kelola.css";

export const metadata: Metadata = { title: "Kelola data SGX", robots: { index: false, follow: false } };

export default function KelolaLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={fontClasses}>
      <body>{children}</body>
    </html>
  );
}
