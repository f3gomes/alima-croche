import { Star } from "lucide-react";

export default function Highlights() {
  const bestSellers = [
    {
      id: 1,
      name: "Angel",
      price: "R$ 149,90",
      image: "/src/assets/Angel - 149,90.jpg",
    },
    {
      id: 2,
      name: "Amigurumi Raposinha",
      price: "R$ 95,00",
      image: "/src/assets/Branca de Neve - 289,90.jpg",
    },
    {
      id: 3,
      name: "Manta Conforto",
      price: "R$ 320,00",
      image: "/src/assets/Nossa Senhora de Fátima - 189,90.jpg",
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
