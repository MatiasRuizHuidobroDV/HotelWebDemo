function Hero({ data }) {
  return (
    <section id="top" className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="max-w-2xl">
            <p className="inline-flex items-center rounded-full bg-[#f7ede3] px-3 py-1 text-sm font-medium text-[#6f513d]">
              {data.tagline}
            </p>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-brand-900 sm:text-5xl lg:text-6xl">
              {data.headline}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#6f513d]">
              {data.description}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#/reservas"
                className="inline-flex items-center justify-center rounded-full bg-brand-900 px-6 py-3 text-sm font-semibold text-brand-50 shadow-lg transition hover:bg-[#2f2318]"
              >
                {data.ctaPrimary}
              </a>
              <a
                href="#/comodidades"
                className="inline-flex items-center justify-center rounded-full border border-[#d2b39d] bg-white px-6 py-3 text-sm font-semibold text-brand-900 transition hover:border-[#b29a84] hover:bg-[#f8f0e8]"
              >
                {data.ctaSecondary}
              </a>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              <div className="rounded-3xl bg-[#e7d7c5] px-5 py-6 text-brand-900 shadow-xl shadow-[#3d2a1d]/10">
                <p className="text-sm uppercase tracking-[0.24em] text-[#8a6a54]">{data.priceLabel}</p>
                <p className="mt-3 text-3xl font-semibold">{data.priceAmount}</p>
                <p className="mt-2 text-sm text-[#8a6a54]">{data.priceDisclaimer}</p>
              </div>
              <div className="rounded-3xl bg-white px-5 py-6 shadow-xl shadow-[#3d2a1d]/5">
                <p className="text-sm uppercase tracking-[0.24em] text-[#8a6a54]">{data.ratingLabel}</p>
                <p className="mt-3 text-3xl font-semibold">{data.ratingValue}</p>
                <p className="mt-2 text-sm text-[#8a6a54]">{data.ratingText}</p>
              </div>
            </div>
          </div>
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-[#d8bfa9] text-[#3d2a1d] shadow-2xl shadow-[#3d2a1d]/10 sm:min-h-[520px]">
            <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#c9a889]/95 via-[#d9bfa9]/20 to-transparent" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(240,209,182,0.15),_transparent_38%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(194,150,113,0.2),_transparent_30%)]" />
            <div className="relative p-10 sm:p-14 lg:p-16">
              <div className="flex h-full flex-col justify-between">
                <div className="flex items-center justify-between rounded-3xl border border-white/10 bg-white/5 p-4 shadow-lg shadow-[#3d2a1d]/10">
                  <div>
                    <p className="text-sm uppercase tracking-[0.2em] text-[#8a6a54]">Estadía exclusiva</p>
                    <p className="mt-2 text-lg font-semibold">Suite Andes</p>
                  </div>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-sm text-[#3d2a1d]">Nuevo</span>
                </div>
                <div className="mt-8 space-y-6">
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                    <p className="text-sm uppercase tracking-[0.24em] text-[#8a6a54]">Vistas</p>
                    <p className="mt-3 text-xl font-semibold">Terraza panorámica con vista a los Andes</p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                    <p className="text-sm uppercase tracking-[0.24em] text-[#8a6a54]">Gastronomía</p>
                    <p className="mt-3 text-xl font-semibold">Cocina local curada por nuestro chef</p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                    <p className="text-sm uppercase tracking-[0.24em] text-[#8a6a54]">Bienestar</p>
                    <p className="mt-3 text-xl font-semibold">Piscina, tratamientos de spa y excursiones guiadas</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
