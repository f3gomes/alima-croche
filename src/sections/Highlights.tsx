import { Star } from "lucide-react";

export default function Highlights() {
  const bestSellers = [
    {
      id: 1,
      name: "Bolsa Boho Chic",
      price: "R$ 180,00",
      image: "https://images.unsplash.com/photo-1590736704728-f4730bb30770?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 2,
      name: "Amigurumi Raposinha",
      price: "R$ 95,00",
      image: "https://images.unsplash.com/photo-1588629737119-335e23635a70?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 3,
      name: "Manta Conforto",
      price: "R$ 320,00",
      image: "https://images.unsplash.com/photo-1584992236310-6edddc08acff?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    }
  ];

  return (
    <section className="py-20 bg-surface/30">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2 text-primary">
              <Star size={18} fill="currentColor" />
              <span className="font-semibold tracking-wider uppercase text-sm">Mais Vendidos</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif text-text">Favoritos do Ateliê</h2>
          </div>
          <a href="#vitrine" className="hidden md:inline-flex text-primary font-medium hover:underline border-b border-transparent hover:border-primary pb-0.5 transition-all">
            Ver todos as peças &rarr;
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {bestSellers.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-surface mb-4">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors"></div>
              </div>
              <h3 className="font-serif text-xl font-medium text-text mb-1">{item.name}</h3>
              <p className="text-text-light font-medium">{item.price}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-10 text-center md:hidden">
          <a href="#vitrine" className="inline-flex items-center gap-2 text-primary font-medium">
            Ver todas as peças &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
