"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./Reveal";

const menuPdfUrl = "#";

const dishes = [
  { id: "bao", src: "/images/menu/food-bao.png" },
  { id: "fishball", src: "/images/menu/food-ramen-fishball.png" },
  { id: "ramen", src: "/images/menu/food-ramen.png" },
  { id: "siumai", src: "/images/menu/food-siumai.png" },
  { id: "tofu", src: "/images/menu/food-ramen-tofu.png" },
];

export function MenuSection() {
  const { t } = useLanguage();

  return (
    <section id="menu" className="section menu-section">
      <div className="site-container">
        <div className="section-header section-header--split menu-header">
          <Reveal><p className="section-label section-label--light"><span>02</span>{t.menu.label}</p></Reveal>
          <Reveal>
            <h2 className="display-heading display-heading--light menu-heading">
              <span>{t.menu.title1}</span>
              <span>{t.menu.title2}</span>
              <span>{t.menu.title3}</span>
            </h2>
          </Reveal>
        </div>

        <div className="menu-showcase">
          <Reveal className="menu-collage">
            {dishes.map((dish) => (
              <figure className={`menu-cutout menu-cutout--${dish.id}`} key={dish.id}>
                <Image src={dish.src} alt="" fill sizes="(max-width: 820px) 52vw, 32vw" className="menu-cutout-image" />
              </figure>
            ))}
          </Reveal>
          <Reveal className="menu-download" delay={0.12}>
            <p>{t.menu.full}</p>
            <a href={menuPdfUrl}>
              <span>{t.menu.view}</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <Reveal className="menu-editorial">
          <div className="menu-editorial-image menu-editorial-image--large">
            <Image src="/images/menu/menu-1.png" alt={t.menu.moments} fill sizes="(max-width: 820px) 92vw, 55vw" className="object-cover" />
          </div>
          <div className="menu-editorial-image menu-editorial-image--small">
            <Image src="/images/menu/menu-2.png" alt={t.menu.moments} fill sizes="(max-width: 820px) 92vw, 32vw" className="object-cover" />
          </div>
        </Reveal>

        <section id="events" className="events-section" aria-labelledby="events-title">
          <Reveal className="events-card">
            <div className="events-card-content">
              <p className="section-label"><span>03</span>{t.events.label}</p>
              <h2 id="events-title" className="display-heading events-heading">{t.events.title}</h2>
              <p className="events-description">{t.events.description}</p>
            </div>
            <div className="events-card-image">
              <Image
                src="/images/events/events-1.png"
                alt={t.events.imageAlt}
                fill
                loading="eager"
                unoptimized
                sizes="(max-width: 820px) 92vw, 48vw"
                className="events-image"
              />
            </div>
          </Reveal>
        </section>
      </div>
    </section>
  );
}
