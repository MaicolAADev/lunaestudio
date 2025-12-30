const services = [
  {
    title: "Producción full-stack",
    description:
      "Habitaciones equipadas, cámaras 4K. Nos encargamos de la técnica para que te enfoques en conectar.",
    badge: "Ambientes premium",
  },
  {
    title: "Acompañamiento 360°",
    description:
      "Coaching en performance, storytelling y límites sanos. Roadmaps personalizados para tu estilo.",
    badge: "Coaching 1:1",
  },
  {
    title: "Crecimiento seguro",
    description:
      "Protección de identidad, pagos claros y reportes diarios. Transparencia total de resultados y metas.",
    badge: "Confianza",
  },
];

export function ServicesSection() {
  return (
    <section id="servicios" className="bg-gradient-to-b from-white via-white to-slate-50 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Servicios</p>
            <h2 className="section-title">Todo lo que necesitas para brillar en vivo.</h2>
            <p className="section-subtitle">
              Operamos como un estudio boutique: cada detalle está cuidado para que el talento se sienta seguro, acompañado y en control.
            </p>
          </div>
          <a href="#contacto" className="btn-secondary self-start">
            Agenda visita al estudio
          </a>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className="card">
              <span className="chip dark">{service.badge}</span>
              <h3 className="text-xl font-semibold text-slate-900">{service.title}</h3>
              <p className="text-sm text-slate-600">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
