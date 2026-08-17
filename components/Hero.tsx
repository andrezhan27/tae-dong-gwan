"use client";

import { getImageProps } from "next/image";
import { ArrowDown } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { MagneticButton } from "./MagneticButton";

const reserveUrl = "/reservas";

export function Hero() {
  const { t } = useLanguage();
  const imageAlt = "Interior of Tae Dong Gwan restaurant";
  const { props: desktopImageProps } = getImageProps({
    src: "/hero-desktop.webp",
    alt: imageAlt,
    width: 1677,
    height: 938,
    sizes: "100vw",
    fetchPriority: "high",
    loading: "eager",
  });
  const { props: { srcSet: mobileSrcSet } } = getImageProps({
    src: "/hero-mobile.webp",
    alt: imageAlt,
    width: 941,
    height: 1672,
    sizes: "100vw",
  });

  return (
    <section id="home" className="hero-shell" aria-labelledby="hero-title">
      <div className="hero-sticky">
        <div className="hero-media">
          <picture>
            <source media="(max-width: 820px)" srcSet={mobileSrcSet} />
            <img {...desktopImageProps} alt={imageAlt} />
          </picture>
        </div>
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-title-wrap">
            <h1 id="hero-title">
              <span>TAE DONG</span>
              <span>GWAN</span>
            </h1>
          </div>
          <div className="hero-bottom">
            <p className="hero-statement">{t.hero.line1}<br />{t.hero.line2}</p>
            <MagneticButton href={reserveUrl}>{t.hero.reserve}</MagneticButton>
          </div>
        </div>
        <a className="scroll-cue" href="#space">
          <span>{t.hero.scroll}</span>
          <ArrowDown size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
