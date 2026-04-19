import Header from "../components/layout/Header";
import Hero from "../sections/Hero";
import About from "../components/layout/About";
import Products from "../sections/Products";
import Testimonials from "../sections/Testimonials";

import Footer from "../components/layout/Footer";
import Highlights from "../sections/Highlights";
import Blog from "../sections/Blog";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Highlights />
        <About />
        <Products />
        <Testimonials />
        <Blog />
      </main>
      <Footer />
    </div>
  );
}
