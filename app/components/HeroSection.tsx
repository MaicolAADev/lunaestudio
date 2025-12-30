import Image from "next/image";

const stats = [
  { label: "Modelos acompañadas", value: "120+" },
  { label: "Experiencia promedio", value: "4.9/5" },
  { label: "Horas de formación", value: "3000+" },
];

export function HeroSection() {
  return (
    <section id="inicio" className="relative overflow-hidden pb-24 pt-16">
      <div className="orb orb-left" aria-hidden />
      <div className="orb orb-right" aria-hidden />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="space-y-7">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 shadow-inner shadow-black/5 ring-1 ring-slate-200">
            Robledo · Estudio boutique
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="tag-glow">Trabaja con nosotros</div>
            <span className="pill">Talent first · Cuidado real</span>
          </div>

          <h1 className="text-balance text-4xl font-semibold leading-[1.05] text-slate-950 sm:text-5xl lg:text-6xl">
            Luna Studio: el espacio seguro donde el talento cam brilla sin límites.
          </h1>

          <p className="max-w-2xl text-lg text-slate-600 sm:text-xl">
            Somos un estudio de modelos cam en Robledo con enfoque humano. Te damos acompañamiento integral, horarios flexibles y producción impecable para que tu brillo sea la prioridad.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a className="btn-primary" href="#contacto">
              Agenda una llamada
            </a>
            <a className="btn-secondary" href="#servicios">
              Ver servicios
            </a>
            <div className="floating-card">
              <p className="text-sm text-slate-400">Ubicados en</p>
              <p className="text-base font-semibold text-slate-50">Robledo · Medellín</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/50 bg-white/80 px-4 py-4 shadow-lg shadow-black/5 backdrop-blur-lg"
              >
                <p className="text-2xl font-semibold text-slate-950">{stat.value}</p>
                <p className="text-sm text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="glass-card">
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 overflow-hidden rounded-xl border border-white/20 bg-white/70 shadow-inner shadow-white/10">
                <Image src="/logo.png" alt="Luna Studio" fill className="object-contain" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                  Estudio cam
                </p>
                <p className="text-lg font-semibold text-slate-50">Luna Studio</p>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-sm text-slate-200">
              <p>
                Producción premium con habitaciones diseñadas para streaming, iluminación cinematográfica y un equipo pendiente de cada detalle.
              </p>
              <div className="grid gap-3 text-sm">
                <div className="highlight-card">
                  <span className="text-xs uppercase tracking-[0.2em] text-emerald-200">Formación</span>
                  <p className="text-slate-50">Coaching 1:1 en performance, storytelling y seguridad digital.</p>
                </div>
                <div className="highlight-card">
                  <span className="text-xs uppercase tracking-[0.2em] text-sky-200">Proyección</span>
                  <p className="text-slate-50">Estrategia de crecimiento, analítica diaria y metas realistas.</p>
                </div>
                <div className="highlight-card">
                  <span className="text-xs uppercase tracking-[0.2em] text-amber-200">Cuidado</span>
                  <p className="text-slate-50">Ambiente seguro, contratos claros y pago cumplido siempre.</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full border border-white/20 bg-white/20" />
              <div className="flex-1">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Convocatoria</p>
                <p className="text-sm font-semibold text-white">Trabaja con nosotros</p>
              </div>
              <span className="chip">Cupos limitados</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
