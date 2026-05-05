import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Products from './components/Products';
import WhyUs from './components/WhyUs';
import OfferBanner from './components/OfferBanner';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0D0D0D]">
      <div className="grain" />
      <Navbar />
      <Hero />
      <Marquee />
      <Products />
      <WhyUs />
      <OfferBanner />
      <Testimonials />
      <Footer />
    </div>
  );
}
