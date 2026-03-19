import { Navbar } from "@/componentes/navbar";
import { Container } from "@/componentes/container";
import { FormularioJogo } from "@/modulos/jogos/componentes/formulario-jogo";
import { createAdminClient } from "@/lib/supabase/admin";
import type { OpcaoEquipe, OpcaoLocal, OpcaoModalidade } from "@/modulos/jogos/tipos/jogo.types";

type SportRow = {
  id: string;
  name: string;
  category: string | null;
};

type VenueRow = {
  id: string;
  name: string;
  location_text: string | null;
};

type TeamRow = {
  id: string;
  athletic_id: string;
  sport_id: string | null;
};

type AthleticRow = {
  id: string;
  name: string;
};

function traduzirCategoria(category: string | null) {
  if (category === "masculino") return "Masculino";
  if (category === "feminino") return "Feminino";
  if (category === "misto") return "Misto";
  return category ?? "";
}

function montarNomeModalidade(sport: SportRow) {
  return `${sport.name}${sport.category ? ` ${traduzirCategoria(sport.category)}` : ""}`;
}

function montarNomeLocal(local: VenueRow) {
  if (!local.location_text || local.location_text.trim() === "") return local.name;
  if (local.location_text.trim().toLowerCase() === local.name.trim().toLowerCase()) {
    return local.name;
  }
  return `${local.name} - ${local.location_text}`;
}

export default async function Page() {
  const supabase = createAdminClient();

  const [
    { data: sports, error: sportsError },
    { data: venues, error: venuesError },
    { data: teams, error: teamsError },
    { data: athletics, error: athleticsError },
  ] = await Promise.all([
    supabase.from("sports").select("id, name, category").order("name", { ascending: true }),
    supabase.from("venues").select("id, name, location_text").order("name", { ascending: true }),
    supabase.from("teams").select("id, athletic_id, sport_id").order("created_at", { ascending: true }),
    supabase.from("athletics").select("id, name").order("name", { ascending: true }),
  ]);

  if (sportsError) throw new Error(`Erro ao carregar modalidades: ${sportsError.message}`);
  if (venuesError) throw new Error(`Erro ao carregar locais: ${venuesError.message}`);
  if (teamsError) throw new Error(`Erro ao carregar equipes: ${teamsError.message}`);
  if (athleticsError) throw new Error(`Erro ao carregar atléticas: ${athleticsError.message}`);

  const sportsRows = (sports ?? []) as SportRow[];
  const venuesRows = (venues ?? []) as VenueRow[];
  const teamsRows = (teams ?? []) as TeamRow[];
  const athleticsRows = (athletics ?? []) as AthleticRow[];

  const mapaSports = new Map(sportsRows.map((item) => [item.id, item]));
  const mapaAthletics = new Map(athleticsRows.map((item) => [item.id, item]));

  const modalidades: OpcaoModalidade[] = sportsRows.map((sport) => ({
    id: sport.id,
    nome_exibicao: montarNomeModalidade(sport),
  }));

  const locais: OpcaoLocal[] = venuesRows.map((venue) => ({
    id: venue.id,
    nome_exibicao: montarNomeLocal(venue),
  }));

  const equipes: OpcaoEquipe[] = teamsRows
    .filter((team) => Boolean(team.athletic_id))
    .map((team) => {
      const atletica = mapaAthletics.get(team.athletic_id);
      const modalidade = team.sport_id ? mapaSports.get(team.sport_id) : undefined;

      return {
        id: team.id,
        athletic_id: team.athletic_id,
        sport_id: team.sport_id,
        nome_exibicao: `${atletica?.name ?? "Atlética não encontrada"} - ${
          modalidade ? montarNomeModalidade(modalidade) : "Sem modalidade"
        }`,
      };
    });

  return (
    <>
      <Navbar />
      <main className="bg-neutral-50 py-10">
        <Container className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold">Novo jogo</h1>
            <p className="text-neutral-600">Cadastre um novo confronto do evento.</p>
          </div>

          <FormularioJogo modalidades={modalidades} locais={locais} equipes={equipes} />
        </Container>
      </main>
    </>
  );
}