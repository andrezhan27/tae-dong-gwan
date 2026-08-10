"use client";

import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { MagneticButton } from "./MagneticButton";

const reserveUrl = "/reservas";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section id="home" className="hero-shell" aria-labelledby="hero-title">
      <div className="hero-sticky">
        <div className="hero-media">
          <Image
            src="/images/hero/shifu-hero.png"
            alt="Ramen Shifu Expo's red bar and lanterns"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-title-wrap">
            <h1 id="hero-title">
              <span>SHIFU</span>
              <span>RAMEN</span>
            </h1>
          </div>
          <div className="hero-bottom">
            <div>
              <p className="hero-statement">{t.hero.line1}<br />{t.hero.line2}</p>
            </div>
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
