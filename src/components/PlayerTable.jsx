const riskStyles = {
  Low: 'bg-turf/10 text-turf',
  Medium: 'bg-signal/20 text-[#7c5100]',
  High: 'bg-rush/10 text-rush',
};

export default function PlayerTable({ players }) {
  return (
    <div className="overflow-hidden rounded-md border border-black/10">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-100 text-xs uppercase tracking-[0.08em] text-slate-500">
          <tr>
            <th className="px-3 py-2">Rank</th>
            <th className="px-3 py-2">Player</th>
            <th className="px-3 py-2">Pos</th>
            <th className="px-3 py-2">Risk</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-black/10">
          {players.map((player) => (
            <tr key={player.rank}>
              <td className="px-3 py-2 font-black">{player.rank}</td>
              <td className="px-3 py-2">
                <p className="font-black">{player.name}</p>
                <p className="text-xs font-semibold text-slate-500">{player.team}</p>
              </td>
              <td className="px-3 py-2 font-bold">{player.position}</td>
              <td className="px-3 py-2">
                <span className={`rounded px-2 py-1 text-xs font-black ${riskStyles[player.risk]}`}>{player.risk}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
