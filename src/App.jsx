import { Activity, Brain, Clock, Columns3, Gauge, RadioTower, ShieldCheck, Trophy } from 'lucide-react';
import DraftBoard from './components/DraftBoard.jsx';
import MetricCard from './components/MetricCard.jsx';
import Panel from './components/Panel.jsx';
import PlayerTable from './components/PlayerTable.jsx';
import PositionScarcity from './components/PositionScarcity.jsx';
import RecentPicks from './components/RecentPicks.jsx';
import RecommendationPanel from './components/RecommendationPanel.jsx';
import ScreenFrame from './components/ScreenFrame.jsx';
import { bestAvailablePlayers, draftPicks, leagueIntel, positionScarcity, recommendations } from './data/mockDraftData.js';

function MainInfoBoard() {
  return (
    <ScreenFrame
      className="xl:col-span-7"
      eyebrow="43-inch board"
      title="Main Draft Command"
      icon={Columns3}
      accent="bg-turf"
    >
      <div className="grid gap-4 lg:grid-cols-[1.7fr_1fr]">
        <DraftBoard picks={draftPicks} />
        <div className="grid gap-4">
          <RecentPicks picks={draftPicks.slice(-6).reverse()} />
          <PositionScarcity data={positionScarcity} compact />
        </div>
      </div>
    </ScreenFrame>
  );
}

function DecisionEngine() {
  return (
    <ScreenFrame
      className="xl:col-span-3"
      eyebrow="22-inch screen"
      title="War Room Decision Engine"
      icon={Brain}
      accent="bg-signal"
    >
      <div className="grid gap-4">
        <RecommendationPanel recommendation={recommendations[0]} />
        <Panel title="Best Available Players" icon={Trophy}>
          <PlayerTable players={bestAvailablePlayers.slice(0, 6)} />
        </Panel>
      </div>
    </ScreenFrame>
  );
}

function LeagueIntelligence() {
  return (
    <ScreenFrame
      className="xl:col-span-2"
      eyebrow="20-inch screen"
      title="League Intelligence"
      icon={RadioTower}
      accent="bg-visor"
    >
      <div className="grid gap-3">
        <MetricCard icon={Activity} label="QB run risk" value={leagueIntel.qbRunRisk} tone="blue" />
        <MetricCard icon={ShieldCheck} label="RB handcuff pressure" value={leagueIntel.rbPressure} tone="green" />
        <MetricCard icon={Clock} label="Avg pick timer" value={leagueIntel.avgPickTimer} tone="yellow" />
        <MetricCard icon={Gauge} label="Roster balance" value={leagueIntel.rosterBalance} tone="red" />
        <PositionScarcity data={positionScarcity} />
      </div>
    </ScreenFrame>
  );
}

export default function App() {
  return (
    <main className="min-h-screen bg-[#f3f6f4] text-ink">
      <div className="mx-auto flex w-full max-w-[1800px] flex-col gap-5 px-5 py-5">
        <header className="flex flex-col justify-between gap-3 border-b border-black/10 pb-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-turf">Fantasy Football WarRoom</p>
            <h1 className="mt-1 text-3xl font-black leading-tight md:text-5xl">Draft Night Operating System</h1>
          </div>
          <div className="grid grid-cols-3 gap-2 text-right text-sm">
            <div>
              <p className="font-black">Round 5</p>
              <p className="text-slate-500">Pick 49</p>
            </div>
            <div>
              <p className="font-black">12 Teams</p>
              <p className="text-slate-500">PPR</p>
            </div>
            <div>
              <p className="font-black">00:42</p>
              <p className="text-slate-500">On clock</p>
            </div>
          </div>
        </header>

        <section className="grid gap-5 xl:grid-cols-12">
          <MainInfoBoard />
          <DecisionEngine />
          <LeagueIntelligence />
        </section>
      </div>
    </main>
  );
}
