import { Phone, Car, Search, Wrench } from "lucide-react";

const steps = [
  {
    icon: Phone,
    title: "Звонок",
    description: "Свяжитесь с нами по телефону",
    time: "1 минута",
  },
  {
    icon: Car,
    title: "Выезд мастера",
    description: "Приедем в удобное для вас время",
    time: "30–60 минут",
  },
  {
    icon: Search,
    title: "Диагностика",
    description: "Бесплатный осмотр техники",
    time: "15 минут",
  },
  {
    icon: Wrench,
    title: "Ремонт",
    description: "Устраним неисправность",
    time: "1–3 часа",
  },
];

const Process = () => {
  return (
    <section id="process" className="py-16 md:py-24 bg-card">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="mb-4 text-foreground">Как мы работаем</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Простой и прозрачный процесс ремонта вашей техники
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative animate-fade-in"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="text-center">
                <div className="relative inline-block mb-6">
                  <div className="w-20 h-20 rounded-full street-gradient flex items-center justify-center mx-auto shadow-xl">
                    <step.icon className="h-10 w-10 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-secondary text-white flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>
                </div>
                <h3 className="mb-2 text-xl font-bold text-foreground">{step.title}</h3>
                <p className="text-muted-foreground mb-2">{step.description}</p>
                <div className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold">
                  {step.time}
                </div>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary/50 to-transparent" />
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="tel:+74951476779">
            <button className="street-gradient text-white font-bold px-8 py-4 rounded-lg text-lg shadow-xl hover:shadow-2xl transition-all">
              Начать ремонт: +7 (495) 147-67-79
            </button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Process;
