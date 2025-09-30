import { Phone, Clock, Shield, Wrench } from "lucide-react";
import { Button } from "./ui/button";
import heroImage from "@/assets/hero-image.jpg";

const Hero = () => {
  const scrollToServices = () => {
    const element = document.getElementById("services");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Профессиональный ремонт бытовой техники в городской мастерской OnWash"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-transparent" />
      </div>

      <div className="container relative z-10 py-16 md:py-24">
        <div className="max-w-3xl">
          <h1 className="text-white mb-6 animate-slide-in" style={{ textShadow: "2px 2px 8px rgba(0,0,0,0.5)" }}>
            Профессиональный ремонт техники с гарантией до 2 лет
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 animate-slide-in" style={{ animationDelay: "0.1s" }}>
            Бесплатная диагностика. Выезд мастера за 30–60 минут по всей Москве. Оригинальные запчасти в наличии.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-slide-in" style={{ animationDelay: "0.2s" }}>
            <a href="tel:+74951476779">
              <Button size="lg" className="w-full sm:w-auto street-gradient text-white font-bold text-lg px-8 py-6 shadow-2xl hover:shadow-[0_0_30px_rgba(180,83,9,0.5)] transition-all">
                <Phone className="h-5 w-5 mr-2" />
                Позвонить сейчас
              </Button>
            </a>
            <Button
              size="lg"
              variant="secondary"
              onClick={scrollToServices}
              className="w-full sm:w-auto bg-white/95 text-foreground hover:bg-white font-semibold text-lg px-8 py-6 shadow-xl"
            >
              Узнать стоимость
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <Clock className="h-8 w-8 text-primary flex-shrink-0" />
              <div>
                <div className="text-white font-semibold">Выезд</div>
                <div className="text-white/80 text-sm">30–60 минут</div>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <Shield className="h-8 w-8 text-primary flex-shrink-0" />
              <div>
                <div className="text-white font-semibold">Гарантия</div>
                <div className="text-white/80 text-sm">До 24 месяцев</div>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <Wrench className="h-8 w-8 text-primary flex-shrink-0" />
              <div>
                <div className="text-white font-semibold">Диагностика</div>
                <div className="text-white/80 text-sm">Бесплатно</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
