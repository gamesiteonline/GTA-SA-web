import React, { useState, useEffect } from 'react';
import { PagerMessage } from '../types';
import { 
  Radio, Volume2, VolumeX, ShieldAlert, Bell, 
  MessageSquare, ChevronRight, ChevronLeft, Sparkles, 
  AlertOctagon, Siren, PhoneCall
} from 'lucide-react';
import { playPoliceSquelch, playPagerChirp, playGtaUiSound } from '../utils/realisticAudio';

interface PoliceScannerAndPagerProps {
  wantedLevel: number;
  onSelectMission?: (missionId: string) => void;
}

const PAGER_MESSAGES: PagerMessage[] = [
  {
    id: 'msg-sweet-1',
    sender: 'Sweet Johnson',
    senderCallsign: 'GROVE-LEAD-1',
    timestamp: '1992-04-12 18:42',
    date: 'APR 12, 1992',
    text: 'CJ, Ballas moving into Glen Park. Bring that AK-47 from Ocean Docks. G-Unit out.',
    missionAssociation: 'doberman',
    urgent: true,
  },
  {
    id: 'msg-cesar-1',
    sender: 'Cesar Vialpando',
    senderCallsign: 'AZTECA-VARRIO',
    timestamp: '1992-04-14 21:15',
    date: 'APR 14, 1992',
    text: 'Oye Carl! Got a lowrider bounce meet down by Unity Station. Ballas talkin big. Watch your back holmes.',
    missionAssociation: 'cesar-vialpando',
    urgent: false,
  },
  {
    id: 'msg-tenpenny-1',
    sender: 'Officer Frank Tenpenny',
    senderCallsign: 'CRASH-01-LSPD',
    timestamp: '1992-04-18 02:30',
    date: 'APR 18, 1992',
    text: 'Carl. Meet me at the doughnut shop in Market right now. Or your brother Sweet gets 25 to life in state pen.',
    missionAssociation: 'badlands',
    urgent: true,
  },
  {
    id: 'msg-truth-1',
    sender: 'The Truth',
    senderCallsign: 'MOTHERSHIP-X',
    timestamp: '1992-05-02 04:20',
    date: 'MAY 02, 1992',
    text: 'The government has microwave satellites over Bone County Carl. Don\'t trust the flour. Green Goo is real.',
    missionAssociation: 'black-project',
    urgent: false,
  },
  {
    id: 'msg-woozie-1',
    sender: 'Wu Zi Mu (Woozie)',
    senderCallsign: 'DRAGON-4-LV',
    timestamp: '1992-05-18 14:00',
    date: 'MAY 18, 1992',
    text: 'Carl, the Mountain Cloud Triads are set up at The Four Dragons. Salvatore Leone\'s crew is getting nervous.',
    missionAssociation: 'breaking-the-bank-at-caligula-s',
    urgent: false,
  },
  {
    id: 'msg-ryder-1',
    sender: 'Lance "Ryder" Wilson',
    senderCallsign: 'RYDER-GROVE',
    timestamp: '1992-04-11 11:20',
    date: 'APR 11, 1992',
    text: 'CJ, military train loaded with weapon crates stopping at Ocean Docks! Get your ass over here fool!',
    missionAssociation: 'catalyst',
    urgent: true,
  },
];

interface ScannerLog {
  id: string;
  time: string;
  code: string;
  transcript: string;
  district: string;
  severity: 'low' | 'medium' | 'high' | 'tactical';
}

const SAMPLE_SCANNER_LOGS: ScannerLog[] = [
  {
    id: 'scan-1',
    time: '23:48:12',
    code: '10-71',
    transcript: 'All units, 10-71 (shots fired) reported on Grove Street cul-de-sac. Heavy automatic gunfire, AK-47 caliber suspected.',
    district: 'Ganton, Los Santos',
    severity: 'high',
  },
  {
    id: 'scan-2',
    time: '23:49:05',
    code: '211 IN PROGRESS',
    transcript: '2-Adam-12 responding to 211 robbery at Willowfield 24/7. Suspect Carl Johnson reported fleeing in dark green Greenwood.',
    district: 'Willowfield, Los Santos',
    severity: 'medium',
  },
  {
    id: 'scan-3',
    time: '23:51:30',
    code: 'AIR SUPPORT FOX-1',
    transcript: 'Air Support Fox-1 airborne over East Los Santos. Visual on suspect vehicle heading west towards Vinewood Hills.',
    district: 'East Los Santos',
    severity: 'high',
  },
  {
    id: 'scan-4',
    time: '23:52:18',
    code: 'CODE 3 SWEEP',
    transcript: 'SWAT Team Enforcer rolling Code 3 to Doherty Railroad crossing. Suspect armed and extremely dangerous.',
    district: 'Doherty, San Fierro',
    severity: 'tactical',
  },
  {
    id: 'scan-5',
    time: '23:54:02',
    code: 'RESTRICTED AIRSPACE',
    transcript: 'Area 69 radar control to all patrols: Unidentified low-altitude aircraft detected over Bone County test grounds.',
    district: 'Area 69, Bone County',
    severity: 'tactical',
  },
];

