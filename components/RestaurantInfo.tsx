"use client";

import Image from "next/image";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { MagneticButton } from "./MagneticButton";
import { Reveal } from "./Reveal";

const reserveUrl = "/reservas";
const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Tae+Dong+Gwan+Alameda+dos+Oceanos+65F+Lisboa";

export function RestaurantInfo() {
  const { t } = useLanguage();

  return (
    <section id="information" className="section info-section">
      <div className="site-container">
        <div className="info-layout">
          <div className="info-content">
            <Reveal><p className="section-label"><span>03</span>{t.info.label}</p></Reveal>
            <Reveal><h2 className="display-heading info-heading">{t.info.title}</h2></Reveal>
            <div className="info-blocks">
              <Reveal className="info-block">
                <p>{t.info.address}</p>
                <address>Alameda dos Oceanos 65F<br />1990-203 Lisboa</address>
                <a href={mapsUrl} target="_blank" rel="noreferrer">
                  <MapPin size={16} aria-hidden="true" />{t.info.directions}<ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </Reveal>
              <Reveal className="info-block" delay={0.05}>
                <p>{t.info.open}</p>
                <strong>{t.info.days}</strong>
                <span>{t.info.hours}</span>
              </Reveal>
              <Reveal className="info-block" delay={0.1}>
                <p>{t.info.contact}</p>
                <a className="info-phone" href="tel:+351210161411">
                  210 161 411
                  <Phone size={17} aria-hidden="true" />
                </a>
              </Reveal>
            </div>
          </div>

          <Reveal className="info-image">
            <Image
              src="/contact.webp"
              alt="A Tae Dong Gwan dish ready to serve"
              fill
              sizes="(max-width: 900px) 92vw, 45vw"
              className="object-cover"
            />
          </Reveal>
        </div>

        <Reveal className="reserve-card">
          <div className="reserve-card-content">
            <p>TAE DONG GWAN</p>
            <h2>{t.info.reserveTitle}</h2>
            <MagneticButton href={reserveUrl}>{t.info.reserve}</MagneticButton>
          </div>
          <div className="reserve-card-image">
            <Image
              src="/reserve.webp"
              alt="Tae Dong Gwan restaurant interior"
              fill
              sizes="(max-width: 768px) 92vw, 48vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
