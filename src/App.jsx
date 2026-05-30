import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import Services from "./components/sections/Services";
import About from "./components/sections/About";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import Coverage from "./components/sections/Coverage";
import QuoteCTA from "./components/sections/QuoteCTA";
import Footer from "./components/layout/Footer";

export default function App() {
  return (
    <main className="bg-white text-black overflow-hidden">
      <Navbar />

      <Hero />

      <Services />

      <About />

      <WhyChooseUs />

      <Coverage />

      <QuoteCTA />

      <Footer />
    </main>
  );
}