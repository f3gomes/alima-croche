import { useState } from "react";
import { Search, MessageCircle } from "lucide-react";

const CATEGORIES = ["Tudo", "Moda", "Decoração", "Acessórios", "Amigurumi"];

const PRODUCTS = [
  {
    id: 1,
    name: "Angel",
    category: "Decoração",
    price: "R$ 149,90",
    image: "/public/assets/Angel_149_90.jpg",
  },
  {
    id: 2,
    name: "Annie com E",
    category: "Moda",
    price: "R$ 189,90",
    image: "/public/assets/Annie_com_E_189_90.jpg",
  },
  {
    id: 3,
    name: "Bailarina",
    category: "Amigurumi",
    price: "R$ 189,90",
    image: "/public/assets/Bailarina_189_90.jpg",
  },
  {
    id: 4,
    name: "Branca de Neve",
    category: "Decoração",
    price: "R$ 289,90",
    image: "/public/assets/Branca_de_Neve_289_90.jpg",
  },
  {
    id: 5,
    name: "Dupla Alice e Coelho Branco",
    category: "Acessórios",
    price: "R$ 249,90",
    image: "/public/assets/Dupla_Alice_e_Coelho_Branco_249_90.jpg",
  },
  {
    id: 6,
    name: "Nossa Senhora de Fátima",
    category: "Moda",
    price: "R$ 189,90",
    image: "/public/assets/Nossa_Senhora_de_Fátima_189_90.jpg",
  },
];

export default function Products() {
  const [activeFilter, setActiveFilter] = useState("Tudo");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesFilter =
      activeFilter === "Tudo" || product.category === activeFilter;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleWhatsAppClick = (productName: string) => {
    const defaultNumber = "5511999999999";
    const text = encodeURIComponent(
      `Olá! Vi no site e tenho interesse na peça: ${productName}. Poderia me passar mais informações?`,
    );
    window.open(`https://wa.me/${defaultNumber}?text=${text}`, "_blank");
  };

  return (
    <section id="vitrine" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-text mb-4">
            Catálogo Completo
          </h2>
          <p className="text-text-light text-lg">
            Explore minha coleção exclusiva. Cada peça é confeccionada à mão,
            garantindo exclusividade e alta qualidade.
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((category) => (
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group flex flex-col card-hover bg-white rounded-2xl overflow-hidden border border-surface/50"
            >
              <div className="relative aspect-square overflow-hidden bg-surface">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125 origin-center"
                />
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
              <div className="p-6 flex flex-col grow">
                <span className="text-secondary text-xs font-bold uppercase tracking-wider mb-2">
                  {product.category}
                </span>
                <h3 className="font-serif text-xl font-medium text-text mb-auto">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-lg font-semibold text-text">
                    {product.price}
                  </span>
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
