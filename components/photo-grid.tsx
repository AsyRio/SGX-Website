"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { dict } from "@/lib/i18n";
import type { Locale } from "@/lib/paths";

type Photo = { src: string; alt: string; width: number; height: number };

// Foto turnamen: satu foto besar dan sisanya kecil. Foto bisa dibuka lebih besar di dialog;
// panah kiri dan kanan berpindah foto, Esc menutup.
export function PhotoGrid({ photos, title, lang }: { photos: Photo[]; title: string; lang: Locale }) {
  const t = dict(lang).tournaments;
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const photo = photos[index];
  const step = (by: number) => setIndex((i) => (i + by + photos.length) % photos.length);

  return (
    <>
      <ul className="photos" data-count={photos.length}>
        {photos.map((p, i) => (
          <li key={p.src}>
            <button
              type="button"
              aria-label={t.enlarge(i + 1, photos.length, p.alt)}
              onClick={() => {
                setIndex(i);
                dialog.current?.showModal();
              }}
            >
              <Image
                src={p.src}
                alt=""
                width={p.width}
                height={p.height}
                sizes={i === 0 ? "(min-width: 56rem) 44rem, 100vw" : "(min-width: 56rem) 22rem, 50vw"}
              />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className="viewer"
        aria-label={t.photosOf(title)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
      >
        <figure>
          <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="100vw" />
          <figcaption>
            <span>{photo.alt}</span>
            <span className="viewer-count">
              {index + 1} / {photos.length}
            </span>
          </figcaption>
        </figure>
        <div className="viewer-controls">
          {photos.length > 1 && (
            <div className="viewer-steps">
              <button type="button" className="button button-line button-small" aria-label={t.previous} onClick={() => step(-1)}>
                <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="1.6" fill="none" />
                </svg>
              </button>
              <button type="button" className="button button-line button-small" aria-label={t.next} onClick={() => step(1)}>
                <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="1.6" fill="none" />
                </svg>
              </button>
            </div>
          )}
          <form method="dialog">
            <button className="button button-red button-small">{t.close}</button>
          </form>
        </div>
      </dialog>
    </>
  );
}
