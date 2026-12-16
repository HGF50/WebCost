/**
 * Maquette — Atelier Nova : fiche produit d'une boutique de céramiques.
 * Concept fictif.
 */
export function AtelierNovaMockup() {
  const related = [
    { name: "Bol Sablé", price: "42 €", tone: "bg-[#E7E2D9]" },
    { name: "Carafe Alba", price: "68 €", tone: "bg-[#DFE3E6]" },
    { name: "Tasse Onda", price: "28 €", tone: "bg-[#E9E4DE]" },
    { name: "Assiette Grès", price: "36 €", tone: "bg-[#E3E6E1]" },
  ];

  return (
    <div className="flex h-[1080px] w-[1440px] flex-col overflow-hidden bg-white text-[#12141A]">
      <header className="flex h-20 shrink-0 items-center justify-between border-b border-[#12141A]/10 px-16">
        <span className="text-[20px] font-semibold tracking-[-0.02em]">Atelier Nova</span>
        <nav className="flex gap-10 text-[15px] text-[#5A5F6B]">
          <span>Collection</span>
          <span>Ateliers</span>
          <span>Journal</span>
          <span>À propos</span>
        </nav>
        <div className="flex items-center gap-6 text-[15px]">
          <span className="text-[#5A5F6B]">Rechercher</span>
          <span className="rounded-full bg-[#12141A] px-5 py-2.5 text-white">Panier (2)</span>
        </div>
      </header>

      <div className="flex h-14 shrink-0 items-center gap-3 px-16 text-[13px] text-[#5A5F6B]">
        <span>Accueil</span>
        <span>/</span>
        <span>Vases</span>
        <span>/</span>
        <span className="text-[#12141A]">Vase Ondée</span>
      </div>

      <main className="grid flex-1 grid-cols-12 gap-14 px-16 pb-14">
        <div className="col-span-7 grid grid-cols-12 gap-4">
          <div className="relative col-span-9 h-[540px] overflow-hidden bg-[#F1EFEA]">
            <div className="absolute left-1/2 top-1/2 h-[330px] w-[210px] -translate-x-1/2 -translate-y-1/2 rounded-b-[110px] rounded-t-[40px] bg-[#2C2E36]" />
            <div className="absolute left-1/2 top-[132px] h-16 w-[96px] -translate-x-1/2 rounded-t-xl bg-[#2C2E36]" />
            <div className="absolute bottom-24 left-1/2 h-8 w-[300px] -translate-x-1/2 rounded-[50%] bg-black/10 blur-md" />
            <span className="absolute bottom-5 left-6 text-[13px] uppercase tracking-[0.18em] text-[#5A5F6B]">
              Grès émaillé · 24 cm
            </span>
          </div>
          <div className="col-span-3 flex flex-col gap-4">
            {["bg-[#E9E6E0]", "bg-[#E4E7EA]", "bg-[#EDE9E2]"].map((tone) => (
              <div key={tone} className={`relative h-[164px] flex-1 ${tone}`}>
                <div className="absolute left-1/2 top-1/2 h-20 w-14 -translate-x-1/2 -translate-y-1/2 rounded-b-lg bg-[#2C2E36]/80" />
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-5 pt-2">
          <p className="text-[13px] uppercase tracking-[0.2em] text-[#5A5F6B]">
            Édition limitée
          </p>
          <h1 className="mt-5 text-[54px] font-medium leading-[1.02] tracking-[-0.03em]">
            Vase Ondée
          </h1>
          <p className="mt-4 text-[24px]">89 €</p>
          <p className="mt-6 text-[16px] leading-relaxed text-[#5A5F6B]">
            Tourné à la main dans notre atelier, le vase Ondée reprend le mouvement de
            l’eau au repos. Chaque pièce est unique : de légères variations de teinte
            font partie du travail.
          </p>

          <div className="mt-8">
            <p className="text-[13px] uppercase tracking-[0.18em] text-[#5A5F6B]">
              Finition
            </p>
            <div className="mt-3 flex gap-3">
              <span className="rounded-full border border-[#12141A] px-5 py-2.5 text-[15px]">
                Argile naturelle
              </span>
              <span className="rounded-full border border-[#12141A]/20 px-5 py-2.5 text-[15px] text-[#5A5F6B]">
                Bleu profond
              </span>
              <span className="rounded-full border border-[#12141A]/20 px-5 py-2.5 text-[15px] text-[#5A5F6B]">
                Craie
              </span>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <span className="flex items-center gap-6 rounded-full border border-[#12141A]/20 px-6 py-3.5 text-[16px]">
              <span className="text-[#5A5F6B]">−</span>1<span className="text-[#5A5F6B]">+</span>
            </span>
            <span className="flex-1 rounded-full bg-[#2563EB] px-8 py-4 text-center text-[16px] font-medium text-white">
              Ajouter au panier
            </span>
          </div>

          <ul className="mt-8 space-y-3 border-t border-[#12141A]/10 pt-6 text-[15px] text-[#5A5F6B]">
            <li>Expédition sous 3 à 5 jours ouvrés</li>
            <li>Emballage recyclé, zéro plastique</li>
            <li>Retour possible sous 30 jours</li>
          </ul>
        </div>
      </main>

      <footer className="h-[218px] shrink-0 border-t border-[#12141A]/10 px-16 pt-9">
        <div className="flex items-baseline justify-between">
          <p className="text-[22px] font-medium tracking-tight">Vous aimerez aussi</p>
          <p className="text-[15px] text-[#5A5F6B]">Voir toute la collection →</p>
        </div>
        <div className="mt-6 grid grid-cols-4 gap-6">
          {related.map((item) => (
            <div key={item.name} className="flex items-center gap-4">
              <div className={`relative h-20 w-20 ${item.tone}`}>
                <div className="absolute left-1/2 top-1/2 h-9 w-6 -translate-x-1/2 -translate-y-1/2 rounded-b-md bg-[#2C2E36]/70" />
              </div>
              <div>
                <p className="text-[15px] font-medium">{item.name}</p>
                <p className="text-[14px] text-[#5A5F6B]">{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </footer>
    </div>
  );
}
