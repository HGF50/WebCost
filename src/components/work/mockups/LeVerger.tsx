/**
 * Maquette — Le Verger : accueil d'une épicerie biologique en ligne.
 * Concept fictif.
 */
export function LeVergerMockup() {
  const categories = ["Fruits & légumes", "Crèmerie", "Boulangerie", "Épicerie"];
  const products = [
    { name: "Panier de saison", tag: "Producteurs locaux", price: "24,90 €", tone: "bg-[#DDE7D6]" },
    { name: "Tomates anciennes", tag: "Lot de 1 kg", price: "6,40 €", tone: "bg-[#F0DFD6]" },
    { name: "Pain au levain", tag: "Boulangerie", price: "4,90 €", tone: "bg-[#EFE4D2]" },
    { name: "Œufs plein air", tag: "× 6", price: "4,20 €", tone: "bg-[#E7E9DC]" },
  ];

  return (
    <div className="flex h-[1080px] w-[1440px] flex-col overflow-hidden bg-[#F6F7F3] text-[#14201A]">
      <div className="flex h-10 shrink-0 items-center justify-center bg-[#2F6B3F] text-[13px] text-white/90">
        Livraison offerte dès 45 € en ville — retrait en boutique en 2 h
      </div>

      <header className="flex h-20 shrink-0 items-center justify-between border-b border-[#14201A]/10 px-16">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#2F6B3F] text-[17px] font-semibold text-white">
            V
          </span>
          <span className="text-[20px] font-semibold tracking-tight">Le Verger</span>
        </div>
        <nav className="flex gap-10 text-[15px] text-[#4C5A51]">
          <span className="text-[#14201A]">Boutique</span>
          <span>Nos producteurs</span>
          <span>Cageots</span>
          <span>Recettes</span>
        </nav>
        <div className="flex items-center gap-5 text-[15px]">
          <span className="text-[#4C5A51]">Rechercher</span>
          <span className="rounded-full bg-[#14201A] px-6 py-3 text-white">Panier · 3</span>
        </div>
      </header>

      <main className="flex-1 px-16 pb-12 pt-10">
        <div className="grid grid-cols-12 gap-12">
          <div className="col-span-6 flex flex-col justify-center">
            <p className="text-[13px] uppercase tracking-[0.22em] text-[#5C6B5D]">
              Épicerie biologique · Nantes
            </p>
            <h1 className="mt-6 text-[70px] font-medium leading-[0.96] tracking-[-0.04em]">
              Le meilleur de la{" "}
              <span className="font-serif italic text-[#2F6B3F]">saison</span>,
              <br />
              sans détour.
            </h1>
            <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-[#4C5A51]">
              Fruits, légumes, crèmerie et pains de nos producteurs, livrés en cageot
              réutilisable ou à retirer en boutique. Le catalogue change chaque semaine
              avec les récoltes.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <span className="rounded-full bg-[#2F6B3F] px-8 py-4 text-[16px] font-medium text-white">
                Faire mes courses
              </span>
              <span className="rounded-full border border-[#14201A]/20 px-8 py-4 text-[16px]">
                Voir les producteurs
              </span>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {categories.map((cat, i) => (
                <span
                  key={cat}
                  className={`rounded-full px-5 py-2.5 text-[14px] ${
                    i === 0
                      ? "bg-[#14201A] text-white"
                      : "border border-[#14201A]/15 bg-white text-[#4C5A51]"
                  }`}
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>

          <div className="relative col-span-6 overflow-hidden bg-[#E4EBDD]">
            <div className="absolute left-16 top-16 h-[300px] w-[420px] rounded-[24px] bg-[#CFDCC4]" />
            <div className="absolute bottom-24 left-24 h-40 w-56 rounded-[18px] bg-[#F2E7D8]" />
            <div className="absolute right-20 top-28 h-48 w-48 rounded-full bg-[#E9C9B4]" />
            <div className="absolute bottom-16 right-24 h-36 w-36 rotate-6 rounded-[28px] bg-[#2F6B3F]/85" />
            <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/85" />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#14201A]/55 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between text-white">
              <div>
                <p className="text-[13px] uppercase tracking-[0.2em] opacity-75">
                  Récolte de la semaine
                </p>
                <p className="mt-2 text-[26px] font-medium">Maraîchers de la Loire</p>
              </div>
              <span className="rounded-full border border-white/40 px-5 py-2.5 text-[14px]">
                12 fermes
              </span>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#14201A]/12 pt-7">
          <div className="flex items-baseline justify-between">
            <p className="text-[24px] font-medium tracking-tight">Arrivages frais</p>
            <p className="text-[15px] text-[#4C5A51]">Tout le catalogue →</p>
          </div>
          <div className="mt-5 grid grid-cols-4 gap-6">
            {products.map((item) => (
              <div key={item.name} className="rounded-2xl bg-white p-4">
                <div className={`relative h-28 ${item.tone}`}>
                  <div className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/70" />
                  <span className="absolute right-3 top-3 rounded-full bg-white px-2.5 py-1 text-[12px] text-[#2F6B3F]">
                    Bio
                  </span>
                </div>
                <p className="mt-3 text-[16px] font-medium">{item.name}</p>
                <p className="text-[14px] text-[#5C6B5D]">{item.tag}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[16px] font-medium">{item.price}</span>
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-[#2F6B3F] text-white">
                    +
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className="flex h-[84px] shrink-0 items-center justify-between border-t border-[#14201A]/12 px-16 text-[14px] text-[#4C5A51]">
        <p className="font-medium text-[#14201A]">Le Verger — épicerie biologique</p>
        <p>Ouvert du mardi au samedi, 9h – 19h30</p>
        <p className="text-right">bonjour@leverger.fr · Retrait en boutique</p>
      </footer>
    </div>
  );
}
