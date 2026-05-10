import Panel from './Panel.jsx';

export default function PositionScarcity({ compact = false, data }) {
  return (
    <Panel title="Position Scarcity">
      <div className="space-y-3">
        {data.map((item) => (
          <div key={item.position}>
            <div className="mb-1 flex items-center justify-between text-xs font-black">
              <span>{item.position}</span>
              <span>{item.remaining} tier-ready</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-200">
              <div
                className={`h-full rounded-full ${item.level === 'Critical' ? 'bg-rush' : item.level === 'Tight' ? 'bg-signal' : 'bg-turf'}`}
                style={{ width: `${item.score}%` }}
              />
            </div>
            {!compact ? <p className="mt-1 text-xs font-semibold text-slate-500">{item.note}</p> : null}
          </div>
        ))}
      </div>
    </Panel>
  );
}
