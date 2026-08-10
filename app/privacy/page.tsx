import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacidade",
  description: "Política de privacidade do Shifu Ramen Expo.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className="legal-page">
      <Link href="/">← Shifu Ramen</Link>
      <p className="section-label"><span>Legal</span>Privacidade</p>
      <h1>Política de privacidade</h1>
      <p>Este website não recolhe dados pessoais diretamente. As reservas são processadas através da plataforma Intelis, sujeita à respetiva política de privacidade.</p>
      <p>Os links para mapas e redes sociais conduzem a serviços externos que podem utilizar cookies e recolher dados de acordo com as suas próprias políticas.</p>
      <p>Para questões relacionadas com privacidade, contacte-nos através do número +351 926 272 923.</p>
    </main>
  );
}
