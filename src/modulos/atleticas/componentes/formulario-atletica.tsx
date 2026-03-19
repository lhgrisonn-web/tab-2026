"use client";

import { useActionState } from "react";
import { criarAtleticaAction } from "../acoes/criar-atleticas";

const estadoInicial = {
  erro: "",
  sucesso: "",
};

export function FormularioAtletica() {
  const [state, formAction, pending] = useActionState(
    criarAtleticaAction,
    estadoInicial
  );

  return (
    <form action={formAction} className="max-w-2xl space-y-4 rounded-2xl border p-6">
      <div>
        <label className="mb-1 block text-sm font-medium">Nome da atlética</label>
        <input
          type="text"
          name="name"
          className="w-full rounded-xl border px-3 py-2"
          placeholder="Ex.: Atlética Marreco"
          required
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Nome curto / sigla</label>
        <input
          type="text"
          name="short_name"
          className="w-full rounded-xl border px-3 py-2"
          placeholder="Ex.: MAR"
        />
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

      <div>
        <label className="mb-1 block text-sm font-medium">Cor principal</label>
        <input
          type="text"
          name="primary_color"
          className="w-full rounded-xl border px-3 py-2"
          placeholder="Ex.: #D32F2F"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Cor secundária</label>
        <input
          type="text"
          name="secondary_color"
          className="w-full rounded-xl border px-3 py-2"
          placeholder="Ex.: #111111"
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
        {pending ? "Salvando..." : "Criar atlética"}
      </button>
    </form>
  );
}