import { createClient } from "@/lib/supabase/server";
import type { Atletica } from "../tipos/atletica.types";

export async function listarAtleticas(): Promise<Atletica[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("athletics")
    .select("id, name, slug, short_name, is_active, created_at")
    .order("name", { ascending: true });

  if (error) {
    throw new Error(`Erro ao listar atléticas: ${error.message}`);
  }

  return (data ?? []) as Atletica[];
}