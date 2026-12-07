"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, type KeyboardEvent, useRef, useState } from "react";
import { dict } from "@/lib/i18n";
import { href, type Locale } from "@/lib/paths";
import type { PlayerCardData } from "@/lib/players";

// Kartu pemain berjajar: satu kartu besar di tengah, dua kartu lebih kecil dan miring di tiap sisi.
// Geser dengan tombol panah, tombol keyboard kiri/kanan, usap, atau klik kartu samping.
// Kartu tengah membuka halaman pemain.
export function PlayerCarousel({ players, lang, season }: { players: PlayerCardData[]; lang: Locale; season: number }) {
  const [index, setIndex] = useState(0);
  const swipe = useRef<{ x: number; moved: boolean } | null>(null);
  const dragged = useRef(false);
  const t = dict(lang);
  const n = players.length;
  const go = (i: number) => setIndex(((i % n) + n) % n);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") go(index + 1);
    else if (e.key === "ArrowLeft") go(index - 1);
    else return;
    e.preventDefault();
  };

  if (!n) return null;
  const current = players[index];

  return (
    <div className="carousel" role="region" aria-roledescription="carousel" aria-label={t.home.carousel} onKeyDown={onKey}>
      <div
        className="carousel-stage"
        onPointerDown={(e) => {
          swipe.current = { x: e.clientX, moved: false };
        }}
        onPointerMove={(e) => {
          if (swipe.current && Math.abs(e.clientX - swipe.current.x) > 10) swipe.current.moved = true;
        }}
        onPointerUp={(e) => {
          const start = swipe.current;
          swipe.current = null;
          if (!start) return;
          const dx = e.clientX - start.x;
          dragged.current = start.moved;
          if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
        }}
        onPointerCancel={() => {
          swipe.current = null;
        }}
      >
        <ul>
          {players.map((p, i) => {
            let offset = i - index;
            if (offset > n / 2) offset -= n;
            if (offset < -n / 2) offset += n;
            const distance = Math.abs(offset);
            const center = offset === 0;
            const far = distance > 2;
            return (
              <li
                key={p.slug}
                className="card"
                style={{ "--o": offset, "--a": Math.min(distance, 3) } as CSSProperties}
                data-center={center || undefined}
                data-side={(!center && !far) || undefined}
                data-far={far || undefined}
                aria-hidden={!center}
                inert={far}
              >
                <Link
                  href={href(lang, `/pemain/${p.slug}`)}
                  tabIndex={center ? 0 : -1}
                  draggable={false}
                  onClick={(e) => {
                    // Usapan bukan klik; kartu samping hanya digeser ke tengah.
                    if (dragged.current || !center) e.preventDefault();
                    if (!dragged.current && !center) go(i);
                    dragged.current = false;
                  }}
                >
                  {p.rating && <span className="card-place">#{i + 1}</span>}
                  <Image
                    src={p.image}
                    alt=""
                    width={600}
                    height={800}
                    sizes="(min-width: 56rem) 18rem, 60vw"
                    draggable={false}
                    // Carousel berada jauh di bawah, jadi tidak boleh berebut dengan foto pembuka.
                    loading="lazy"
                  />
                  <span className="card-text">
                    <span className="card-name">{p.name}</span>
                    {p.rank?.emblem ? (
                      <>
                        <Image
                          className="card-emblem"
                          src={p.rank.emblem}
                          alt={p.rank.name}
                          width={400}
                          height={200}
                          sizes="(min-width: 56rem) 14rem, 50vw"
                          draggable={false}
                        />
                        <span className="card-rank">{t.player.with(p.rank.chara)}</span>
                      </>
                    ) : (
                      <span className="card-rank">{p.rank ? `${p.rank.name}, ${p.rank.chara}` : t.data.noRank(season)}</span>
                    )}
                    <span className="card-elo">{p.rating ? `ELO ${p.rating.value}` : t.data.noRating}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="carousel-controls">
        <button type="button" aria-label={t.home.previous} onClick={() => go(index - 1)}>
          <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="1.6" fill="none" />
          </svg>
        </button>
        <span className="carousel-count" aria-hidden="true">
          {index + 1} / {n}
        </span>
        <button type="button" aria-label={t.home.next} onClick={() => go(index + 1)}>
          <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="1.6" fill="none" />
          </svg>
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        {t.home.position(current.name, index + 1, n)}
      </p>
    </div>
  );
}
