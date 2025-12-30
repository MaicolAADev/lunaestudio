export function Footer() {
  return (
    <footer
      id="contacto"
      className="border-t border-slate-200 bg-white py-10 text-slate-600"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
            Robledo · Medellín
          </p>
          <p className="mt-2 text-xl font-semibold text-slate-900">Luna Studio</p>
          <p className="text-sm text-slate-500">
            Estudio de modelos cam con enfoque humano y acompañamiento integral.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 text-sm md:grid-cols-3">
          <div className="space-y-2">
            <p className="font-semibold text-slate-900">Contacto</p>
            <a href="mailto:hola@lunastudio.com" className="hover:text-slate-900">
              hola@lunastudio.com
            </a>
            <a href="tel:+573001188573" className="hover:text-slate-900">
              +57 300 118 8573
            </a>
          </div>
          <div className="space-y-2">
            <p className="font-semibold text-slate-900">Estudio</p>
            <a href="#servicios" className="hover:text-slate-900">
              Servicios
            </a>
            <a href="#talento" className="hover:text-slate-900">
              Convocatoria
            </a>
          </div>
          <div className="space-y-2">
            <p className="font-semibold text-slate-900">Ubicación</p>
            <p>Robledo Aurora · Medellín</p>
            <p>Visitas con cita previa</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
