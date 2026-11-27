/**
 * The home page. Sections appear top to bottom in the order below.
 * Each section lives in its own file in its own folder under components/.
 */

// Page frame (always visible)
import ScrollProgress from "@/components/shared/scroll-progress";
import Navbar from "@/components/navbar/navbar";
import Footer from "@/components/footer/footer";
import FloatingContact from "@/components/floating-contact/floating-contact";

// Page sections
import Hero from "@/components/hero/hero";
import About from "@/components/about/about";
import Services from "@/components/services/services";
import Testimonials from "@/components/testimonials/testimonials";
import WhyChooseUs from "@/components/why-choose-us/why-choose-us";
import Industries from "@/components/industries/industries";
import CtaBanner from "@/components/cta-banner/cta-banner";
import Contact from "@/components/contact/contact";

// Search engine data (invisible)
import JsonLd from "@/components/seo/json-ld";

export default function Home() {
  return (
    <>
      <JsonLd />
      <ScrollProgress />
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Services />
        <Testimonials />
        <WhyChooseUs />
        <Industries />
        <CtaBanner />
        <Contact />
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}
