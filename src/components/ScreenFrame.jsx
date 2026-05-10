export default function ScreenFrame({ accent, children, className = '', eyebrow, icon: Icon, title }) {
  return (
    <section className={`overflow-hidden rounded-lg border border-black/10 bg-white shadow-board ${className}`}>
      <div className="flex items-center justify-between border-b border-black/10 bg-ink px-4 py-3 text-white">
        <div className="flex items-center gap-3">
          <div className={`flex size-10 items-center justify-center rounded-md ${accent}`}>
            <Icon size={22} aria-hidden="true" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/60">{eyebrow}</p>
            <h2 className="text-lg font-black leading-tight">{title}</h2>
          </div>
        </div>
      </div>
      <div className="p-4">{children}</div>
    </section>
  );
}
