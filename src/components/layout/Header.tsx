import { useState, useEffect } from "react";
import { Menu, X, ShoppingBag } from "lucide-react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "glass-header shadow-sm py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <a href="#" className="font-serif text-2xl font-semibold text-primary tracking-wide">
          Alima Crochê
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#historia" className="text-text hover:text-primary transition-colors text-sm font-medium">Nossa História</a>
          <a href="#vitrine" className="text-text hover:text-primary transition-colors text-sm font-medium">Catálogo</a>
          <a href="#blog" className="text-text hover:text-primary transition-colors text-sm font-medium">Blog</a>
          <a 
            href="#vitrine" 
            className="flex items-center gap-2 bg-primary text-white px-5 py-2 rounded-full hover:bg-primary/90 transition-colors shadow-md"
          >
            <ShoppingBag size={18} />
            <span className="text-sm font-medium">Encomendar</span>
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-text p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-surface shadow-md transition-all duration-300 overflow-hidden ${menuOpen ? 'max-h-64 border-b border-surface/50' : 'max-h-0'}`}>
        <nav className="flex flex-col p-4 space-y-4">
          <a href="#historia" onClick={() => setMenuOpen(false)} className="text-text font-medium px-2 py-1">Nossa História</a>
          <a href="#vitrine" onClick={() => setMenuOpen(false)} className="text-text font-medium px-2 py-1">Catálogo</a>
          <a href="#blog" onClick={() => setMenuOpen(false)} className="text-text font-medium px-2 py-1">Blog</a>
        </nav>
      </div>
    </header>
  );
}
