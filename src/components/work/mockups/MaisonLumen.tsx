/**
 * Maquette — Maison Lumen : site vitrine d'un atelier d'architecture
 * d'intérieur. Concept fictif.
 */
export function MaisonLumenMockup() {
  return (
    <div className="flex h-[1080px] w-[1440px] flex-col overflow-hidden bg-[#EDEBE6] text-[#14120F]">
      <header className="flex h-24 shrink-0 items-center justify-between px-16">
        <span className="text-[22px] font-semibold tracking-tight">
          Maison Lumen<span className="text-[#2563EB]">.</span>
        </span>
        <nav className="flex items-center gap-12 text-[15px] text-[#4A453D]">
          <span className="text-[#14120F]">Projets</span>
          <span>Atelier</span>
          <span>Journal</span>
          <span>Contact</span>
        </nav>
        <span className="rounded-full border border-[#14120F]/20 px-4 py-2 text-[13px]">
          FR / EN
        </span>
      </header>

      <main className="grid flex-1 grid-cols-12 gap-12 px-16 pb-12">
        <div className="col-span-5 flex flex-col justify-between pt-10">
          <div>
            <p className="text-[13px] uppercase tracking-[0.2em] text-[#6B6558]">
              Architecture d’intérieur — Lyon
            </p>
            <h1 className="mt-10 text-[92px] font-medium leading-[0.92] tracking-[-0.04em]">
              Des espaces
              <br />
              qui{" "}
              <span className="font-serif italic text-[#2563EB]">respirent</span>.
            </h1>
            <p className="mt-10 max-w-md text-[17px] leading-relaxed text-[#5B564E]">
              Nous dessinons des intérieurs calmes et durables : lumière naturelle,
              matières honnêtes et plans qui suivent la façon dont on vit vraiment.
            </p>
            <div className="mt-10 flex items-center gap-6">
              <span className="rounded-full bg-[#14120F] px-7 py-4 text-[15px] text-white">
                Voir les projets
              </span>
              <span className="text-[15px] underline decoration-[#14120F]/30 underline-offset-8">
                Découvrir l’atelier
              </span>
            </div>
          </div>

          <div className="flex items-end gap-10 border-t border-[#14120F]/15 pt-7 text-[14px] text-[#5B564E]">
            <span>
              <span className="block text-[13px] uppercase tracking-[0.18em] text-[#6B6558]">
                Depuis
              </span>
              2014
            </span>
            <span>
              <span className="block text-[13px] uppercase tracking-[0.18em] text-[#6B6558]">
                Champs
              </span>
              Résidentiel · Retail · Hôtellerie
            </span>
          </div>
        </div>

        <div className="relative col-span-7 overflow-hidden bg-[#D9D4CA]">
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[#C7C1B4]" />
          <div className="absolute left-24 top-24 h-[420px] w-[560px] bg-[#EFEDE8] shadow-[0_40px_80px_-40px_rgba(20,18,15,0.5)]">
            <div className="absolute left-16 top-16 h-40 w-56 bg-[#B9C4CC]" />
            <div className="absolute bottom-16 right-16 h-56 w-40 bg-[#D9D4CA]" />
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#14120F]/45 to-transparent" />
          <div className="absolute bottom-10 left-10 right-10 flex items-end justify-between text-white">
            <p className="text-[26px] font-medium tracking-tight">Villa Aria — Annecy</p>
            <p className="text-[15px] opacity-80">2025 · Résidentiel</p>
          </div>
        </div>
      </main>

      <footer className="grid h-[188px] shrink-0 grid-cols-3 gap-6 px-16 pb-12">
        {[
          { name: "Appartement Sève", tag: "Paris", tone: "bg-[#CFC9BC]" },
          { name: "Maison Terre", tag: "Lyon", tone: "bg-[#B7BEC4]" },
          { name: "Boutique Onda", tag: "Genève", tone: "bg-[#DAD5CB]" },
        ].map((item) => (
          <div key={item.name} className="relative overflow-hidden">
            <div className={`absolute inset-0 ${item.tone}`} />
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#14120F]/50 to-transparent" />
            <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-white">
              <span className="text-[15px] font-medium">{item.name}</span>
              <span className="text-[13px] opacity-75">{item.tag}</span>
            </div>
          </div>
        ))}
      </footer>
    </div>
  );
}
