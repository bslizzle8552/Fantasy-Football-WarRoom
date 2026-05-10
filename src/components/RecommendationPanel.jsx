import { Sparkles } from 'lucide-react';

export default function RecommendationPanel({ recommendation }) {
  return (
    <div className="rounded-lg border border-black/10 bg-[#111827] p-4 text-white">
      <div className="flex items-center gap-2 text-signal">
        <Sparkles size={18} aria-hidden="true" />
        <p className="text-xs font-black uppercase tracking-[0.16em]">Recommendation placeholder</p>
      </div>
      <h3 className="mt-3 text-2xl font-black leading-tight">{recommendation.action}</h3>
      <p className="mt-2 text-sm font-semibold text-white/70">{recommendation.reason}</p>
      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-md bg-white/10 p-2">
          <p className="text-xs text-white/60">Value</p>
          <p className="font-black">{recommendation.value}</p>
        </div>
        <div className="rounded-md bg-white/10 p-2">
          <p className="text-xs text-white/60">Fit</p>
          <p className="font-black">{recommendation.fit}</p>
        </div>
        <div className="rounded-md bg-white/10 p-2">
          <p className="text-xs text-white/60">Urgency</p>
          <p className="font-black">{recommendation.urgency}</p>
        </div>
      </div>
    </div>
  );
}
