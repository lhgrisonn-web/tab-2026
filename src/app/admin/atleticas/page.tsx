import Link from "next/link";
import { Navbar } from "@/componentes/navbar";
import { Container } from "@/componentes/container";
import { listarAtleticas } from "@/modulos/atleticas/servicos/atleticas.service";
import { ListaAtleticas } from "@/modulos/atleticas/componentes/lista-atleticas";

export default async function AdminAtleticasPage() {
  const atleticas = await listarAtleticas();

  return (
    <>
      <Navbar />
      <main className="bg-neutral-50 py-10">
        <Container className="space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tight text-black">
                Atléticas
              </h1>
              <p className="text-neutral-600">
                Gerencie as atléticas cadastradas na plataforma.
              </p>
            </div>

            <Link
              href="/admin/atleticas/nova"
              className="rounded-2xl bg-black px-5 py-3 text-sm font-medium text-white transition hover:opacity-90"
            >
              Nova atlética
            </Link>
          </div>

          <ListaAtleticas atleticas={atleticas} />
        </Container>
      </main>
    </>
  );
}