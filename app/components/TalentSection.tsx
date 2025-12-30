const steps = [
    {
        title: "Aplicación confidencial",
        detail: "Compártenos tu perfil y agenda un recorrido. Respondemos en menos de 24 horas.",
    },
    {
        title: "Onboarding claro",
        detail: "Explicamos contratos, ingresos, horarios y límites. Todo transparente y sin letras pequeñas.",
    },
    {
        title: "Plan de crecimiento",
        detail: "Definimos metas semanales, rutinas y acompañamiento continuo.",
    },
];

export function TalentSection() {
    return (
        <section id="talento" className="bg-slate-950 py-20 text-white">
            <div className="mx-auto max-w-6xl px-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="eyebrow text-slate-200">Talento</p>
                        <h2 className="section-title text-white">
                            Únete a Luna Studio y trabaja en un ambiente seguro.
                        </h2>
                        <p className="section-subtitle text-slate-300">
                            Nuestro estudio está en Robledo y fue diseñado para que te sientas cómoda: espacios adecuados, staff respetuoso y procesos claros.
                        </p>
                    </div>
                    <a href="#contacto" className="btn-primary bg-white text-slate-950 hover:-translate-y-0.5">
                        Postula hoy
                    </a>
                </div>

                <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                    <div className="grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_25px_80px_-40px_rgba(0,0,0,0.5)] backdrop-blur-xl">
                        {steps.map((step, index) => (
                            <div key={step.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                                <div className="flex items-center gap-3">
                                    <span className="step-index">0{index + 1}</span>
                                    <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                                </div>
                                <p className="mt-2 text-sm text-slate-200">{step.detail}</p>
                            </div>
                        ))}
                    </div>

                    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-6 shadow-[0_25px_80px_-40px_rgba(0,0,0,0.5)]">
                        <p className="text-sm uppercase tracking-[0.25em] text-slate-300">
                            Señal abierta
                        </p>
                        <h3 className="mt-3 text-2xl font-semibold text-white">
                            Trabaja con nosotros
                        </h3>
                        <p className="mt-2 text-slate-200">
                            Buscamos modelos con actitud auténtica, responsabilidad y ganas de aprender. No necesitas experiencia: el equipo te guía.
                        </p>
                        <ul className="mt-6 space-y-3 text-sm text-slate-200">
                            <li>· Horarios flexibles y producción profesional.</li>
                            <li>· Acompañamiento en performance.</li>
                            <li>· Pagos puntuales y privacidad cuidada.</li>
                        </ul>
                        <a
                            href="https://wa.me/573001188573?text=Hola%2C%20quiero%20aplicar%20a%20Luna%20Studio"
                            className="btn-secondary mt-6 inline-flex"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Quiero aplicar
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
