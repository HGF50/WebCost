/**
 * Maquette — Table Rouge : site d'un restaurant de saison.
 * Concept fictif.
 */
export function TableRougeMockup() {
  const menu = [
    { dish: "Poireau brûlé, noisette, comté", price: "14 €" },
    { dish: "Truite de rivière, beurre fumé", price: "24 €" },
  ];

  return (
    <div className="flex h-[1080px] w-[1440px] flex-col overflow-hidden bg-[#14100C] text-[#F6F1E9]">
      <header className="flex h-24 shrink-0 items-center justify-between px-16">
        <span className="font-serif text-[26px] tracking-tight">
          Table<span className="text-[#E4573D]">.</span>Rouge
        </span>
        <nav className="flex items-center gap-12 text-[15px] text-[#C9C0B4]">
          <span className="text-[#F6F1E9]">La carte</span>
          <span>Le déjeuner</span>
          <span>La maison</span>
          <span>Nous trouver</span>
        </nav>
        <span className="rounded-full bg-[#E4573D] px-7 py-3.5 text-[15px] font-medium text-[#14100C]">
          Réserver
        </span>
      </header>

      <main className="grid flex-1 grid-cols-12 gap-14 px-16 pb-16">
        <div className="col-span-6 flex flex-col justify-center">
          <p className="text-[13px] uppercase tracking-[0.24em] text-[#8C8377]">
            Cuisine de saison · Ouvert du mercredi au dimanche
          </p>
          <h1 className="mt-8 text-[86px] font-medium leading-[0.95] tracking-[-0.03em]">
            Ce qui pousse
            <br />
            <span className="font-serif italic text-[#E4573D]">maintenant</span>.
          </h1>
          <p className="mt-8 max-w-lg text-[17px] leading-relaxed text-[#B5ACA0]">
            Une carte courte qui change chaque semaine, construite avec les maraîchers
            et les éleveurs de la vallée. Produits entiers, cuissons franches, zéro
            décorum.
          </p>

          <div className="mt-10 flex items-center gap-6">
            <span className="rounded-full bg-[#F6F1E9] px-8 py-4 text-[15px] font-medium text-[#14100C]">
              Réserver une table
            </span>
            <span className="text-[15px] text-[#C9C0B4] underline decoration-[#F6F1E9]/25 underline-offset-8">
              Voir la carte de la semaine
            </span>
          </div>

          <div className="mt-14 border-t border-[#F6F1E9]/15 pt-7">
            <p className="text-[13px] uppercase tracking-[0.2em] text-[#8C8377]">
              En ce moment
            </p>
            <ul className="mt-5 space-y-4">
              {menu.map((item) => (
                <li key={item.dish} className="flex items-baseline gap-5 text-[17px]">
                  <span className="flex-1 border-b border-dotted border-[#F6F1E9]/25" />
                  <span className="max-w-[340px] text-right text-[#E8E1D6]">{item.dish}</span>
                  <span className="w-16 text-right text-[#8C8377]">{item.price}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative col-span-6">
          <div className="absolute inset-0 overflow-hidden bg-[#1E1813]">
            <div className="absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2A221B]" />
            <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F6F1E9]/15" />
            <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3A2E24]" />
            <div className="absolute left-1/2 top-1/2 h-40 w-52 -translate-x-1/2 -translate-y-1/2 rotate-12 rounded-[40%] bg-[#E4573D]/80" />
            <div className="absolute left-[46%] top-[36%] h-16 w-24 -translate-x-1/2 rounded-full bg-[#F6F1E9]/70" />
            <div className="absolute bottom-[26%] right-[30%] h-12 w-12 rounded-full bg-[#8FA37E]/80" />
            <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#14100C] to-transparent" />
          </div>

          <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between">
            <div>
              <p className="text-[13px] uppercase tracking-[0.2em] text-[#8C8377]">
                Menu déjeuner
              </p>
              <p className="mt-2 font-serif text-[34px] leading-none">Trois temps, 32 €</p>
            </div>
            <span className="rounded-full border border-[#F6F1E9]/30 px-6 py-3 text-[15px]">
              Dès midi
            </span>
          </div>
        </div>
      </main>

      <footer className="grid h-[132px] shrink-0 grid-cols-3 items-center gap-8 border-t border-[#F6F1E9]/12 px-16 text-[15px] text-[#B5ACA0]">
        <p>12 rue des Tanneurs, 69005 Lyon</p>
        <p className="text-center">Mar – Dim · 12h – 14h · 19h – 22h30</p>
        <p className="text-right">bonjour@tablerouge.fr · Réservation en ligne</p>
      </footer>
    </div>
  );
}
