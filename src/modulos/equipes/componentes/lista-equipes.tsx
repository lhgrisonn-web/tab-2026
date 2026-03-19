type Props = {
  equipes: any[];
};

function traduzirCategoria(category: string | null) {
  if (category === "masculino") return "Masculino";
  if (category === "feminino") return "Feminino";
  if (category === "misto") return "Misto";
  return category ?? "";
}

export function ListaEquipes({ equipes }: Props) {
  if (!equipes.length) {
    return (
      <div className="rounded-3xl border p-6">
        <p className="text-sm text-neutral-600">
          Nenhuma inscrição de equipe cadastrada.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-5 xl:grid-cols-2">
      {equipes.map((equipe) => {
        const nomeAtletica = equipe.athletics?.name ?? "—";
        const modalidade = equipe.sports
          ? `${equipe.sports.name} ${traduzirCategoria(equipe.sports.category)}`
          : "—";

        return (
          <div key={equipe.id} className="rounded-3xl border bg-white p-6">
            <h3 className="text-xl font-bold">{nomeAtletica}</h3>

            <div className="mt-3 space-y-2 text-sm text-neutral-600">
              <p>
                <strong>Modalidade:</strong> {modalidade}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                {equipe.is_active ? "Ativa" : "Inativa"}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}