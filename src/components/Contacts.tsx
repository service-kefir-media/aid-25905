import { Phone, MapPin, Clock } from "lucide-react";

const Contacts = () => {
  return (
    <section id="contacts" className="py-16 md:py-24 bg-card">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="mb-4 text-foreground">Контакты</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Свяжитесь с нами удобным способом
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center p-8 bg-background rounded-lg border-2 border-border urban-shadow">
              <div className="w-16 h-16 rounded-full street-gradient flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-bold text-lg mb-3 text-foreground">Телефон</h3>
              <a href="tel:+74951476779" className="text-xl font-bold text-primary hover:underline block mb-2">
                +7 (495) 147-67-79
              </a>
              <p className="text-sm text-muted-foreground">Консультации 24/7</p>
            </div>

            <div className="text-center p-8 bg-background rounded-lg border-2 border-border urban-shadow">
              <div className="w-16 h-16 rounded-full street-gradient flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-bold text-lg mb-3 text-foreground">Адрес</h3>
              <p className="text-muted-foreground">Смоленская пл., 3</p>
              <p className="text-muted-foreground">Москва</p>
              <p className="text-sm text-muted-foreground mt-2">Выезд по всему городу</p>
            </div>

            <div className="text-center p-8 bg-background rounded-lg border-2 border-border urban-shadow">
              <div className="w-16 h-16 rounded-full street-gradient flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-bold text-lg mb-3 text-foreground">Режим работы</h3>
              <p className="text-muted-foreground font-semibold">Ежедневно</p>
              <p className="text-muted-foreground">8:00 – 22:00</p>
              <p className="text-sm text-muted-foreground mt-2">Приём заявок круглосуточно</p>
            </div>
          </div>

          <div className="text-center bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg p-8 md:p-12 border-2 border-primary/20">
            <h3 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
              Готовы помочь с ремонтом вашей техники?
            </h3>
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
              Позвоните нам прямо сейчас, и мастер приедет уже через 30–60 минут
            </p>
            <a href="tel:+74951476779">
              <button className="street-gradient text-white font-bold px-10 py-5 rounded-lg text-xl shadow-2xl hover:shadow-[0_0_40px_rgba(180,83,9,0.4)] transition-all">
                <Phone className="inline-block h-6 w-6 mr-3" />
                Позвонить: +7 (495) 147-67-79
              </button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contacts;
