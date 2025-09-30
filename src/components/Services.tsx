import { WashingMachine, Refrigerator, UtensilsCrossed, Microwave, Flame, Lightbulb } from "lucide-react";

const services = [
  {
    icon: WashingMachine,
    title: "Ремонт стиральных машин",
    items: ["Устранение засоров", "Замена барабана", "Ремонт электроники", "Замена подшипников"],
  },
  {
    icon: Refrigerator,
    title: "Ремонт холодильников",
    items: ["Замена компрессора", "Ремонт термостата", "Устранение утечки фреона", "Разморозка системы"],
  },
  {
    icon: UtensilsCrossed,
    title: "Ремонт посудомоечных машин",
    items: ["Замена помпы", "Чистка фильтров", "Замена нагревательного элемента", "Ремонт электроники"],
  },
  {
    icon: Microwave,
    title: "Ремонт микроволновых печей",
    items: ["Замена магнетрона", "Ремонт дверцы", "Замена поворотного стола", "Ремонт электроники"],
  },
  {
    icon: Flame,
    title: "Ремонт плит и духовок",
    items: ["Замена конфорок", "Ремонт терморегулятора", "Замена дверцы духовки", "Ремонт электроники"],
  },
  {
    icon: Lightbulb,
    title: "Ремонт мелкой техники",
    items: ["Ремонт чайников", "Ремонт утюгов", "Ремонт пылесосов", "Ремонт миксеров"],
  },
];

const Services = () => {
  return (
    <section id="services" className="py-16 md:py-24 bg-card">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="mb-4 text-foreground">Наши услуги</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Профессиональный ремонт любой бытовой техники с использованием оригинальных запчастей
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-6 rounded-lg border-2 border-border bg-background hover:border-primary transition-all duration-300 urban-shadow hover:urban-shadow-lg animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-lg street-gradient flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="h-7 w-7 text-white" />
              </div>
              <h3 className="mb-4 text-foreground">{service.title}</h3>
              <ul className="space-y-2">
                {service.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-muted-foreground">
                    <span className="text-primary mt-1.5 flex-shrink-0">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="tel:+74951476779">
            <button className="street-gradient text-white font-bold px-8 py-4 rounded-lg text-lg shadow-xl hover:shadow-2xl transition-all">
              Заказать ремонт: +7 (495) 147-67-79
            </button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
