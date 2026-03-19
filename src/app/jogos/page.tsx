import { Navbar } from "@/componentes/navbar";
import { Container } from "@/componentes/container";

export default function JogosPage() {
  return (
    <>
      <Navbar />
      <main className="py-10">
        <Container>
          <h1 className="text-2xl font-bold">Jogos</h1>
          <p className="mt-2 text-neutral-600">
            Em breve: cronograma, placares e resultados ao vivo.
          </p>
        </Container>
      </main>
    </>
  );
}