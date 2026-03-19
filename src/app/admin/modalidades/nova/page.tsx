import { Navbar } from "@/componentes/navbar";
import { Container } from "@/componentes/container";
import { FormularioModalidade } from "@/modulos/modalidades/componentes/formulario-modalidade";

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="bg-neutral-50 py-10">
        <Container className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold">Nova modalidade</h1>
            <p className="text-neutral-600">
              Cadastre uma nova modalidade do evento.
            </p>
          </div>

          <FormularioModalidade />
        </Container>
      </main>
    </>
  );
}