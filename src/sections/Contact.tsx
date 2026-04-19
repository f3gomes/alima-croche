import Container from "../components/ui/Container";
import Button from "../components/ui/Button";

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-pink-50">
      <Container>
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Fale conosco</h2>
          <p className="mb-6 text-gray-600">
            Entre em contato para encomendas personalizadas
          </p>

          <Button>WhatsApp</Button>
        </div>
      </Container>
    </section>
  );
}
