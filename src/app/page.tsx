import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Positioning from "@/components/Positioning";
import Offres from "@/components/Offres";
import Infogerance from "@/components/Infogerance";
import Processus from "@/components/Processus";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Positioning />
        <Offres />
        <Infogerance />
        <Processus />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
