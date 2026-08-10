"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./Reveal";

const images = Array.from({ length: 6 }, (_, index) => `/images/restaurant/space-${index + 1}.png`);

export function SpaceGallery() {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();

  return (
    <section id="space" className="section space-section">
      <div className="site-container space-container">
        <div className="section-header section-header--split">
          <Reveal><p className="section-label"><span>01</span>{t.space.label}</p></Reveal>
          <Reveal>
            <h2 className="display-heading space-heading">
              <span>{t.space.title1}</span>
              <span>{t.space.title2}</span>
              <span>{t.space.title3}</span>
            </h2>
          </Reveal>
        </div>

        <div className="space-grid">
          {images.map((src, index) => (
            <motion.figure
              className="space-image-wrap"
              key={src}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.75, delay: (index % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src={src}
                alt={`${t.space.image} ${index + 1}`}
                fill
                sizes="(max-width: 820px) 44vw, 38vw"
                className="space-image"
              />
              <figcaption>0{index + 1}</figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
