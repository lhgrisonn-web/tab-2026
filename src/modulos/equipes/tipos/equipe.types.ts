export type Equipe = {
  id: string;
  athletic_id: string;
  sport_id: string | null;
  name: string;
  logo_url: string | null;
  created_at?: string;
};

export type EquipeComRelacoes = Equipe & {
  athletics?: {
    id: string;
    name: string;
    short_name: string | null;
  }[] | null;
  sports?: {
    id: string;
    name: string;
  }[] | null;
};

export type CriarEquipeInput = {
  name: string;
  athletic_id: string;
  sport_id?: string | null;
  logo_url?: string | null;
};