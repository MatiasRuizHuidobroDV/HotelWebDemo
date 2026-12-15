function Rooms({ rooms }) {
  return (
    <section id="rooms" className="py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#8a6a54]">Habitaciones y suites</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">
            Suites modernas diseñadas para descanso, vista y privacidad.
          </h2>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {rooms.map((room) => (
            <article
              key={room.variant}
              className={`group overflow-hidden rounded-3xl shadow-2xl transition hover:-translate-y-1 hover:shadow-[#3d2a1d]/30 ${
                room.accent ? 'bg-brand-900 text-white' : 'bg-white text-brand-900'
              }`}
            >
              <div className="p-8">
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-xs uppercase tracking-[0.24em] ${
                    room.accent ? 'bg-white/10 text-slate-200' : 'bg-[#f7ede3] text-[#6f513d]'
                  }`}
                >
                  {room.variant}
                </span>
                <h3 className="mt-6 text-2xl font-semibold">{room.title}</h3>
                <p className={`mt-4 ${room.accent ? 'text-slate-300' : 'text-[#6f513d]'}`}>{room.description}</p>
              </div>
              <div className={`space-y-2 border-t p-6 ${room.accent ? 'border-white/10 bg-[#7f552e]' : 'border-[#dcc7b3] bg-[#f8efe5]'}`}>
                <p className={room.accent ? 'text-slate-300' : 'text-[#6f513d]'}>{room.details}</p>
                <p className={room.accent ? 'text-slate-300' : 'text-[#6f513d]'}>{room.accent ? 'Minibar gratuito, comodidad de lino y aromas curados.' : ''}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Rooms;
