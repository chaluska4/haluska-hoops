import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Trust from "@/components/Trust";
import About from "@/components/About";
import Training from "@/components/Training";
import Pricing from "@/components/Pricing";
import Instagram from "@/components/Instagram";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-white">
      <Navigation />
      <Hero />
      <Trust />
      <About />
      <Training />
      <Pricing />
      <Instagram />
      <Contact />
      <Footer />
    </main>
  );
}
