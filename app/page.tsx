import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Trust from "@/components/Trust";
import About from "@/components/About";
import Training from "@/components/Training";
import Pricing from "@/components/Pricing";
import Instagram from "@/components/Instagram";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import MobileCTA from "@/components/MobileCTA";

export default function Home() {
  return (
    <main className="bg-white pb-20 md:pb-0">
      <Navigation />
      <Hero />
      <Trust />
      <About />
      <Training />
      <Pricing />
      <Instagram />
      <Testimonials />
      <Contact />
      <Footer />
      <MobileCTA />
    </main>
  );
}
