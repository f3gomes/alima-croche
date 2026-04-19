import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image Setup: Note to user: Add high-res texture image here later */}
      <div 
        className="absolute inset-0 z-0 bg-surface"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-surface/90 to-surface/40 z-10"></div>
        {/* Generative placeholder texture */}
        <div className="w-full h-full object-cover opacity-30 bg-[url('https://images.unsplash.com/photo-1606722590583-6951b5ea92a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center"></div>
      </div>

      <div className="container mx-auto px-4 relative z-20 pt-20 animate-fade-in">
        <div className="max-w-2xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-secondary border border-secondary/30 text-sm font-medium mb-6">
            Arte feita à mão
          </span>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-text leading-tight mb-6">
            Tradição em cada <span className="text-primary italic">ponto</span>,<br/> inovação em cada detalhe.
          </h1>
          <p className="text-lg text-text-light mb-10 max-w-xl font-sans font-light leading-relaxed">
            Descubra o universo do crochê através de peças exclusivas, feitas com dedicação e afeto para trazer aconchego ao seu dia a dia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#vitrine" 
              className="inline-flex items-center justify-center gap-2 bg-primary text-white px-8 py-3.5 rounded-full hover:bg-primary/90 transition-all font-medium text-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Explorar Catálogo
              <ArrowRight size={20} />
            </a>
            <a 
              href="#historia" 
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-full border border-primary/20 bg-white/50 backdrop-blur-sm text-text hover:bg-white/80 transition-all font-medium text-lg"
            >
              Conhecer a História
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
