"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "./LanguageProvider";
import { LanguageToggle } from "./LanguageToggle";

const reserveUrl = "/reservas";

export function Navbar() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const leftLinks = [
    ["#home", t.nav.home],
    ["#space", t.nav.space],
    ["#menu", t.nav.menu],
  ];
  const rightLinks = [
    ["#events", t.nav.events],
    ["#information", t.nav.info],
  ];
  const mobileLinks = [...leftLinks, ...rightLinks];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`navbar ${scrolled || open ? "navbar--solid" : ""} ${open ? "navbar--open" : ""}`}>
      <div className="nav-inner">
        <a className="wordmark" href="#home" aria-label="Shifu Ramen Expo home">
          <span>SHIFU</span>
          <small>RAMEN</small>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {leftLinks.map(([href, label]) => (
            <a key={href} href={href}>{label}</a>
          ))}
          <a className="nav-center-logo" href="#home" aria-label="Shifu Ramen home">
            <Image src="/logo/shifu-ramen-logo.png" alt="" width={48} height={48} />
          </a>
          {rightLinks.map(([href, label]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </nav>

        <div className="nav-actions">
          <LanguageToggle light={!scrolled && !open} />
          <a className="nav-reserve" href={reserveUrl}>
            {t.nav.reserve}
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={open ? t.nav.close : t.nav.open}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, clipPath: reduceMotion ? "none" : "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: reduceMotion ? "none" : "inset(0 0 100% 0)" }}
            transition={{ duration: reduceMotion ? 0.15 : 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Mobile navigation">
              {mobileLinks.map(([href, label], index) => (
                <motion.a
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: reduceMotion ? 0 : 0.08 + index * 0.05 }}
                >
                  <small>0{index + 1}</small>{label}
                </motion.a>
              ))}
            </nav>
            <a className="mobile-reserve" href={reserveUrl}>
              {t.nav.reserve}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
