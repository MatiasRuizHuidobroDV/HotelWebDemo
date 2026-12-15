function Reviews({ testimonials }) {
  return (
    <section id="reviews" className="py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#8a6a54]">Reseñas de huéspedes</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">
            Confiable por servicio reflexivo y estancias inolvidables.
          </h2>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((review) => (
            <blockquote key={review.author} className="rounded-3xl border border-[#dcc7b3] bg-white p-8 shadow-lg shadow-[#3d2a1d]/5">
              <p className="text-xl font-semibold text-brand-900">“{review.quote}”</p>
              <footer className="mt-6 text-sm text-[#6f513d]">– {review.author}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Reviews;
