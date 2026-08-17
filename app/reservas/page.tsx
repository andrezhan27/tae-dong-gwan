import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const restaurantInfo = {
  reservationWidgetUrl: "https://reserve.intelis.pt/taedonggwan",
};

export const metadata: Metadata = {
  title: "Reservar mesa",
  description: "Reserve a sua mesa no Tae Dong Gwan.",
  alternates: { canonical: "/reservas" },
  robots: { index: false, follow: false },
};

export default function ReservationsPage() {
  return (
    <main className="reservation-page">
      <header className="reservation-header">
        <Link className="reservation-brand" href="/#home" scroll>
          <span>TAE DONG GWAN</span>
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
          title="Tae Dong Gwan Reservation Form"
        />
      </div>
    </main>
  );
}
