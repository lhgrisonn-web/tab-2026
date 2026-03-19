import Link from "next/link";
import { Navbar } from "@/componentes/navbar";
import { Container } from "@/componentes/container";
import { listarModalidades } from "@/modulos/modalidades/servicos/modalidades.service";
import { ListaModalidades } from "@/modulos/modalidades/componentes/lista-modalidades";

export default async function Page() {
  const modalidades = await listarModalidades();

  return (
    <>
      <Navbar />
      <main className="bg-neutral-50 py-10">
        <Container className="space-y-6">
          <div className="flex justify-between">
            <div>
              <h1 className="text-3xl font-bold">Modalidades</h1>
              <p className="text-neutral-600">
                Gerencie as modalidades do evento.
              </p>
            </div>

            <Link
              href="/admin/modalidades/nova"
              className="rounded-2xl bg-black px-5 py-3 text-white"
            >
              Nova modalidade
            </Link>
          </div>

          <ListaModalidades modalidades={modalidades} />
        </Container>
      </main>
    </>
  );
}