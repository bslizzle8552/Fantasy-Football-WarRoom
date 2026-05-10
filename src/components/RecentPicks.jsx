import Panel from './Panel.jsx';

export default function RecentPicks({ picks }) {
  return (
    <Panel title="Recent Picks">
      <div className="space-y-2">
        {picks.map((pick) => (
          <div key={pick.pick} className="flex items-center justify-between gap-3 rounded-md bg-slate-100 px-3 py-2">
            <div>
              <p className="text-sm font-black">{pick.player}</p>
              <p className="text-xs font-semibold text-slate-500">
                {pick.position} - {pick.nflTeam}
              </p>
            </div>
            <span className="rounded bg-ink px-2 py-1 text-xs font-black text-white">{pick.pick}</span>
          </div>
        ))}
      </div>
    </Panel>
  );
}
