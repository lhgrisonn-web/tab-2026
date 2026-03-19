import { Navbar } from "@/componentes/navbar";
import { Container } from "@/componentes/container";
import { FormularioAtletica } from "@/modulos/atleticas/componentes/formulario-atletica";

export default function NovaAtleticaPage() {
  return (
    <>
      <Navbar />
      <main className="py-10">
        <Container className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold">Nova atlética</h1>
            <p className="mt-2 text-neutral-600">
              Cadastre uma nova atlética participante da TAB.
            </p>
          </div>

          <FormularioAtletica />
        </Container>
      </main>
    </>
  );
}