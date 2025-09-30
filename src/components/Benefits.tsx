import { Award, Users, TrendingUp, Clock, Shield, Wrench } from "lucide-react";

const benefits = [
  {
    icon: Clock,
    title: "11 лет опыта",
    description: "На рынке с 2014 года",
  },
  {
    icon: Users,
    title: "10,000+ клиентов",
    description: "Довольных заказчиков",
  },
  {
    icon: TrendingUp,
    title: "99% успешных ремонтов",
    description: "Высокое качество работ",
  },
  {
    icon: Shield,
    title: "Гарантия до 2 лет",
    description: "На все виды работ",
  },
  {
    icon: Wrench,
    title: "Оригинальные запчасти",
    description: "Всегда в наличии",
  },
  {
    icon: Award,
    title: "Сертифицированные мастера",
    description: "Профессиональная команда",
  },
];

const Benefits = () => {
  return (
    <section id="benefits" className="py-16 md:py-24 concrete-bg">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="mb-4 text-foreground">Наши преимущества</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Почему более 10,000 клиентов доверяют нам свою технику
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group p-8 bg-card rounded-lg border-2 border-border hover:border-primary transition-all duration-300 urban-shadow hover:urban-shadow-lg animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-16 h-16 rounded-lg street-gradient flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <benefit.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-foreground">{benefit.title}</h3>
              <p className="text-muted-foreground">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
