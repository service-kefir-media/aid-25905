import { Wrench } from "lucide-react";

const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-secondary text-secondary-foreground py-12 border-t border-border">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Wrench className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">OnWash</span>
            </div>
            <p className="text-secondary-foreground/80 mb-4">
              Профессиональный ремонт бытовой техники в Москве с 2014 года
            </p>
            <a href="tel:+74951476779" className="text-lg font-semibold text-primary hover:underline">
              +7 (495) 147-67-79
            </a>
          </div>

          <div>
            <h4 className="font-bold mb-4">Навигация</h4>
            <nav className="flex flex-col gap-2">
              <button onClick={() => scrollToSection("services")} className="text-left text-secondary-foreground/80 hover:text-primary transition-colors">
                Услуги
              </button>
              <button onClick={() => scrollToSection("benefits")} className="text-left text-secondary-foreground/80 hover:text-primary transition-colors">
                Преимущества
              </button>
              <button onClick={() => scrollToSection("about")} className="text-left text-secondary-foreground/80 hover:text-primary transition-colors">
                О компании
              </button>
              <button onClick={() => scrollToSection("contacts")} className="text-left text-secondary-foreground/80 hover:text-primary transition-colors">
                Контакты
              </button>
            </nav>
          </div>

          <div>
            <h4 className="font-bold mb-4">Контакты</h4>
            <div className="space-y-2 text-secondary-foreground/80">
              <p>Смоленская пл., 3, Москва</p>
              <p>Ежедневно: 8:00 – 22:00</p>
              <p>Консультации 24/7</p>
            </div>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/20 pt-8 text-center text-secondary-foreground/60">
          <p>&copy; 2014–2025 OnWash. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
