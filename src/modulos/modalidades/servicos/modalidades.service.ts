import { createClient } from "@/lib/supabase/server";

export async function listarModalidades() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("sports")
    .select("*")
    .order("name", { ascending: true });

  if (error) {
    throw new Error(`Erro ao listar modalidades: ${error.message}`);
  }

  return data ?? [];
}