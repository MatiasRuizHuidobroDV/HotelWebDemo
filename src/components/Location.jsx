function Location({ data }) {
  return (
    <section id="location" className="border-t border-[#dcc7b3] bg-[#f8efe5] py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#8a6a54]">Dónde estamos</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">
              {data.heading}
            </h2>
            <p className="mt-6 text-base leading-8 text-[#6f513d]">{data.description}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {data.stats.map((stat) => (
                <div key={stat.label} className="rounded-3xl bg-white p-6 shadow-lg shadow-[#3d2a1d]/5">
                  <p className="text-sm uppercase tracking-[0.24em] text-[#8a6a54]">{stat.label}</p>
                  <p className="mt-3 text-xl font-semibold text-brand-900">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[2rem] bg-gradient-to-br from-[#d8bfa9] via-[#b79475] to-[#8f6c4f] p-8 text-[#3d2a1d] shadow-2xl shadow-[#3d2a1d]/20">
            <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-8">
              <p className="text-sm uppercase tracking-[0.24em] text-[#6f513d]">Exploración exclusiva</p>
              <h3 className="mt-4 text-3xl font-semibold">{data.featureTitle}</h3>
              <p className="mt-4 leading-7 text-[#5f432d]">{data.featureDescription}</p>
              <div className="mt-8 grid gap-4 text-sm sm:grid-cols-2">
                {data.featureItems.map((item) => (
                  <div key={item.title} className="rounded-3xl bg-white/10 p-5">
                    <p className="font-semibold text-white">{item.title}</p>
                    <p className="mt-2 text-[#f5ede6]">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Location;
