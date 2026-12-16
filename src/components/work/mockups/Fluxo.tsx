/**
 * Maquette — Fluxo : site d'une application web de suivi d'activité.
 * Concept fictif.
 */
export function FluxoMockup() {
  const columns = [
    {
      title: "À faire",
      cards: [
        { label: "Refonte de la page d’accueil", tag: "Design", tone: "bg-[#E8EEFB]" },
        { label: "Connexion à l’API de facturation", tag: "Dev", tone: "bg-[#F0F1F4]" },
      ],
    },
    {
      title: "En cours",
      cards: [
        { label: "Parcours de commande", tag: "Produit", tone: "bg-[#DDE8FD]" },
        { label: "Tests mobiles", tag: "QA", tone: "bg-[#F0F1F4]" },
        { label: "Contenus de la page services", tag: "Éditorial", tone: "bg-[#F0F1F4]" },
      ],
    },
    {
      title: "Terminé",
      cards: [
        { label: "Charte graphique v2", tag: "Design", tone: "bg-[#E6F3EA]" },
        { label: "Mise en ligne du blog", tag: "Dev", tone: "bg-[#F0F1F4]" },
      ],
    },
  ];

  return (
    <div className="flex h-[1080px] w-[1440px] flex-col overflow-hidden bg-[#FAFBFD] text-[#0C1220]">
      <header className="flex h-20 shrink-0 items-center justify-between px-16">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#2563EB] text-[16px] font-semibold text-white">
            F
          </span>
          <span className="text-[19px] font-semibold tracking-tight">Fluxo</span>
        </div>
        <nav className="flex gap-10 text-[15px] text-[#5A6478]">
          <span className="text-[#0C1220]">Produit</span>
          <span>Équipes</span>
          <span>Tarifs</span>
          <span>Ressources</span>
        </nav>
        <div className="flex items-center gap-5 text-[15px]">
          <span className="text-[#5A6478]">Se connecter</span>
          <span className="rounded-full bg-[#2563EB] px-6 py-3 font-medium text-white">
            Ouvrir une démo
          </span>
        </div>
      </header>

      <section className="px-16 pt-10 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#0C1220]/12 bg-white px-4 py-2 text-[13px] text-[#5A6478]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
          Nouveau : vues partagées par équipe
        </span>
        <h1 className="mx-auto mt-6 max-w-[900px] text-[66px] font-medium leading-[1] tracking-[-0.04em]">
          Le travail de l’équipe,{" "}
          <span className="font-serif italic text-[#2563EB]">enfin lisible</span>.
        </h1>
        <p className="mx-auto mt-5 max-w-[640px] text-[16px] leading-relaxed text-[#5A6478]">
          Fluxo réunit vos projets, vos échéances et vos échanges au même endroit —
          sans transformation de vos méthodes ni formation interminable.
        </p>
        <div className="mt-7 flex items-center justify-center gap-4">
          <span className="rounded-full bg-[#0C1220] px-8 py-4 text-[16px] font-medium text-white">
            Créer un espace
          </span>
          <span className="rounded-full border border-[#0C1220]/15 bg-white px-8 py-4 text-[16px]">
            Voir la démo (3 min)
          </span>
        </div>
      </section>

      <section className="mt-8 flex-1 px-16">
        <div className="mx-auto h-full max-w-[1240px] overflow-hidden rounded-t-2xl border border-b-0 border-[#0C1220]/10 bg-white shadow-[0_40px_80px_-50px_rgba(12,18,32,0.5)]">
          <div className="flex h-14 items-center gap-4 border-b border-[#0C1220]/8 bg-[#F5F7FA] px-6">
            <span className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#D7DBE2]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#D7DBE2]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#D7DBE2]" />
            </span>
            <span className="rounded-md bg-white px-3 py-1.5 text-[13px] text-[#5A6478]">
              fluxo.app / équipes / atelier-nova
            </span>
            <span className="ml-auto flex items-center gap-2 text-[13px] text-[#5A6478]">
              <span className="h-6 w-6 rounded-full bg-[#DDE8FD]" />
              <span className="h-6 w-6 rounded-full bg-[#F3E7DD]" />
              <span className="h-6 w-6 rounded-full bg-[#E6F3EA]" />+2
            </span>
          </div>

          <div className="grid grid-cols-3 gap-6 p-5">
            {columns.map((column) => (
              <div key={column.title}>
                <div className="flex items-center justify-between px-1 pb-3 text-[14px]">
                  <span className="font-medium">{column.title}</span>
                  <span className="text-[#6B7280]">{column.cards.length}</span>
                </div>
                <div className="space-y-3">
                  {column.cards.map((card) => (
                    <div
                      key={card.label}
                      className={`rounded-xl border border-[#0C1220]/8 p-3.5 ${card.tone}`}
                    >
                      <p className="text-[15px] leading-snug">{card.label}</p>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="rounded-full bg-white/80 px-2.5 py-1 text-[12px] text-[#5A6478]">
                          {card.tag}
                        </span>
                        <span className="h-6 w-6 rounded-full bg-white/90" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="grid h-[104px] shrink-0 grid-cols-3 items-center gap-8 border-t border-[#0C1220]/10 px-16 text-[15px] text-[#5A6478]">
        <p className="font-medium text-[#0C1220]">Prêt pour vos équipes</p>
        <p className="text-center">Installation en quelques minutes</p>
        <p className="text-right">Aucune carte bancaire requise</p>
      </footer>
    </div>
  );
}
