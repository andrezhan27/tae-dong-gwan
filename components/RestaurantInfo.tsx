"use client";

import Image from "next/image";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { MagneticButton } from "./MagneticButton";
import { Reveal } from "./Reveal";

const reserveUrl = "/reservas";
const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Ramen+Shifu+Expo+Alameda+dos+Oceanos+41V+Lisboa";

export function RestaurantInfo() {
  const { t } = useLanguage();

  return (
    <section id="information" className="section info-section">
      <div className="site-container">
        <div className="info-layout">
          <div className="info-content">
            <Reveal><p className="section-label"><span>04</span>{t.info.label}</p></Reveal>
            <Reveal><h2 className="display-heading info-heading">{t.info.title}</h2></Reveal>
            <div className="info-blocks">
              <Reveal className="info-block">
                <p>{t.info.address}</p>
                <address>Alameda dos Oceanos 41V<br />1990-203 Lisboa</address>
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
                <a className="info-phone" href="tel:+351926272923">
                  +351 926 272 923
                  <Phone size={17} aria-hidden="true" />
                </a>
              </Reveal>
            </div>
          </div>

          <Reveal className="info-image">
            <Image
              src="/images/info/shifu-info.png"
              alt="Shifu team member presenting a bowl"
              fill
              sizes="(max-width: 900px) 92vw, 45vw"
              className="object-cover"
            />
          </Reveal>
        </div>

        <Reveal className="reserve-card">
          <div className="reserve-card-content">
            <p>SHIFU · EXPO</p>
            <h2>{t.info.reserveTitle}</h2>
            <MagneticButton href={reserveUrl}>{t.info.reserve}</MagneticButton>
          </div>
          <div className="reserve-card-image">
            <Image
              src="/images/reserve/shifu-reserve.png"
              alt="A table full of Shifu dishes"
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
