"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { type ReactNode, useRef } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type HeroPhoto = { src: string; alt: string; width: number; height: number; caption: string };

type Props = {
  title: { first: string; second: string; name: string };
  tagline: string;
  scrollLabel: string;
  photo?: HeroPhoto;
  /** Tombol aksi di bawah tagline. */
  children: ReactNode;
};

// Celah miring (motif huruf X) yang terbuka sampai foto memenuhi layar.
const SLIT = "polygon(0% 54%, 100% 46%, 100% 46%, 0% 54%)";
const OPEN = "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)";

// HTML dari server sudah berupa keadaan akhir yang terbaca. GSAP hanya menambahkan keadaan awal,
// dan pengguna yang memilih gerak minimal langsung melihat keadaan akhir itu.
export function HeroParallax({ title, tagline, scrollLabel, photo, children }: Props) {
  const root = useRef<HTMLElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);

  useGSAP(
    () => {
      ScrollTrigger.config({ ignoreMobileResize: true });
      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 56rem) and (prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 55.99rem) and (prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const section = root.current;
          const titleEl = section?.querySelector<HTMLElement>(".hero-title");
          const copy = section?.querySelector<HTMLElement>(".hero-copy");
          if (!section || !titleEl || !copy) return;
          const desktop = context.conditions?.desktop === true;

          // Judul mulai di tengah layar, lalu naik ke tempatnya saat foto terbuka.
          const centerOffset = () => section.clientHeight / 2 - (titleEl.offsetTop + titleEl.offsetHeight / 2);

          gsap
            .timeline({ defaults: { ease: "expo.out" } })
            .fromTo(".hero-line > span", { y: 0, yPercent: 110 }, { y: 0, yPercent: 0, duration: 1.2, stagger: 0.14 })
            .fromTo(".hero-cue", { autoAlpha: 0, y: -12 }, { autoAlpha: 1, y: 0, duration: 0.8 }, "-=0.5");

          const scroll = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: desktop ? "+=160%" : "+=110%",
              pin: true,
              scrub: desktop ? 1 : 0.6,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                copy.style.pointerEvents = self.progress > 0.85 ? "" : "none";
              },
            },
          });
          trigger.current = scroll.scrollTrigger ?? null;

          scroll
            .to(".hero-cue-wrap", { autoAlpha: 0, duration: 0.1 }, 0)
            .fromTo(
              ".hero-title",
              { y: centerOffset, scale: desktop ? 1.2 : 1.08 },
              { y: 0, scale: 1, duration: 0.75, ease: "power1.inOut" },
              0,
            )
            .fromTo(".hero-line-a", { xPercent: desktop ? 10 : 4 }, { xPercent: 0, duration: 0.75 }, 0)
            .fromTo(".hero-line-b", { xPercent: desktop ? -10 : -4 }, { xPercent: 0, duration: 0.75 }, 0);

          if (photo) {
            scroll
              .fromTo(".hero-photo", { clipPath: SLIT }, { clipPath: OPEN, duration: 0.65, ease: "power2.inOut" }, 0.05)
              // Foto bergerak lebih lambat dari teks: sumber kesan kedalaman.
              .fromTo(".hero-photo img", { scale: 1.35, yPercent: 8 }, { scale: 1, yPercent: 0, duration: 0.8 }, 0.05)
              .fromTo(".hero-shade", { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.3);
          }

          scroll.fromTo(
            [".hero-copy > *", ".hero-caption"],
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 0.25, stagger: 0.06, ease: "power2.out" },
            0.68,
          );

          return () => {
            trigger.current = null;
            copy.style.pointerEvents = "";
          };
        },
      );
    },
    { scope: root, dependencies: [photo?.src] },
  );

  // Pengguna keyboard yang masuk ke tombol saat adegan belum selesai langsung dibawa ke akhir adegan.
  const revealOnFocus = () => {
    const st = trigger.current;
    if (st && st.progress < 1) window.scrollTo({ top: st.end, behavior: "smooth" });
  };

  return (
    <section ref={root} className={photo ? "hero" : "hero hero-solo"} onFocus={revealOnFocus}>
      {photo && (
        <>
          <figure className="hero-photo">
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="100vw"
              loading="eager"
              fetchPriority="high"
            />
          </figure>
          <div className="hero-shade" aria-hidden="true" />
          <p className="hero-caption">{photo.caption}</p>
        </>
      )}

      <h1 className="hero-title" lang="en">
        <span className="sr-only">{`${title.first} ${title.second} ${title.name}`}</span>
        <span className="hero-line hero-line-a" aria-hidden="true">
          <span>{title.first}</span>
        </span>
        <span className="hero-line hero-line-b" aria-hidden="true">
          <span>
            {title.second} <span className="accent">{title.name}</span>
          </span>
        </span>
      </h1>

      <div className="hero-copy wrap">
        <p className="tagline">{tagline}</p>
        <div className="actions">{children}</div>
      </div>

      <div className="hero-cue-wrap" aria-hidden="true">
        <span className="hero-cue">{scrollLabel}</span>
      </div>
    </section>
  );
}
