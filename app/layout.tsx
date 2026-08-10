import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://shifu-ramen-expo.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Shifu Ramen Expo | Restaurante Japonês",
    template: "%s | Shifu Ramen Expo",
  },
  description: "Ramen intenso, pequenos pratos e uma atmosfera inesquecível no Parque das Nações, Lisboa.",
  alternates: { canonical: "/" },
  icons: { icon: "/logo/shifu-ramen-logo.png" },
  openGraph: {
    title: "Shifu Ramen Expo",
    description: "Ramen feito sem pressa. Servido com carácter.",
    type: "website",
    locale: "pt_PT",
    images: [{ url: "/images/hero/shifu-hero.png", width: 1672, height: 941, alt: "Shifu Ramen Expo" }],
  },
  twitter: { card: "summary_large_image", title: "Shifu Ramen Expo", description: "Ramen feito sem pressa. Servido com carácter.", images: ["/images/hero/shifu-hero.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt" data-scroll-behavior="smooth">
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
