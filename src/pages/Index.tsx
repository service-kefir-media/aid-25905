import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Benefits from "@/components/Benefits";
import Process from "@/components/Process";
import About from "@/components/About";
import Contacts from "@/components/Contacts";
import Footer from "@/components/Footer";

const Index = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "OnWash",
    "description": "Профессиональный ремонт бытовой техники в Москве",
    "image": "https://lovable.dev/opengraph-image-p98pqg.png",
    "telephone": "+74951476779",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Смоленская пл., 3",
      "addressLocality": "Москва",
      "addressCountry": "RU"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "55.7481",
      "longitude": "37.5817"
    },
    "openingHours": "Mo-Su 08:00-22:00",
    "priceRange": "$$",
    "foundingDate": "2014"
  };

  return (
    <>
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      </Helmet>
      
      <div className="min-h-screen">
        <Header />
        <main>
          <Hero />
          <Services />
          <Benefits />
          <Process />
          <About />
          <Contacts />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
