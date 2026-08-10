import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const restaurantInfo = {
  reservationWidgetUrl: "https://reserve.intelis.pt/shifuramen-expo",
};

export const metadata: Metadata = {
  title: "Reservar mesa",
  description: "Reserve a sua mesa no Shifu Ramen Expo.",
  alternates: { canonical: "/reservas" },
  robots: { index: false, follow: false },
};

export default function ReservationsPage() {
  return (
    <main className="reservation-page">
      <header className="reservation-header">
        <Link className="reservation-brand" href="/#home" scroll>
          <Image src="/logo/shifu-ramen-logo.png" alt="Ramen Shifu logo" width={44} height={44} />
          <span>SHIFU <small>RAMEN</small></span>
        </Link>
        <Link className="reservation-back" href="/#home" scroll>
          <ArrowLeft size={17} aria-hidden="true" /> Voltar
        </Link>
      </header>
      <div className="reservation-frame">
        <iframe
          className="block h-full w-full border-0"
          loading="eager"
          src={restaurantInfo.reservationWidgetUrl}
          title="Shifu Ramen Reservation Form"
        />
      </div>
    </main>
  );
}
