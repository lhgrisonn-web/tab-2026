export type Jogo = {
  id: string;
  sport_id: string;
  venue_id: string | null;
  home_team_id: string;
  away_team_id: string;
  match_date: string;
  start_time: string;
  status: string | null;
  home_score: number | null;
  away_score: number | null;
  created_at?: string;
};

export type JogoListaItem = {
  id: string;
  modalidade: string;
  mandante: string;
  visitante: string;
  local: string;
  data: string;
  hora: string;
  status: string;
  placar: string;
};

export type OpcaoModalidade = {
  id: string;
  nome_exibicao: string;
};

export type OpcaoLocal = {
  id: string;
  nome_exibicao: string;
};

export type OpcaoEquipe = {
  id: string;
  athletic_id: string;
  sport_id: string | null;
  nome_exibicao: string;
};