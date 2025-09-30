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
    <section id="hero" className="relative min-h-[85vh] md:min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Профессиональный ремонт бытовой техники в городской мастерской OnWash"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/95 via-foreground/85 to-foreground/60" />
      </div>

      <div className="container relative z-10 py-12 md:py-16 px-4 md:px-6">
        <div className="max-w-3xl">
          <h1 className="text-white mb-4 md:mb-6 text-3xl md:text-5xl lg:text-6xl animate-slide-in" style={{ textShadow: "3px 3px 12px rgba(0,0,0,0.8)" }}>
            Профессиональный ремонт техники с гарантией до 2 лет
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl text-white mb-6 md:mb-8 animate-slide-in leading-relaxed" style={{ animationDelay: "0.1s", textShadow: "2px 2px 8px rgba(0,0,0,0.7)" }}>
            Бесплатная диагностика. Выезд мастера за 30–60 минут по всей Москве. Оригинальные запчасти в наличии.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mb-8 md:mb-12 animate-slide-in" style={{ animationDelay: "0.2s" }}>
            <a href="tel:+74951476779" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto street-gradient text-white font-bold text-base md:text-lg px-6 md:px-8 py-5 md:py-6 shadow-2xl hover:shadow-[0_0_30px_rgba(180,83,9,0.5)] transition-all">
                <Phone className="h-5 w-5 mr-2 flex-shrink-0" />
                <span className="whitespace-nowrap">Позвонить сейчас</span>
              </Button>
            </a>
            <Button
              size="lg"
              variant="secondary"
              onClick={scrollToServices}
              className="w-full sm:w-auto bg-white text-foreground hover:bg-white/90 font-semibold text-base md:text-lg px-6 md:px-8 py-5 md:py-6 shadow-xl"
            >
              Узнать стоимость
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="flex items-center gap-3 bg-foreground/40 backdrop-blur-md rounded-lg p-3 md:p-4 border border-white/30">
              <Clock className="h-7 w-7 md:h-8 md:w-8 text-primary flex-shrink-0" style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.5))" }} />
              <div>
                <div className="text-white font-bold text-sm md:text-base" style={{ textShadow: "1px 1px 4px rgba(0,0,0,0.8)" }}>Выезд</div>
                <div className="text-white text-xs md:text-sm" style={{ textShadow: "1px 1px 4px rgba(0,0,0,0.8)" }}>30–60 минут</div>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-foreground/40 backdrop-blur-md rounded-lg p-3 md:p-4 border border-white/30">
              <Shield className="h-7 w-7 md:h-8 md:w-8 text-primary flex-shrink-0" style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.5))" }} />
              <div>
                <div className="text-white font-bold text-sm md:text-base" style={{ textShadow: "1px 1px 4px rgba(0,0,0,0.8)" }}>Гарантия</div>
                <div className="text-white text-xs md:text-sm" style={{ textShadow: "1px 1px 4px rgba(0,0,0,0.8)" }}>До 24 месяцев</div>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-foreground/40 backdrop-blur-md rounded-lg p-3 md:p-4 border border-white/30">
              <Wrench className="h-7 w-7 md:h-8 md:w-8 text-primary flex-shrink-0" style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.5))" }} />
              <div>
                <div className="text-white font-bold text-sm md:text-base" style={{ textShadow: "1px 1px 4px rgba(0,0,0,0.8)" }}>Диагностика</div>
                <div className="text-white text-xs md:text-sm" style={{ textShadow: "1px 1px 4px rgba(0,0,0,0.8)" }}>Бесплатно</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
