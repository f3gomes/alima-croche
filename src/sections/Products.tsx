import { useState } from 'react';
import { Search, MessageCircle } from 'lucide-react';

const CATEGORIES = ["Tudo", "Moda", "Decoração", "Acessórios", "Amigurumi"];

const PRODUCTS = [
  {
    id: 1,
    name: "Cesto Organizador",
    category: "Decoração",
    price: "R$ 85,00",
    image: "https://images.unsplash.com/photo-1584992236310-6edddc08acff?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "Bolsa Verão Boho",
    category: "Moda",
    price: "R$ 180,00",
    image: "https://images.unsplash.com/photo-1590736704728-f4730bb30770?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "Ursinho Amigurumi",
    category: "Amigurumi",
    price: "R$ 95,00",
    image: "https://images.unsplash.com/photo-1588629737119-335e23635a70?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    name: "Sousplat Clássico",
    category: "Decoração",
    price: "R$ 45,00",
    image: "https://images.unsplash.com/photo-1620021665604-db80a22ff507?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    name: "Brinco Mandala",
    category: "Acessórios",
    price: "R$ 35,00",
    image: "https://images.unsplash.com/photo-1611085583191-a3b181a88bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    name: "Cardigan Inverno",
    category: "Moda",
    price: "R$ 350,00",
    image: "https://images.unsplash.com/photo-1551694306-6df88abcbfe8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  }
];

export default function Products() {
  const [activeFilter, setActiveFilter] = useState("Tudo");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = PRODUCTS.filter(product => {
    const matchesFilter = activeFilter === "Tudo" || product.category === activeFilter;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleWhatsAppClick = (productName: string) => {
    const defaultNumber = "5511999999999"; // TODO: Substituir pelo número real
    const text = encodeURIComponent(`Olá! Vi no site e tenho interesse na peça: ${productName}. Poderia me passar mais informações?`);
    window.open(`https://wa.me/${defaultNumber}?text=${text}`, "_blank");
  };

  return (
    <section id="vitrine" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-text mb-4">Catálogo Completo</h2>
          <p className="text-text-light text-lg">
            Explore nossa coleção exclusiva. Cada peça é confeccionada à mão, garantindo exclusividade e alta qualidade.
          </p>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeFilter === category 
                    ? "bg-primary text-white" 
                    : "bg-surface text-text hover:bg-surface/70"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <input 
              type="text" 
              placeholder="Buscar..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-surface border-transparent rounded-full py-2.5 pl-10 pr-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-light w-4 h-4" />
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group flex flex-col card-hover bg-white rounded-2xl overflow-hidden border border-surface/50">
              <div className="relative aspect-square overflow-hidden bg-surface">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125 origin-center"
                />
                {/* Overlay with CTA */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                  <button 
                    onClick={() => handleWhatsAppClick(product.name)}
                    className="bg-white text-text font-medium px-6 py-3 rounded-full flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-primary hover:text-white"
                  >
                    <MessageCircle w-5 h-5 />
                    Tenho Interesse
                  </button>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <span className="text-secondary text-xs font-bold uppercase tracking-wider mb-2">{product.category}</span>
                <h3 className="font-serif text-xl font-medium text-text mb-auto">{product.name}</h3>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-lg font-semibold text-text">{product.price}</span>
                  <button 
                    onClick={() => handleWhatsAppClick(product.name)}
                    className="text-primary hover:text-primary/70 transition-colors p-2"
                    aria-label="Encomendar no WhatsApp"
                  >
                    <MessageCircle w-5 h-5 />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20 text-text-light">
            <p>Nenhuma peça encontrada para sua busca.</p>
          </div>
        )}
      </div>
    </section>
  );
}
