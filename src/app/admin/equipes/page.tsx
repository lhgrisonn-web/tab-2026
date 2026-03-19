import Link from "next/link";
import { Navbar } from "@/componentes/navbar";
import { Container } from "@/componentes/container";
import { listarEquipes } from "@/modulos/equipes/servicos/equipes.services";
import { ListaEquipes } from "@/modulos/equipes/componentes/lista-equipes";

export default async function Page() {
  const equipes = await listarEquipes();

  return (
    <>
      <Navbar />
      <main className="bg-neutral-50 py-10">
        <Container className="space-y-6">
          <div className="flex justify-between">
            <div>
              <h1 className="text-3xl font-bold">Equipes inscritas</h1>
              <p className="text-neutral-600">
                Visualize as atléticas inscritas em cada modalidade.
              </p>
            </div>

            <Link
              href="/admin/equipes/nova"
              className="rounded-2xl bg-black px-5 py-3 text-white"
            >
              Nova inscrição
            </Link>
          </div>

          <ListaEquipes equipes={equipes} />
        </Container>
      </main>
    </>
  );
}