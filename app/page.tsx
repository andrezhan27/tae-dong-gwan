import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { MenuSection } from "@/components/MenuSection";
import { Navbar } from "@/components/Navbar";
import { RestaurantInfo } from "@/components/RestaurantInfo";
import { SpaceGallery } from "@/components/SpaceGallery";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SpaceGallery />
        <MenuSection />
        <RestaurantInfo />
      </main>
      <Footer />
    </>
  );
}
