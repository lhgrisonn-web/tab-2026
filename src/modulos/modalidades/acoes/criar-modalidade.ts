"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

type EstadoCriarModalidade = {
  erro?: string;
  sucesso?: string;
};

function gerarSlug(texto: string) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export async function criarModalidadeAction(
  _prevState: EstadoCriarModalidade,
  formData: FormData
): Promise<EstadoCriarModalidade> {
  const name = String(formData.get("name") || "").trim();
  const category = String(formData.get("category") || "").trim();
  const sport_type = String(formData.get("sport_type") || "").trim();
  const is_collective = String(formData.get("is_collective") || "false") === "true";
  const is_active = String(formData.get("is_active") || "true") === "true";

  if (!name) {
    return { erro: "O nome da modalidade é obrigatório." };
  }

  const slug = gerarSlug(category ? `${name}-${category}` : name);

  const supabase = await createClient();

  const { error } = await supabase.from("sports").insert({
    name,
    slug,
    category: category || null,
    sport_type: sport_type || null,
    is_collective,
    is_active,
  });

  if (error) {
    return { erro: `Erro ao criar modalidade: ${error.message}` };
  }

  revalidatePath("/admin/modalidades");
  revalidatePath("/admin/modalidades/nova");

  return { sucesso: "Modalidade criada com sucesso." };
}