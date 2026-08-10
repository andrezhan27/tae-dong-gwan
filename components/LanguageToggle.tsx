"use client";

import { useLanguage } from "./LanguageProvider";

export function LanguageToggle({ light = false }: { light?: boolean }) {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className={`language-toggle ${light ? "language-toggle--light" : ""}`}
      aria-label="Language selection"
    >
      {(["pt", "en"] as const).map((item) => (
        <button
          type="button"
          key={item}
          onClick={() => setLanguage(item)}
          aria-pressed={language === item}
          className={language === item ? "is-active" : ""}
        >
          {item.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
