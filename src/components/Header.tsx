import { Wrench, Menu, X, Phone } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <button
          onClick={() => scrollToSection("hero")}
          className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
        >
          <Wrench className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold tracking-tight">OnWash</span>
        </button>

        <nav className="hidden md:flex items-center gap-6">
          <button onClick={() => scrollToSection("services")} className="text-sm font-medium hover:text-primary transition-colors">
            Услуги
          </button>
          <button onClick={() => scrollToSection("benefits")} className="text-sm font-medium hover:text-primary transition-colors">
            Преимущества
          </button>
          <button onClick={() => scrollToSection("about")} className="text-sm font-medium hover:text-primary transition-colors">
            О компании
          </button>
          <button onClick={() => scrollToSection("contacts")} className="text-sm font-medium hover:text-primary transition-colors">
            Контакты
          </button>
        </nav>

        <div className="flex items-center gap-4">
          <a href="tel:+74951476779" className="hidden md:block">
            <Button size="sm" className="street-gradient text-white font-semibold shadow-lg hover:shadow-xl transition-all">
              <Phone className="h-4 w-4 mr-2" />
              +7 (495) 147-67-79
            </Button>
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-foreground"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className="md:hidden border-t border-border/40 bg-background animate-slide-up">
          <div className="container py-4 flex flex-col gap-4">
            <button onClick={() => scrollToSection("services")} className="text-left py-2 hover:text-primary transition-colors">
              Услуги
            </button>
            <button onClick={() => scrollToSection("benefits")} className="text-left py-2 hover:text-primary transition-colors">
              Преимущества
            </button>
            <button onClick={() => scrollToSection("about")} className="text-left py-2 hover:text-primary transition-colors">
              О компании
            </button>
            <button onClick={() => scrollToSection("contacts")} className="text-left py-2 hover:text-primary transition-colors">
              Контакты
            </button>
            <a href="tel:+74951476779" className="w-full">
              <Button className="w-full street-gradient text-white font-semibold">
                <Phone className="h-4 w-4 mr-2" />
                +7 (495) 147-67-79
              </Button>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
