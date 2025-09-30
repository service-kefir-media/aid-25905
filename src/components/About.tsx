import { UserCheck, Medal, Briefcase } from "lucide-react";

const team = [
  {
    icon: Briefcase,
    role: "Главный инженер",
    experience: "10+ лет опыта",
  },
  {
    icon: Medal,
    role: "Старший мастер",
    experience: "7+ лет опыта",
  },
  {
    icon: UserCheck,
    role: "Специалист по диагностике",
    experience: "5+ лет опыта",
  },
];

const About = () => {
  return (
    <section id="about" className="py-16 md:py-24 concrete-bg">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="mb-6 text-foreground">О компании OnWash</h2>
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p className="text-xl leading-relaxed mb-6">
                С 2014 года мы предоставляем профессиональные услуги по ремонту бытовой техники в Москве. 
                За 11 лет работы мы помогли более 10,000 клиентам вернуть к жизни их технику.
              </p>
              <p className="text-lg leading-relaxed">
                Наша команда сертифицированных мастеров работает только с оригинальными запчастями 
                и предоставляет гарантию до 2 лет на все виды работ. Мы гордимся тем, что 99% наших 
                ремонтов выполняются с первого раза, а выезд мастера осуществляется в течение 30–60 минут 
                по всей Москве.
              </p>
            </div>
          </div>

          <div className="mb-12">
            <h3 className="text-2xl font-bold text-center mb-8 text-foreground">Наша команда</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {team.map((member, index) => (
                <div
                  key={index}
                  className="p-6 bg-card rounded-lg border-2 border-border text-center urban-shadow hover:border-primary transition-all duration-300 animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-16 h-16 rounded-full street-gradient flex items-center justify-center mx-auto mb-4">
                    <member.icon className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="font-bold text-lg mb-2 text-foreground">{member.role}</h4>
                  <p className="text-muted-foreground">{member.experience}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-primary/5 rounded-lg">
              <div className="text-4xl font-bold text-primary mb-2">11</div>
              <div className="text-sm text-muted-foreground">лет на рынке</div>
            </div>
            <div className="text-center p-6 bg-primary/5 rounded-lg">
              <div className="text-4xl font-bold text-primary mb-2">10K+</div>
              <div className="text-sm text-muted-foreground">клиентов</div>
            </div>
            <div className="text-center p-6 bg-primary/5 rounded-lg">
              <div className="text-4xl font-bold text-primary mb-2">99%</div>
              <div className="text-sm text-muted-foreground">успешных ремонтов</div>
            </div>
            <div className="text-center p-6 bg-primary/5 rounded-lg">
              <div className="text-4xl font-bold text-primary mb-2">24 мес</div>
              <div className="text-sm text-muted-foreground">гарантия</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
