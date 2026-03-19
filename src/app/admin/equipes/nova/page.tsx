import { Navbar } from "@/componentes/navbar";
import { Container } from "@/componentes/container";
import { FormularioEquipe } from "@/modulos/equipes/componentes/formulario-equipe";
import { createClient } from "@/lib/supabase/server";

export default async function Page() {
  const supabase = await createClient();

  const [{ data: atleticas }, { data: modalidades }] = await Promise.all([
    supabase
      .from("athletics")
      .select("id, name, short_name")
      .order("name", { ascending: true }),

    supabase
      .from("sports")
      .select("id, name")
      .order("name", { ascending: true }),
  ]);

  return (
    <>
      <Navbar />
      <main className="py-10">
        <Container className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold">Nova equipe</h1>
            <p className="mt-2 text-neutral-600">
              Cadastre uma nova equipe vinculada a uma atlética.
            </p>
          </div>

          <FormularioEquipe
            atleticas={atleticas ?? []}
            modalidades={modalidades ?? []}
          />
        </Container>
      </main>
    </>
  );
}