function Footer({ contact }) {
  return (
    <footer className="border-t border-[#dcc7b3] bg-[#fcf7f0] py-12">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-900">Hotel Brisa</p>
            <p className="mt-4 max-w-sm text-sm leading-6 text-[#6f513d]">{contact.summary}</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-sm font-semibold text-brand-900">Contacto</p>
              <p className="mt-3 text-sm text-[#6f513d]">{contact.email}</p>
              <p className="text-sm text-[#6f513d]">{contact.phone}</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-brand-900">Síguenos</p>
              <div className="mt-3 flex flex-wrap gap-3">
                {contact.social.map((network) => (
                  <a
                    key={network.name}
                    href={network.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-[#6f513d] hover:text-brand-900"
                  >
                    {network.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <p className="mt-10 border-t border-[#dcc7b3] pt-6 text-sm text-[#8a6a54]">© 2026 Hotel Brisa. Todos los derechos reservados.</p>
        <div className="mt-6 flex items-center gap-3 text-sm text-[#8a6a54]">
          <span>Desarrollado por</span>
          <img
            src={`${import.meta.env.BASE_URL}images/brand/paralelo-logo.svg`}
            alt="Paralelo"
            width={287}
            height={119}
            loading="lazy"
            className="h-8 w-auto"
          />
        </div>
      </div>
    </footer>
  );
}

export default Footer;
