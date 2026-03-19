import { createAdminClient } from "@/lib/supabase/admin";
import type { Jogo, JogoListaItem } from "../tipos/jogo.types";

type SportRow = {
  id: string;
  name: string;
  category: string | null;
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

type VenueRow = {
  id: string;
  name: string;
  location_text: string | null;
};

function traduzirCategoria(category: string | null) {
  if (category === "masculino") return "Masculino";
  if (category === "feminino") return "Feminino";
  if (category === "misto") return "Misto";
  return category ?? "";
}

function traduzirStatus(status: string | null) {
  if (status === "scheduled") return "Agendado";
  if (status === "live") return "Ao vivo";
  if (status === "finished") return "Finalizado";
  if (status === "cancelled") return "Cancelado";
  return status ?? "—";
}

function montarNomeModalidade(sport: SportRow | undefined) {
  if (!sport) return "Modalidade não encontrada";
  return `${sport.name}${sport.category ? ` ${traduzirCategoria(sport.category)}` : ""}`;
}

function montarNomeLocal(venue: VenueRow | undefined) {
  if (!venue) return "Local não informado";
  if (!venue.location_text || venue.location_text.trim() === "") return venue.name;
  if (venue.location_text.trim().toLowerCase() === venue.name.trim().toLowerCase()) {
    return venue.name;
  }
  return `${venue.name} - ${venue.location_text}`;
}

export async function listarJogos(): Promise<JogoListaItem[]> {
  const supabase = createAdminClient();

  const [
    { data: matches, error: matchesError },
    { data: sports, error: sportsError },
    { data: teams, error: teamsError },
    { data: athletics, error: athleticsError },
    { data: venues, error: venuesError },
  ] = await Promise.all([
    supabase
      .from("matches")
      .select("*")
      .order("match_date", { ascending: true })
      .order("start_time", { ascending: true }),
    supabase.from("sports").select("id, name, category"),
    supabase.from("teams").select("id, athletic_id, sport_id"),
    supabase.from("athletics").select("id, name"),
    supabase.from("venues").select("id, name, location_text"),
  ]);

  if (matchesError) throw new Error(`Erro ao listar jogos: ${matchesError.message}`);
  if (sportsError) throw new Error(`Erro ao listar modalidades: ${sportsError.message}`);
  if (teamsError) throw new Error(`Erro ao listar equipes: ${teamsError.message}`);
  if (athleticsError) throw new Error(`Erro ao listar atléticas: ${athleticsError.message}`);
  if (venuesError) throw new Error(`Erro ao listar locais: ${venuesError.message}`);

  const mapaSports = new Map(((sports ?? []) as SportRow[]).map((item) => [item.id, item]));
  const mapaTeams = new Map(((teams ?? []) as TeamRow[]).map((item) => [item.id, item]));
  const mapaAthletics = new Map(((athletics ?? []) as AthleticRow[]).map((item) => [item.id, item]));
  const mapaVenues = new Map(((venues ?? []) as VenueRow[]).map((item) => [item.id, item]));

  return ((matches ?? []) as Jogo[]).map((jogo) => {
    const sport = mapaSports.get(jogo.sport_id);
    const venue = jogo.venue_id ? mapaVenues.get(jogo.venue_id) : undefined;

    const homeTeam = mapaTeams.get(jogo.home_team_id);
    const awayTeam = mapaTeams.get(jogo.away_team_id);

    const mandante = homeTeam ? mapaAthletics.get(homeTeam.athletic_id)?.name ?? "Atlética não encontrada" : "—";
    const visitante = awayTeam ? mapaAthletics.get(awayTeam.athletic_id)?.name ?? "Atlética não encontrada" : "—";

    return {
      id: jogo.id,
      modalidade: montarNomeModalidade(sport),
      mandante,
      visitante,
      local: montarNomeLocal(venue),
      data: jogo.match_date ?? "—",
      hora: jogo.start_time ?? "—",
      status: traduzirStatus(jogo.status),
      placar: `${jogo.home_score ?? 0} x ${jogo.away_score ?? 0}`,
    };
  });
}