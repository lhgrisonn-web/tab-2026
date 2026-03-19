"use client";

import { useActionState } from "react";
import { criarModalidadeAction } from "@/modulos/modalidades/acoes/criar-modalidade";

const estadoInicial = {
  erro: "",
  sucesso: "",
};

export function FormularioModalidade() {
  const [state, formAction, pending] = useActionState(
    criarModalidadeAction,
    estadoInicial
  );

  return (
    <form action={formAction} className="max-w-2xl space-y-5 rounded-3xl border bg-white p-6">
      <div>
        <label className="mb-1 block text-sm font-medium">Nome da modalidade</label>
        <input
          type="text"
          name="name"
          className="w-full rounded-2xl border px-3 py-2"
          placeholder="Ex.: Futsal"
          required
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Categoria</label>
        <select name="category" className="w-full rounded-2xl border px-3 py-2">
          <option value="">Selecione</option>
          <option value="masculino">Masculino</option>
          <option value="feminino">Feminino</option>
          <option value="misto">Misto</option>
        </select>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Tipo da modalidade</label>
        <select name="sport_type" className="w-full rounded-2xl border px-3 py-2">
          <option value="">Selecione</option>
          <option value="Coletiva">Coletiva</option>
          <option value="Individual">Individual</option>
          <option value="Atletismo">Atletismo</option>
        </select>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">É coletiva?</label>
        <select name="is_collective" className="w-full rounded-2xl border px-3 py-2">
          <option value="true">Sim</option>
          <option value="false">Não</option>
        </select>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Status</label>
        <select name="is_active" className="w-full rounded-2xl border px-3 py-2">
          <option value="true">Ativa</option>
          <option value="false">Inativa</option>
        </select>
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
        className="rounded-2xl bg-black px-5 py-3 text-sm font-medium text-white disabled:opacity-50"
      >
        {pending ? "Salvando..." : "Criar modalidade"}
      </button>
    </form>
  );
}