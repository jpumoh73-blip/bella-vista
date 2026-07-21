import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SignatureDishes from "../components/SignatureDishes";
import About from "../components/About";
import Gallery from "../components/Gallery";
import Testimonials from "../components/Testimonials";
import Reservation from "../components/Reservation";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <SignatureDishes />
      <About />
      <Gallery />
      <Testimonials />
      <Reservation />
      <Footer />
    </>
  );
}