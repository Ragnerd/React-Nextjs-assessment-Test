import HeroSlider from "@/components/hero/HeroSlider";
import Footer from "@/components/layouts/Footer";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import Testimonials from "@/components/sections/Testimonials";
import ToolsAndScanners from "@/components/sections/ToolsAndScanners";
import WhyChooseUs from "@/components/sections/WhyChooseUs";

export default function Home() {
  return (
    <main>
      <HeroSlider />
      <ToolsAndScanners />
      <WhyChooseUs />
      <FeaturedProducts />
      <Testimonials />
      <Footer />
    </main>
  );
}
