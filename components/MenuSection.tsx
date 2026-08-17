"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, type PointerEvent as ReactPointerEvent } from "react";
import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./Reveal";

const menuPdfUrl = "#";

const dishes = [
  { id: "bao", src: "/food-1.webp" },
  { id: "fishball", src: "/food-2.webp" },
  { id: "ramen", src: "/food-3.webp" },
  { id: "siumai", src: "/food-4.webp" },
  { id: "tofu", src: "/food-5.webp" },
  { id: "grill", src: "/food-6.webp" },
];

export function MenuSection() {
  const { t } = useLanguage();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ pointerId: number; startX: number; startScrollLeft: number } | null>(null);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;

    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: event.currentTarget.scrollLeft,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current || dragRef.current.pointerId !== event.pointerId) return;
    event.currentTarget.scrollLeft = dragRef.current.startScrollLeft - (event.clientX - dragRef.current.startX);
  };

  const handlePointerEnd = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragRef.current?.pointerId === event.pointerId) {
      dragRef.current = null;
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    }
  };

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let previousTime = performance.now();

    const move = (time: number) => {
      const elapsed = Math.min(time - previousTime, 50);
      previousTime = time;

      const firstGroup = scroller.querySelector<HTMLElement>(".menu-marquee-group");
      const loopWidth = firstGroup ? firstGroup.offsetWidth + 16 : 0;

      if (loopWidth && scroller.scrollLeft >= loopWidth) {
        scroller.scrollLeft -= loopWidth;
      }

      const isInteracting = dragRef.current !== null;
      if (!isInteracting) {
        scroller.scrollLeft += elapsed * 0.018;
      }

      frame = window.requestAnimationFrame(move);
    };

    frame = window.requestAnimationFrame(move);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <section id="menu" className="section menu-section">
      <div className="site-container">
        <div className="section-header section-header--split menu-header">
          <Reveal><p className="section-label section-label--light"><span>02</span>{t.menu.label}</p></Reveal>
          <Reveal className="menu-heading-group">
            <h2 className="display-heading display-heading--light menu-heading">
              {t.menu.title1} {t.menu.title2} {t.menu.title3}
            </h2>
            <div className="menu-download">
              <p>{t.menu.full}</p>
              <a href={menuPdfUrl}>
                <span>{t.menu.view}</span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>

        <div className="menu-showcase">
          <Reveal className="menu-marquee-wrap">
            <div
              ref={scrollerRef}
              className="menu-marquee"
              role="region"
              aria-label={t.menu.carousel}
              tabIndex={0}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
            >
              <div className="menu-marquee-track">
                {[0, 1].map((group) => (
                  <div className="menu-marquee-group" key={group} aria-hidden={group === 1 ? "true" : undefined}>
                    {dishes.map((dish, index) => (
                      <figure className="menu-marquee-card" key={`${group}-${dish.id}`}>
                        <Image
                          src={dish.src}
                          alt={group === 0 ? `${t.menu.moments} ${index + 1}` : ""}
                          fill
                          sizes="(max-width: 520px) 76vw, (max-width: 1100px) 42vw, 27vw"
                          className="menu-marquee-image"
                        />
                        <figcaption>0{index + 1}</figcaption>
                      </figure>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
