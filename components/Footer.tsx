"use client";

import Image from "next/image";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

const reserveUrl = "/reservas";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  const links = [
    ["#home", t.nav.home],
    ["#space", t.nav.space],
    ["#menu", t.nav.menu],
    ["#information", t.nav.info],
  ];

  return (
    <footer className="footer">
      <div className="site-container">
        <div className="footer-top">
          <div className="footer-brand">
            <Image src="/logo-nobg.webp" alt="Tae Dong Gwan logo" width={76} height={76} />
            <p><strong>TAE DONG GWAN</strong></p>
          </div>
          <a className="back-to-top" href="#home" aria-label="Back to top"><ArrowUp aria-hidden="true" /></a>
        </div>

        <div className="footer-links">
          <nav aria-label="Footer navigation">
            {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
            <a href={reserveUrl}>{t.nav.reserve}</a>
          </nav>
          <div>
            <p>{t.footer.follow}</p>
            <a href="https://www.instagram.com/taedonggwan.lisboa/" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.facebook.com/profile.php?id=61587754830639#" target="_blank" rel="noreferrer">Facebook</a>
          </div>
          <div>
            <p>Legal</p>
            <a href="/privacy">{t.footer.privacy}</a>
            <a href="https://www.livroreclamacoes.pt/Inicio/" target="_blank" rel="noreferrer">{t.footer.legal}</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} TAE DONG GWAN.</span>
          <span>{t.footer.designed} <a href="https://www.intelis.pt/" target="_blank" rel="noreferrer">INTELIS</a> · {t.footer.rights}</span>
        </div>
      </div>
    </footer>
  );
}
