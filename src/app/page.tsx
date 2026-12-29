import BannerSection from "./BannerSection/page";
import ProductCard from "./homepage/ProductCard";
import HeroSection from "./homepage/HeroSection";

export default function Home() {
  return (
    <main>
      <BannerSection />
      <ProductCard />
      <HeroSection />
    </main>
  );
}