export const PoliceScannerAndPager: React.FC<PoliceScannerAndPagerProps> = ({
  wantedLevel,
  onSelectMission,
}) => {
  const [activePagerIndex, setActivePagerIndex] = useState<number>(0);
  const [scannerMuted, setScannerMuted] = useState<boolean>(false);
  const [scannerLogs, setScannerLogs] = useState<ScannerLog[]>(SAMPLE_SCANNER_LOGS);

  const currentMsg = PAGER_MESSAGES[activePagerIndex];

  // Periodic simulated police scanner transmissions
  useEffect(() => {
    const interval = setInterval(() => {
      const randomLog = SAMPLE_SCANNER_LOGS[Math.floor(Math.random() * SAMPLE_SCANNER_LOGS.length)];
      const now = new Date();
      const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;

      setScannerLogs((prev) => [
        { ...randomLog, id: `scan-${Date.now()}`, time: timeStr },
        ...prev.slice(0, 5),
      ]);

      if (!scannerMuted) {
        playPoliceSquelch();
      }
    }, 12000);

    return () => clearInterval(interval);
  }, [scannerMuted]);

  const handleNextPagerMsg = () => {
    setActivePagerIndex((prev) => (prev + 1) % PAGER_MESSAGES.length);
    playPagerChirp();
  };

  const handlePrevPagerMsg = () => {
    setActivePagerIndex((prev) => (prev - 1 + PAGER_MESSAGES.length) % PAGER_MESSAGES.length);
    playPagerChirp();
  };

  return (
    <div id="police-scanner-pager-section" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left: SAPD 1992 Police Dispatch Scanner (7 Cols) */}
      <div className="lg:col-span-7 bg-[#090d17] border border-slate-800 rounded-2xl p-6 shadow-2xl relative overflow-hidden flex flex-col justify-between space-y-4">
        {/* CRT Scanline Overlay */}
        <div className="absolute inset-0 gta-scanlines opacity-25 pointer-events-none" />

        <div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-ping" />
              <span className="text-xs font-mono font-bold tracking-widest text-blue-400 uppercase">
                SAPD EMERGENCY DISPATCH SCANNER • 460.025 MHz
              </span>
            </div>

            <button
              id="mute-scanner-audio-btn"
              onClick={() => { setScannerMuted(!scannerMuted); playGtaUiSound('select'); }}
              className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300 hover:text-white flex items-center gap-1.5 transition"
            >
              {scannerMuted ? <VolumeX className="w-3.5 h-3.5 text-slate-500" /> : <Volume2 className="w-3.5 h-3.5 text-blue-400" />}
              <span>{scannerMuted ? 'Muted' : 'Live Audio Squelch'}</span>
            </button>
          </div>

          {/* Current Wanted Status Bar */}
          <div className="mt-4 p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Siren className={`w-5 h-5 ${wantedLevel > 0 ? 'text-red-500 animate-bounce' : 'text-slate-500'}`} />
              <div>
                <span className="text-xs font-bold font-mono text-white block">
                  ACTIVE WANTED THREAT LEVEL: {wantedLevel} STAR{wantedLevel === 1 ? '' : 'S'}
                </span>
                <span className="text-[11px] font-mono text-slate-400">
                  {wantedLevel === 0 && 'No active warrants. Routine patrol dispatch active.'}
                  {wantedLevel === 1 && 'Local LSPD cruisers alerted. Officers will investigate on sight.'}
                  {wantedLevel === 2 && 'Patrol cruisers active. Lethal force authorized upon evasion.'}
                  {wantedLevel === 3 && 'LSPD Police Maverick airborne with sniper marksman.'}
                  {wantedLevel === 4 && 'SWAT Enforcer tactical response units deployed.'}
                  {wantedLevel === 5 && 'FBI tactical black Ranchers deployed statewide.'}
                  {wantedLevel >= 6 && 'US Military National Guard Rhino Tanks deployed from Area 69!'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5, 6].map((star) => (
                <span
                  key={star}
                  className={`text-lg transition-colors ${
                    star <= wantedLevel ? 'text-amber-400 drop-shadow-[0_0_8px_rgba(245,158,11,0.8)]' : 'text-slate-700'
                  }`}
                >
                  ★
                </span>
              ))}
            </div>
          </div>

          {/* Police Scanner Live Transmission Log */}
          <div className="mt-4 space-y-2.5">
            <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider block">
              Recent Radio Broadcasts:
            </span>

            {scannerLogs.slice(0, 4).map((log, idx) => (
              <div
                key={log.id}
                className="p-3 rounded-xl bg-[#060a12] border border-slate-800/80 text-xs font-mono space-y-1 transition hover:border-slate-700"
              >
                <div className="flex items-center justify-between text-[11px]">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400">{log.time}</span>
                    <span className="px-1.5 py-0.5 rounded bg-blue-950 border border-blue-600/40 text-blue-300 font-bold">
                      {log.code}
                    </span>
                  </div>
                  <span className="text-slate-400">{log.district}</span>
                </div>
                <p className="text-slate-300 leading-normal">
                  {log.transcript}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-500">
          <span>SAPD Broadcast Band: High Band FM</span>
          <span>Squelch Frequency: 1200Hz Tone</span>
        </div>
      </div>

      {/* Right: CJ's 1992 Motorola Bravo Alphanumeric Pager (5 Cols) */}
      <div className="lg:col-span-5 bg-[#090e1a] border border-emerald-900/40 rounded-2xl p-6 shadow-2xl flex flex-col justify-between space-y-4 relative overflow-hidden">
        <div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-mono font-bold tracking-widest text-emerald-400 uppercase">
                MOTOROLA BRAVO 1992 ALPHANUMERIC PAGER
              </span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">
              MSG {activePagerIndex + 1} OF {PAGER_MESSAGES.length}
            </span>
          </div>

          {/* Physical Pager Device Rendering */}
          <div className="mt-4 p-5 bg-[#121620] border-4 border-slate-800 rounded-2xl shadow-2xl relative">
            {/* Belt Clip Tab */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-3 bg-slate-800 rounded-t-lg border-t border-x border-slate-600" />

            {/* Backlit Green LCD Screen */}
            <div className="bg-[#1b3820] border-2 border-[#2b5633] rounded-lg p-4 shadow-inner relative overflow-hidden">
              {/* LCD Dot Matrix Background grid effect */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.15)_1px,transparent_1px)] bg-[size:4px_4px] pointer-events-none" />

              {/* LCD Header */}
              <div className="flex items-center justify-between text-[11px] font-mono font-bold text-[#4ade80] border-b border-[#2b5633] pb-1.5 mb-2">
                <span>PAGE FROM: {currentMsg.sender.toUpperCase()}</span>
                <span>{currentMsg.date}</span>
              </div>

              {/* Main Message Text */}
              <div className="text-sm font-mono text-[#4ade80] tracking-wide font-bold min-h-[64px] leading-relaxed drop-shadow-[0_0_6px_rgba(74,222,128,0.5)]">
                "{currentMsg.text}"
              </div>

              {/* LCD Footer info */}
              <div className="mt-2 pt-1 border-t border-[#2b5633] flex items-center justify-between text-[10px] font-mono text-[#389e5a]">
                <span>CALLSIGN: {currentMsg.senderCallsign}</span>
                <span>{currentMsg.urgent ? '● PRIORITY URGENT' : '○ STANDARD'}</span>
              </div>
            </div>

            {/* Hardware Pager Buttons */}
            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  id="pager-prev-btn"
                  onClick={handlePrevPagerMsg}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 active:scale-95 text-xs font-mono text-slate-300 flex items-center gap-1 transition border border-slate-700"
                >
                  <ChevronLeft className="w-3.5 h-3.5" /> PREV
                </button>

                <button
                  id="pager-next-btn"
                  onClick={handleNextPagerMsg}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 active:scale-95 text-xs font-mono text-slate-300 flex items-center gap-1 transition border border-slate-700"
                >
                  NEXT <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                id="pager-test-beep-btn"
                onClick={() => playPagerChirp()}
                className="px-3 py-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/50 text-emerald-300 text-xs font-mono font-bold flex items-center gap-1 transition active:scale-95"
              >
                <Bell className="w-3.5 h-3.5" /> BEEP TEST
              </button>
            </div>
          </div>

          {/* Quick Mission Link if available */}
          {currentMsg.missionAssociation && onSelectMission && (
            <div className="mt-4 p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-slate-400 block uppercase">Related Mission Dossier:</span>
                <span className="text-xs font-bold font-mono text-emerald-400">
                  {currentMsg.missionAssociation.replace(/-/g, ' ').toUpperCase()}
                </span>
              </div>

              <button
                id={`pager-open-mission-${currentMsg.missionAssociation}`}
                onClick={() => {
                  if (currentMsg.missionAssociation) {
                    onSelectMission(currentMsg.missionAssociation);
                    playGtaUiSound('select');
                  }
                }}
                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-black font-bold text-xs font-mono flex items-center gap-1 transition"
              >
                <span>Read Intel</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>

        <div className="text-[11px] font-mono text-slate-500 pt-2 border-t border-slate-800/80">
          Standard issue telecommunication for Grove Street OGs circa 1992.
        </div>
      </div>
    </div>
  );
};
