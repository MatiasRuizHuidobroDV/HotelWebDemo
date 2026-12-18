import { useState } from 'react';

const formatDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' });
};

function Booking({ data, email, phone }) {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  const handleSubmit = (e) => {
    e.preventDefault();
    setResult(null);
    if (!checkIn || !checkOut) {
      setError('Seleccione las fechas de entrada y salida.');
      return;
    }
    if (checkIn < today) {
      setError('La fecha de entrada no puede ser anterior a hoy.');
      return;
    }
    if (checkOut <= checkIn) {
      setError('La fecha de salida debe ser posterior a la de entrada.');
      return;
    }
    setError('');
    const nights = Math.round((new Date(checkOut) - new Date(checkIn)) / 86400000);
    const inLabel = formatDate(checkIn);
    const outLabel = formatDate(checkOut);
    const text = `Hola, quisiera consultar disponibilidad del ${inLabel} al ${outLabel} (${nights} ${nights === 1 ? 'noche' : 'noches'}).`;
    const subject = 'Consulta de disponibilidad';
    setResult({
      nights,
      inLabel,
      outLabel,
      whatsapp: `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`,
      gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`,
    });
  };

  return (
    <section id="booking" className="border-t border-[#dcc7b3] bg-[#efe3d7] py-20 text-[#3d2a1d]">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#8a6a54]">Reserve su estadía</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{data.title}</h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#6f513d]">{data.description}</p>
          </div>
          <div className="rounded-[2rem] bg-[#f4e9dd] p-8 shadow-2xl shadow-[#3d2a1d]/30">
            <form className="space-y-4" onSubmit={handleSubmit} noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <label htmlFor="checkin" className="block text-sm font-semibold text-[#8a6a54]">Entrada</label>
                <label htmlFor="checkout" className="block text-sm font-semibold text-[#8a6a54]">Salida</label>
                <input
                  id="checkin"
                  type="date"
                  min={today}
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="rounded-3xl border border-[#b89f87] bg-[#f7efe5] px-4 py-3 text-sm text-[#3d2a1d] outline-none transition focus:border-[#9d7f66]"
                />
                <input
                  id="checkout"
                  type="date"
                  min={checkIn || today}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="rounded-3xl border border-[#b89f87] bg-[#f7efe5] px-4 py-3 text-sm text-[#3d2a1d] outline-none transition focus:border-[#9d7f66]"
                />
              </div>
              <button
                type="submit"
                className="mt-4 w-full rounded-3xl bg-brand-900 px-6 py-4 text-sm font-semibold text-brand-50 transition hover:bg-[#2f2318]"
              >
                {data.cta}
              </button>
              <div aria-live="polite">
                {error && <p className="text-sm font-medium text-red-700">{error}</p>}
                {result && (
                  <div className="rounded-3xl bg-white/60 p-4 text-sm text-[#3d2a1d]">
                    <p className="font-semibold">
                      {result.nights} {result.nights === 1 ? 'noche' : 'noches'}: {result.inLabel} al {result.outLabel}
                    </p>
                    <p className="mt-1 text-[#6f513d]">
                      Envíenos su consulta por el medio que prefiera y confirmaremos la disponibilidad a la brevedad.
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a
                        href={result.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-brand-900 px-4 py-2 font-semibold text-brand-50 hover:bg-[#2f2318]"
                      >
                        Consultar por WhatsApp
                      </a>
                      <a
                        href={result.gmail}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-brand-900 px-4 py-2 font-semibold text-brand-900 hover:bg-white/60"
                      >
                        Consultar por Email
                      </a>
                    </div>
                  </div>
                )}
              </div>
              <p className="text-sm text-[#8a6a54]">¿Prefiere un plan personalizado? Contacte a nuestro equipo de conserjería para itinerarios a medida.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Booking;
