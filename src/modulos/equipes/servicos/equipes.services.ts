import { createClient } from "@/lib/supabase/server";
import type { EquipeComRelacoes } from "../tipos/equipe.types";

export async function listarEquipes(): Promise<EquipeComRelacoes[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("teams")
    .select(`
      id,
      athletic_id,
      sport_id,
      name,
      logo_url,
      created_at,
      athletics:athletic_id (
        id,
        name,
        short_name
      ),
      sports:sport_id (
        id,
        name
      )
    `)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Erro ao listar equipes: ${error.message}`);
  }

  return (data ?? []) as EquipeComRelacoes[];
}