import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tae-dong-gwan.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Tae Dong Gwan | Restaurante Coreano",
    template: "%s | Tae Dong Gwan",
  },
  description: "Sabores coreanos para partilhar numa atmosfera inesquecível no Parque das Nações, Lisboa.",
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/logo-nobg.png?v=3", type: "image/png" }],
    apple: "/logo-nobg.png?v=3",
  },
  openGraph: {
    title: "Tae Dong Gwan",
    description: "Sabores coreanos, feitos para partilhar.",
    type: "website",
    locale: "pt_PT",
    images: [{ url: "/hero-desktop.png", width: 1677, height: 938, alt: "Tae Dong Gwan" }],
  },
  twitter: { card: "summary_large_image", title: "Tae Dong Gwan", description: "Sabores coreanos, feitos para partilhar.", images: ["/hero-desktop.png"] },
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
