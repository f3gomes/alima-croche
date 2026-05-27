export default function About() {
  return (
    <section id="historia" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="absolute -inset-4 bg-surface rounded-3xl -z-10 rotate-3"></div>
            <img
              src="/public/assets/Foto_da_Artesa.jpg"
              alt="Mãos trabalhando no crochê"
              className="rounded-2xl shadow-xl w-full object-cover h-280"
            />
            <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl hidden md:block">
              <p className="font-serif text-3xl text-primary font-bold">100%</p>
              <p className="text-text-light font-medium">Feito à Mão</p>
            </div>
          </div>

          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-serif text-text mb-6 text-justify">
              Quem sou?
              <br />
            </h2>
            <div className="space-y-6 text-text-light text-lg leading-relaxed font-light mb-8">
              <p className="text-justify">
                Sou Amanda Lima, a criadora e responsável pelo ALima crochê,
                artesã de Fortaleza, Ceará, mãe, e encontro no artesanato uma
                forma de transformar sentimentos em algo concreto. Cada criação
                é feita com carinho, paciência e intenção, para que chegue até
                você carregando mais do que beleza: um pedacinho de afeto.
              </p>
            </div>

            <h2 className="text-4xl md:text-5xl font-serif text-text mb-6 text-justify">
              Como iniciei minha trajetória dentro do universo do crochê?
              <br />
              <span className="text-primary text-justify text-[17px]">
                Por trás de cada peça está uma história — e a minha começa com o
                amor pelo fazer manual.
              </span>
            </h2>
            <div className="space-y-6 text-text-light text-lg leading-relaxed font-light mb-8">
              <p className="text-justify">
                O crochê entrou na minha vida ainda na infância; Aprendi a como
                realizar meus primeiros pontos e correntinhas com minha vó.
                Minhas primeiras criações foram bonequinhas com cabeças de
                porcelana, em garrafa pet, que eram vendidas pela minha mãe. E,
                em 2018, foi quando meu mundo se cruzou com a técnica dos
                Amigurumis, e desde o primeiro contato, foi amor à primeira
                vista! Comecei com o curso das Três Amigas, da artesã MariaRê
                (ateliemariare no Instagram), que foi o ponta pé para o início
                das minhas vendas pois aqui que começou meu amor pelas
                bonequinhas feitas em crochê. Ao decorrer do tempo, comecei a me
                aventurar em mais modos de criar, como roupas, bolsas, chinelos
                (que já havia criado e estilizado no passado), entre muitas
                diversas encomendas.
              </p>
            </div>

            <h2 className="text-4xl md:text-5xl font-serif text-text mb-6 text-justify">
              O que eu gosto de produzir?
              <br />
            </h2>
            <div className="space-y-6 text-text-light text-lg leading-relaxed font-light">
              <p className="text-justify">
                Sempre estou aberta a inovar e sempre entender quem encomenda
                comigo, seja qual for a idéia e necessidade, estarei topando!
                Porém, meu carinho em especial vai para as bonecas em geral, e
                hoje em dia estou focada em santinhas, como Nossa Senhora de
                Fátima e Nossa Senhora Aparecida.
              </p>
            </div>

            <div className="mt-10">
              <p className="font-serif mt-2 text-primary">
                <span className="text-black">Amanda Lima</span> - Fundadora e
                Artesã
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
