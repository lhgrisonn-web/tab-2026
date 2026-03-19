"use server";

import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";

type EstadoCriarJogo = {
  erro?: string;
  sucesso?: string;
};

export async function criarJogoAction(
  _prevState: EstadoCriarJogo,
  formData: FormData
): Promise<EstadoCriarJogo> {
  const sport_id = String(formData.get("sport_id") || "").trim();
  const venue_id = String(formData.get("venue_id") || "").trim();
  const home_team_id = String(formData.get("home_team_id") || "").trim();
  const away_team_id = String(formData.get("away_team_id") || "").trim();
  const match_date = String(formData.get("match_date") || "").trim();
  const start_time = String(formData.get("start_time") || "").trim();
  const status = String(formData.get("status") || "").trim();

  if (!sport_id || !home_team_id || !away_team_id || !match_date || !start_time || !status) {
    return { erro: "Preencha todos os campos obrigatórios." };
  }

  if (home_team_id === away_team_id) {
    return { erro: "Mandante e visitante não podem ser a mesma inscrição." };
  }

  const supabase = createAdminClient();

  const { error } = await supabase.from("matches").insert({
    sport_id,
    venue_id: venue_id || null,
    home_team_id,
    away_team_id,
    match_date,
    start_time,
    status,
    home_score: 0,
    away_score: 0,
  });

  if (error) {
    return { erro: `Erro ao criar jogo: ${error.message}` };
  }

  revalidatePath("/admin/jogos");
  revalidatePath("/admin/jogos/novo");

  return { sucesso: "Jogo criado com sucesso." };
}