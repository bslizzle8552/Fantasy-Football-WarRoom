const tones = {
  blue: 'bg-visor/10 text-visor',
  green: 'bg-turf/10 text-turf',
  red: 'bg-rush/10 text-rush',
  yellow: 'bg-signal/20 text-[#7c5100]',
};

export default function MetricCard({ icon: Icon, label, tone, value }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-black/10 bg-white p-3">
      <div>
        <p className="text-xs font-black uppercase tracking-[0.1em] text-slate-500">{label}</p>
        <p className="mt-1 text-xl font-black">{value}</p>
      </div>
      <div className={`flex size-10 items-center justify-center rounded-md ${tones[tone]}`}>
        <Icon size={20} aria-hidden="true" />
      </div>
    </div>
  );
}
