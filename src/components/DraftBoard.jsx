import { draftTeams } from '../data/mockDraftData.js';

const positionStyles = {
  QB: 'bg-visor text-white',
  RB: 'bg-turf text-white',
  WR: 'bg-signal text-ink',
  TE: 'bg-rush text-white',
};

export default function DraftBoard({ picks }) {
  return (
    <div className="overflow-hidden rounded-lg border border-black/10 bg-[#0f172a]">
      <div className="grid grid-cols-[72px_repeat(12,minmax(88px,1fr))] border-b border-white/10 text-xs font-black text-white">
        <div className="bg-white/10 px-3 py-2">Rnd</div>
        {draftTeams.map((team) => (
          <div key={team} className="truncate border-l border-white/10 px-2 py-2 text-center">
            {team}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-[72px_repeat(12,minmax(88px,1fr))] text-xs">
        {[1, 2, 3, 4, 5].map((round) => (
          <div key={`round-${round}`} className="contents">
            <div className="flex items-center justify-center border-b border-white/10 bg-white/5 font-black text-white">
              {round}
            </div>
            {draftTeams.map((team, teamIndex) => {
              const pick = picks.find((item) => item.round === round && item.slot === teamIndex + 1);
              return (
                <div key={`${round}-${team}`} className="min-h-20 border-b border-l border-white/10 p-2">
                  {pick ? (
                    <div className="flex h-full flex-col justify-between rounded-md bg-white p-2 text-ink">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className={`rounded px-1.5 py-0.5 text-[10px] font-black ${positionStyles[pick.position]}`}>
                            {pick.position}
                          </span>
                          <span className="text-[10px] font-bold text-slate-400">#{pick.pick}</span>
                        </div>
                        <p className="mt-1 line-clamp-2 font-black leading-tight">{pick.player}</p>
                      </div>
                      <p className="truncate text-[10px] font-bold text-slate-500">{pick.nflTeam}</p>
                    </div>
                  ) : (
                    <div className="h-full rounded-md border border-dashed border-white/20" />
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
