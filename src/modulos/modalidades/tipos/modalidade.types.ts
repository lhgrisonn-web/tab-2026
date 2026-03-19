export type Modalidade = {
  id: string;
  name: string;
  slug: string | null;
  category: string | null;
  is_collective: boolean;
  is_active: boolean;
  sport_type: string | null;
  created_at?: string;
};

export type CriarModalidadeInput = {
  name: string;
  category?: string | null;
  is_collective?: boolean;
  is_active?: boolean;
  sport_type?: string | null;
};