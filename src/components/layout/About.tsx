export default function About() {
  return (
    <section id="historia" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="absolute -inset-4 bg-surface rounded-3xl -z-10 rotate-3"></div>
            <img 
              src="https://images.unsplash.com/photo-1594916892305-649df2ec09c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Mãos trabalhando no crochê" 
              className="rounded-2xl shadow-xl w-full object-cover aspect-[4/5]"
            />
            <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl hidden md:block">
              <p className="font-serif text-3xl text-primary font-bold">100%</p>
              <p className="text-text-light font-medium">Feito à Mão</p>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-serif text-text mb-6">A essência do <br/><span className="text-primary">microempreendedorismo</span></h2>
            <div className="space-y-6 text-text-light text-lg leading-relaxed font-light">
              <p>
                O Alima Crochê nasceu de um profundo respeito pela tradição manual, transformando a paixão e a atenção aos detalhes em peças únicas.
              </p>
              <p>
                Como um ateliê independente e sem endereço físico, minha vitrine é o mundo digital. É pelas redes sociais e por plataformas como esta que o meu trabalho encontra o caminho até você. Cada amigurumi, bolsa ou peça de decoração carrega horas de dedicação, e cada ponto é pensado com carinho.
              </p>
              <p>
                Nossa missão é provar que o artesanato também abraça a inovação, simplificando o processo de encomenda para que o afeto do trabalho manual chegue até a sua casa de forma rápida e segura.
              </p>
            </div>
            
            <div className="mt-10">
              <img src="https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Assinatura da Criadora" className="h-16 mix-blend-multiply opacity-70 filter grayscale" />
              <p className="font-serif mt-2 text-primary">Fundadora e Artesã</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
