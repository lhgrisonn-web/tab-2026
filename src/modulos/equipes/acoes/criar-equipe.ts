"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

type EstadoCriarEquipe = {
  erro?: string;
  sucesso?: string;
};

export async function criarEquipeAction(
  _prevState: EstadoCriarEquipe,
  formData: FormData
): Promise<EstadoCriarEquipe> {
  const athletic_id = String(formData.get("athletic_id") || "").trim();
  const sport_id = String(formData.get("sport_id") || "").trim();
  const logo_url = String(formData.get("logo_url") || "").trim();

  if (!athletic_id || !sport_id) {
    return { erro: "Atlética e modalidade são obrigatórias." };
  }

  const supabase = await createClient();

  const [{ data: atletica }, { data: modalidade }] = await Promise.all([
    supabase
      .from("athletics")
      .select("id, name")
      .eq("id", athletic_id)
      .single(),
    supabase
      .from("sports")
      .select("id, name, category")
      .eq("id", sport_id)
      .single(),
  ]);

  if (!atletica || !modalidade) {
    return { erro: "Não foi possível identificar a atlética ou a modalidade." };
  }

  const nomeTecnico = `${atletica.name} - ${modalidade.name}${
    modalidade.category ? ` ${modalidade.category}` : ""
  }`;

  const { error } = await supabase.from("teams").insert({
    name: nomeTecnico,
    athletic_id,
    sport_id,
    logo_url: logo_url || null,
  });

  if (error) {
    return { erro: `Erro ao criar inscrição da equipe: ${error.message}` };
  }

  revalidatePath("/admin/equipes");
  revalidatePath("/admin/equipes/nova");

  return { sucesso: "Inscrição da equipe criada com sucesso." };
}