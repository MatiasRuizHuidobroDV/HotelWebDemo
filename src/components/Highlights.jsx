const iconPaths = {
  check: 'M5 12l5 5L20 7',
  wellness: 'M12 22c4.418 0 8-3.582 8-8 0-1.627-.509-3.134-1.377-4.39 M12 2c-4.418 0-8 3.582-8 8 0 1.627.509 3.134 1.377 4.39 M12 22V2',
  dining: 'M4.5 9.5L12 5l7.5 4.5v8.5a1 1 0 0 1-1 1H5.5a1 1 0 0 1-1-1V9.5z',
};

function Highlights({ items }) {
  return (
    <section id="amenities" className="border-t border-[#dcc7b3] bg-[#f8efe5] py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#8a6a54]">Destacados del hotel</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">
            Comodidades elegantes diseñadas para comodidad y descubrimiento.
          </h2>
          <p className="mt-4 text-base leading-7 text-[#6f513d]">
            Disfrute de experiencias cuidadosamente seleccionadas, desde catas de vino íntimas hasta momentos restauradores junto a la piscina, todas diseñadas para un retiro memorable en Mendoza.
          </p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {items.map((item) => (
            <article key={item.title} className="rounded-3xl bg-white p-8 shadow-lg shadow-[#3d2a1d]/5">
              <div className="inline-flex items-center justify-center rounded-2xl bg-brand-900 p-3 text-white shadow-sm">
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d={iconPaths[item.icon]} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="mt-6 text-xl font-semibold text-brand-900">{item.title}</h3>
              <p className="mt-3 text-[#6f513d]">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Highlights;
