import { Navbar } from "@/components/navbar";
import { Container } from "@/components/container";

export default function ModalidadesPage() {
  return (
    <>
      <Navbar />
      <main className="py-10">
        <Container>
          <h1 className="text-2xl font-bold">Modalidades</h1>
          <p className="mt-2 text-neutral-600">
            Em breve: lista oficial de modalidades da TAB 2026.
          </p>
        </Container>
      </main>
    </>
  );
}