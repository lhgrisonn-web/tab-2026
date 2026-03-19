type Modalidade = {
  id: string;
  name: string;
  category: string | null;
  sport_type: string | null;
  is_active: boolean;
};

type Props = {
  modalidades: Modalidade[];
};

function traduzirCategoria(category: string | null) {
  if (category === "masculino") return "Masculino";
  if (category === "feminino") return "Feminino";
  if (category === "misto") return "Misto";
  return category ?? "—";
}

export function ListaModalidades({ modalidades }: Props) {
  if (!modalidades.length) {
    return (
      <div className="rounded-3xl border p-6">
        <p className="text-sm text-neutral-600">
          Nenhuma modalidade cadastrada.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-5 xl:grid-cols-2">
      {modalidades.map((m) => (
        <div key={m.id} className="rounded-3xl border bg-white p-6">
          <h3 className="text-xl font-bold">
            {m.name}{m.category ? ` ${traduzirCategoria(m.category)}` : ""}
          </h3>

          <div className="mt-3 space-y-2 text-sm text-neutral-600">
            <p>
              <strong>Categoria:</strong> {traduzirCategoria(m.category)}
            </p>

            <p>
              <strong>Tipo:</strong> {m.sport_type ?? "—"}
            </p>

            <p>
              <strong>Status:</strong> {m.is_active ? "Ativa" : "Inativa"}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}