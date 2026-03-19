"use client";

import { useActionState } from "react";
import { criarEquipeAction } from "@/modulos/equipes/acoes/criar-equipe";

type AtleticaOption = {
  id: string;
  name: string;
  short_name: string | null;
};

type ModalidadeOption = {
  id: string;
  name: string;
  category: string | null;
};

type Props = {
  atleticas: AtleticaOption[];
  modalidades: ModalidadeOption[];
};

const estadoInicial = {
  erro: "",
  sucesso: "",
};

function traduzirCategoria(category: string | null) {
  if (category === "masculino") return "Masculino";
  if (category === "feminino") return "Feminino";
  if (category === "misto") return "Misto";
  return category ?? "";
}

export function FormularioEquipe({ atleticas, modalidades }: Props) {
  const [state, formAction, pending] = useActionState(
    criarEquipeAction,
    estadoInicial
  );

  return (
    <form action={formAction} className="max-w-2xl space-y-4 rounded-2xl border p-6">
      <div>
        <label className="mb-1 block text-sm font-medium">Atlética</label>
        <select
          name="athletic_id"
          className="w-full rounded-xl border px-3 py-2"
          required
        >
          <option value="">Selecione uma atlética</option>
          {atleticas.map((atletica) => (
            <option key={atletica.id} value={atletica.id}>
              {atletica.name}
              {atletica.short_name ? ` (${atletica.short_name})` : ""}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Modalidade</label>
        <select
          name="sport_id"
          className="w-full rounded-xl border px-3 py-2"
          required
        >
          <option value="">Selecione uma modalidade</option>
          {modalidades.map((modalidade) => (
            <option key={modalidade.id} value={modalidade.id}>
              {modalidade.name}
              {modalidade.category
                ? ` ${traduzirCategoria(modalidade.category)}`
                : ""}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">URL da logo</label>
        <input
          type="text"
          name="logo_url"
          className="w-full rounded-xl border px-3 py-2"
          placeholder="https://..."
        />
      </div>

      {state?.erro ? (
        <p className="text-sm text-red-600">{state.erro}</p>
      ) : null}

      {state?.sucesso ? (
        <p className="text-sm text-green-600">{state.sucesso}</p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="rounded-xl bg-black px-4 py-2 text-white disabled:opacity-50"
      >
        {pending ? "Salvando..." : "Criar inscrição"}
      </button>
    </form>
  );
}