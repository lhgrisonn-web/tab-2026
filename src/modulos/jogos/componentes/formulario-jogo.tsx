"use client";

import { useActionState } from "react";
import { criarJogoAction } from "@/modulos/jogos/acoes/criar-jogo";
import type { OpcaoEquipe, OpcaoLocal, OpcaoModalidade } from "../tipos/jogo.types";

type Props = {
  modalidades: OpcaoModalidade[];
  locais: OpcaoLocal[];
  equipes: OpcaoEquipe[];
};

const estadoInicial = {
  erro: "",
  sucesso: "",
};

export function FormularioJogo({ modalidades, locais, equipes }: Props) {
  const [state, formAction, pending] = useActionState(
    criarJogoAction,
    estadoInicial
  );

  return (
    <form action={formAction} className="max-w-3xl space-y-5 rounded-3xl border bg-white p-6">
      <div>
        <label className="mb-1 block text-sm font-medium">Modalidade</label>
        <select name="sport_id" className="w-full rounded-2xl border px-3 py-2" required>
          <option value="">Selecione</option>
          {modalidades.map((modalidade) => (
            <option key={modalidade.id} value={modalidade.id}>
              {modalidade.nome_exibicao}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Mandante</label>
        <select name="home_team_id" className="w-full rounded-2xl border px-3 py-2" required>
          <option value="">Selecione</option>
          {equipes.map((equipe) => (
            <option key={equipe.id} value={equipe.id}>
              {equipe.nome_exibicao}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Visitante</label>
        <select name="away_team_id" className="w-full rounded-2xl border px-3 py-2" required>
          <option value="">Selecione</option>
          {equipes.map((equipe) => (
            <option key={equipe.id} value={equipe.id}>
              {equipe.nome_exibicao}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Local</label>
        <select name="venue_id" className="w-full rounded-2xl border px-3 py-2">
          <option value="">Selecione</option>
          {locais.map((local) => (
            <option key={local.id} value={local.id}>
              {local.nome_exibicao}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium">Data</label>
          <input type="date" name="match_date" className="w-full rounded-2xl border px-3 py-2" required />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">Hora</label>
          <input type="time" name="start_time" className="w-full rounded-2xl border px-3 py-2" required />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Status</label>
        <select name="status" className="w-full rounded-2xl border px-3 py-2" required>
          <option value="">Selecione</option>
          <option value="scheduled">Agendado</option>
          <option value="live">Ao vivo</option>
          <option value="finished">Finalizado</option>
          <option value="cancelled">Cancelado</option>
        </select>
      </div>

      {equipes.length === 0 ? (
        <p className="text-sm text-amber-600">
          Nenhuma inscrição encontrada. Cadastre em /admin/equipes/nova.
        </p>
      ) : null}

      {state?.erro ? <p className="text-sm text-red-600">{state.erro}</p> : null}
      {state?.sucesso ? <p className="text-sm text-green-600">{state.sucesso}</p> : null}

      <button
        type="submit"
        disabled={pending}
        className="rounded-2xl bg-black px-5 py-3 text-sm font-medium text-white disabled:opacity-50"
      >
        {pending ? "Salvando..." : "Criar jogo"}
      </button>
    </form>
  );
}