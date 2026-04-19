import { Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    id: 1,
    name: "Mariana Silva",
    role: "Cliente desde 2022",
    content: "A bolsa que comprei superou todas as minhas expectativas. O acabamento é impecável e sempre que uso recebo elogios. Sinto o carinho em cada ponto!",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 2,
    name: "Camila Borges",
    role: "Cliente",
    content: "Encomendei um amigurumi para meu sobrinho e estou encantada. O atendimento pelo WhatsApp foi super rápido e acolhedor, voltarei a comprar com certeza.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 3,
    name: "Juliana Mendes",
    role: "Decoradora",
    content: "Os cestos organizadores deram um toque rústico e chique incrível para a sala da minha cliente. Peças sofisticadas e de altíssima qualidade visual.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-surface/50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-text mb-4">Laços Além do Fio</h2>
          <p className="text-text-light text-lg">
            O que as nossas clientes dizem sobre suas experiências com o nosso ateliê.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.id} className="bg-white p-8 rounded-3xl shadow-sm border border-surface relative">
              <Quote className="absolute top-8 right-8 text-surface w-12 h-12 rotate-180" />
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-14 h-14 rounded-full object-cover border-2 border-surface"
                />
                <div>
                  <h4 className="font-serif font-medium text-text">{testimonial.name}</h4>
                  <span className="text-xs text-text-light uppercase tracking-wider">{testimonial.role}</span>
                </div>
              </div>
              <p className="text-text-light font-light leading-relaxed italic z-10 relative">
                "{testimonial.content}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
