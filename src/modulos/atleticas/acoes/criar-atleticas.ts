"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

type EstadoCriarAtletica = {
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

export async function criarAtleticaAction(
  _prevState: EstadoCriarAtletica,
  formData: FormData
): Promise<EstadoCriarAtletica> {
  const name = String(formData.get("name") || "").trim();
  const short_name = String(formData.get("short_name") || "").trim();
  const primary_color = String(formData.get("primary_color") || "").trim();
  const secondary_color = String(formData.get("secondary_color") || "").trim();
  const logo_url = String(formData.get("logo_url") || "").trim();

  if (!name) {
    return { erro: "O nome da atlética é obrigatório." };
  }

  const slug = gerarSlug(name);

  const supabase = await createClient();

  const { error } = await supabase.from("athletics").insert({
    name,
    slug,
    short_name: short_name || null,
    logo_url: logo_url || null,
    primary_color: primary_color || null,
    secondary_color: secondary_color || null,
    is_active: true,
  });

  if (error) {
    return { erro: `Erro ao criar atlética: ${error.message}` };
  }

  revalidatePath("/admin/atleticas");
  revalidatePath("/admin/atleticas/nova");

  return { sucesso: "Atlética criada com sucesso." };
}