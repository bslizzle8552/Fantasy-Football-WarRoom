export default function Panel({ children, icon: Icon, title }) {
  return (
    <div className="rounded-lg border border-black/10 bg-white">
      <div className="flex items-center gap-2 border-b border-black/10 px-3 py-2">
        {Icon ? <Icon size={18} className="text-turf" aria-hidden="true" /> : null}
        <h3 className="text-sm font-black uppercase tracking-[0.08em]">{title}</h3>
      </div>
      <div className="p-3">{children}</div>
    </div>
  );
}
