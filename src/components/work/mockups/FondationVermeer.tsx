/**
 * Maquette — Fondation Vermeer : site institutionnel d'une fondation
 * culturelle. Concept fictif.
 */
export function FondationVermeerMockup() {
  const agenda = [
    { date: "14 mars — 28 juin", title: "Matières lentes", tag: "Exposition" },
    { date: "5 avril", title: "Conversation avec Inès Delaunay", tag: "Rencontre" },
    { date: "19 avril — 30 août", title: "Archives du geste", tag: "Collection" },
  ];

  return (
    <div className="flex h-[1080px] w-[1440px] flex-col overflow-hidden bg-white text-[#101010]">
      <header className="flex h-20 shrink-0 items-center justify-between bg-[#101010] px-16 text-white">
        <span className="text-[20px] font-medium tracking-tight">
          Fondation<span className="text-[#60A5FA]"> Vermeer</span>
        </span>
        <nav className="flex items-center gap-11 text-[15px] text-white/70">
          <span className="text-white">Expositions</span>
          <span>Agenda</span>
          <span>Collection</span>
          <span>Presse</span>
          <span>La fondation</span>
        </nav>
        <span className="rounded-full border border-white/30 px-5 py-2.5 text-[14px]">
          Billetterie
        </span>
      </header>

      <main className="flex-1 px-16 pb-12 pt-10">
        <div className="grid grid-cols-12 gap-12">
          <div className="col-span-7">
            <p className="text-[13px] uppercase tracking-[0.22em] text-[#6E6E6E]">
              Exposition en cours
            </p>
            <h1 className="mt-5 text-[68px] font-medium leading-[0.95] tracking-[-0.035em]">
              Matières
              <br />
              <span className="font-serif italic">lentes</span>
            </h1>
            <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-[#4A4A4A]">
              Quinze artistes contemporains interrogent le temps long de la matière :
              terre, fibre, pigment et métal, présentés dans les trois nefs du
              bâtiment Vermeer.
            </p>
            <div className="mt-8 flex items-center gap-5">
              <span className="rounded-full bg-[#101010] px-7 py-3.5 text-[15px] text-white">
                Réserver un billet
              </span>
              <span className="text-[15px] underline decoration-[#101010]/25 underline-offset-8">
                Parcours de visite
              </span>
            </div>
          </div>

          <div className="col-span-5">
            <div className="relative h-[290px] overflow-hidden bg-[#EDEDEA]">
              <div className="absolute left-10 top-10 h-[250px] w-[160px] bg-[#C9C6BE]" />
              <div className="absolute bottom-8 right-10 h-[190px] w-[190px] rounded-full bg-[#2563EB]/85" />
              <div className="absolute bottom-12 left-32 h-[130px] w-[90px] bg-[#101010]" />
            </div>
            <p className="mt-4 text-[14px] text-[#6E6E6E]">
              Vue de l’installation, nef est — photographie : Archives Vermeer
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[#101010]/12 pt-6 text-[15px]">
              <div>
                <p className="text-[13px] uppercase tracking-[0.16em] text-[#6E6E6E]">Horaires</p>
                <p className="mt-2 leading-relaxed text-[#4A4A4A]">
                  Mar – Dim, 10h – 18h
                  <br />
                  Nocturne le jeudi jusqu’à 21h
                </p>
              </div>
              <div>
                <p className="text-[13px] uppercase tracking-[0.16em] text-[#6E6E6E]">Entrée</p>
                <p className="mt-2 leading-relaxed text-[#4A4A4A]">
                  Plein tarif 12 €
                  <br />
                  Gratuit pour les moins de 26 ans
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#101010]/15 pt-7">
          <div className="flex items-baseline justify-between">
            <p className="text-[24px] font-medium tracking-tight">Agenda</p>
            <p className="text-[15px] text-[#4A4A4A]">Tout le programme →</p>
          </div>
          <ul className="mt-5">
            {agenda.map((item) => (
              <li
                key={item.title}
                className="grid grid-cols-12 items-center gap-6 border-b border-[#101010]/10 py-4"
              >
                <span className="col-span-3 text-[15px] text-[#6E6E6E]">{item.date}</span>
                <span className="col-span-7 text-[20px] font-medium tracking-tight">
                  {item.title}
                </span>
                <span className="col-span-2 text-right">
                  <span className="rounded-full bg-[#F1F1EF] px-3.5 py-1.5 text-[13px] text-[#4A4A4A]">
                    {item.tag}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </main>

      <footer className="grid h-[104px] shrink-0 grid-cols-4 items-center gap-6 border-t border-[#101010]/12 px-16 text-[14px] text-[#4A4A4A]">
        <p className="font-medium text-[#101010]">Fondation Vermeer</p>
        <p>8 quai des Arts, 2000 Neuchâtel</p>
        <p>Presse &amp; mécénat</p>
        <p className="text-right">Newsletter · Instagram · LinkedIn</p>
      </footer>
    </div>
  );
}
