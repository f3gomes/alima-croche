import { Mail, MapPin } from "lucide-react";
import { BsInstagram } from "react-icons/bs";
import { FaFacebook } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-text text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <h3 className="font-serif text-2xl font-semibold mb-6">
              Alima Crochê
            </h3>
            <p className="text-white/70 font-light leading-relaxed text-sm mb-6 max-w-xs">
              Tradição e inovação tecidas em cada peça. Um ateliê digital
              dedicado ao artesanato de alto padrão.
            </p>
            <div className="flex items-center gap-4">
              <a
                target="_blank"
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <FaFacebook />
              </a>
              <a
                target="_blank"
                href="https://www.instagram.com/alimacroche?igsh=MWdsdW5zczdyZjU0eQ=="
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <BsInstagram />
              </a>
              <a
                target="_blank"
                href="mailto:contato.alimacroche@gmail.com"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6">Links Rápidos</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li>
                <a
                  href="#historia"
                  className="hover:text-white transition-colors"
                >
                  Minha História
                </a>
              </li>
              <li>
                <a
                  href="#vitrine"
                  className="hover:text-white transition-colors"
                >
                  Catálogo
                </a>
              </li>
              <li>
                <a href="#blog" className="hover:text-white transition-colors">
                  Diário do Ateliê
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Perguntas Frequentes
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6">Categorias</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li>
                <button className="hover:text-white transition-colors">
                  Moda Sustentável
                </button>
              </li>
              <li>
                <button className="hover:text-white transition-colors">
                  Decoração Boho
                </button>
              </li>
              <li>
                <button className="hover:text-white transition-colors">
                  Acessórios
                </button>
              </li>
              <li>
                <button className="hover:text-white transition-colors">
                  Amigurumi
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6">Contato</h4>
            <ul className="space-y-4 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>
                  Ateliê 100% Digital.
                  <br />
                  Enviamos para todo o Brasil.
                </span>
              </li>
              <li>
                <a
                  target="_blank"
                  href="https://wa.me/5585997522300"
                  className="inline-flex py-3 px-6 bg-primary text-white font-medium rounded-full hover:bg-primary/90 transition-colors mt-2"
                >
                  Fale com a Artesã
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-white/50 text-xs text-center md:text-left">
          <p>
            © {new Date().getFullYear()} Alima Crochê. Todos os direitos
            reservados.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">
              Política de Privacidade
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Termos de Serviço
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
