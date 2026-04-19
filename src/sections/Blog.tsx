import { ArrowRight } from 'lucide-react';

const POSTS = [
  {
    id: 1,
    title: "Como Cuidar das suas Peças de Crochê",
    excerpt: "Dicas essenciais de lavagem e armazenamento para fazer sua confecção manual durar décadas.",
    date: "12 Março, 2026",
    category: "Cuidados",
    image: "https://images.unsplash.com/photo-1605273760368-23eb2e5d7f1c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    title: "Tendências de Decoração Artesanal",
    excerpt: "Descubra como o Handmade está dominando os projetos de interiores modernos em 2026.",
    date: "05 Abril, 2026",
    category: "Decoração",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    title: "O Dia a Dia no Ateliê",
    excerpt: "Um olhar por trás dos bastidores sobre a paciência e a criatividade no processo de produção de uma nova coleção.",
    date: "18 Abril, 2026",
    category: "Bastidores",
    image: "https://images.unsplash.com/photo-1629851614059-46747d10dafa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  }
];

export default function Blog() {
  return (
    <section id="blog" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-secondary text-sm font-bold uppercase tracking-wider mb-2 block">Nosso Journal</span>
            <h2 className="text-4xl md:text-5xl font-serif text-text">Por Trás dos Pontos</h2>
          </div>
          <button className="text-primary font-medium hover:underline flex items-center gap-2 group whitespace-nowrap">
            Acessar o Blog <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {POSTS.map((post) => (
            <article key={post.id} className="group cursor-pointer flex flex-col">
              <div className="overflow-hidden rounded-2xl mb-6 relative aspect-[3/2]">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-text uppercase tracking-wider">
                  {post.category}
                </span>
              </div>
              <div className="flex flex-col flex-grow">
                <span className="text-text-light text-sm mb-3 font-medium">{post.date}</span>
                <h3 className="font-serif text-2xl text-text mb-3 group-hover:text-primary transition-colors">{post.title}</h3>
                <p className="text-text-light font-light leading-relaxed mb-4 flex-grow">{post.excerpt}</p>
                <span className="text-primary font-medium flex items-center gap-2 mt-auto">
                  Ler artigo completo <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
