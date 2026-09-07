import React, { useState, useEffect } from 'react';
import { RadioStation, AppSection } from '../types';
import { RADIO_STATIONS } from '../data/missions';
import { 
  Radio, Volume2, VolumeX, Star, MapPin, Compass, Shield, 
  Heart, DollarSign, Clock, Crosshair, BookOpen, Navigation, MessageSquare, Siren
} from 'lucide-react';
import { playGtaUiSound } from '../utils/realisticAudio';

interface GtaHudHeaderProps {
  activeSection: AppSection;
  onSelectSection: (section: AppSection) => void;
  completedMissionsCount: number;
  totalMissionsCount: number;
  cashEarned: number;
  wantedLevel: number;
  onWantedLevelChange: (level: number) => void;
}

export const GtaHudHeader: React.FC<GtaHudHeaderProps> = ({
  activeSection,
  onSelectSection,
  completedMissionsCount,
  totalMissionsCount,
  cashEarned,
  wantedLevel,
  onWantedLevelChange,
}) => {
  const [currentTime, setCurrentTime] = useState<string>('19:92');
  const [selectedStation, setSelectedStation] = useState<string>('Radio Los Santos');
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);

  // Real-time GTA 90s style clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      setCurrentTime(`${hours}:${minutes}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  // Web Audio Synth for GTA SA Chime / Sound Effects
  const playGtaChime = () => {
    try {
      const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const now = ctx.currentTime;

      // Two-tone fanfare
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = 'sawtooth';
      osc1.frequency.setValueAtTime(440, now);
      osc1.frequency.exponentialRampToValueAtTime(880, now + 0.15);

      gain1.gain.setValueAtTime(0.12, now);
      gain1.gain.exponentialRampToValueAtTime(0.01, now + 0.3);

      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start(now);
      osc1.stop(now + 0.35);
    } catch {
      // Audio context might be restricted before gesture
    }
  };

  const toggleStarLevel = () => {
    const next = wantedLevel < 6 ? wantedLevel + 1 : 0;
    onWantedLevelChange(next);
    playGtaUiSound('wanted-star');
  };

  return (
    <header className="sticky top-0 z-40 bg-[#080b12]/95 backdrop-blur-md border-b border-emerald-900/60 shadow-2xl">
      {/* Top Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
        
        {/* Left: Branding & Minimap Icon */}
        <div className="flex items-center gap-3.5">
          {/* Authentic San Andreas Radar Radar Minimap Icon */}
          <div className="relative w-12 h-12 rounded-full border-2 border-emerald-500/80 bg-[#061109] shadow-lg shadow-emerald-950/60 flex items-center justify-center overflow-hidden group">
            {/* Grid & Compass marks */}
            <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:6px_6px]" />
            <div className="absolute w-full h-px bg-emerald-500/30" />
            <div className="absolute h-full w-px bg-emerald-500/30" />
            
            {/* Radar sweeping blip */}
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping absolute" />
            <div className="w-2 h-2 rounded-full bg-amber-400 z-10" title="Player Location: Ganton" />
            
            {/* North compass indicator */}
            <span className="absolute top-0.5 text-[8px] font-bold text-emerald-400 font-mono">N</span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-gta-heading text-xl sm:text-2xl text-white font-bold tracking-wider hover:text-emerald-400 transition cursor-pointer"
                onClick={() => onSelectSection('missions')}
              >
                SAN ANDREAS
              </span>
              <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 text-[10px] font-mono font-bold border border-amber-500/40">
                1992 WIKI
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-mono tracking-wide hidden sm:block">
              Missions Walkthroughs • 3D Weapons Armory
            </p>
          </div>
        </div>

        {/* Center: Navigation Tabs */}
        <nav className="flex items-center gap-1 sm:gap-1.5 bg-[#0d121f] p-1.5 rounded-xl border border-slate-800 overflow-x-auto max-w-full">
          <button
            id="nav-missions-tab"
            onClick={() => { onSelectSection('missions'); playGtaUiSound('select'); }}
            className={`px-3 sm:px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeSection === 'missions'
                ? 'bg-emerald-600 text-black shadow-lg shadow-emerald-950 font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Missions</span>
            <span className="text-[10px] opacity-75 font-mono">({completedMissionsCount}/{totalMissionsCount})</span>
          </button>

          <button
            id="nav-weapons-tab"
            onClick={() => { onSelectSection('weapons'); playGtaUiSound('select'); }}
            className={`px-3 sm:px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeSection === 'weapons'
                ? 'bg-emerald-600 text-black shadow-lg shadow-emerald-950 font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
            }`}
          >
            <Crosshair className="w-3.5 h-3.5" />
            <span>3D Armory</span>
          </button>

          <button
            id="nav-radar-tab"
            onClick={() => { onSelectSection('radar'); playGtaUiSound('select'); }}
            className={`px-3 sm:px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeSection === 'radar'
                ? 'bg-emerald-600 text-black shadow-lg shadow-emerald-950 font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
            }`}
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>GPS Radar</span>
          </button>

          <button
            id="nav-scanner-tab"
            onClick={() => { onSelectSection('scanner'); playGtaUiSound('select'); }}
            className={`px-3 sm:px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeSection === 'scanner'
                ? 'bg-emerald-600 text-black shadow-lg shadow-emerald-950 font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
            }`}
          >
            <Siren className="w-3.5 h-3.5 text-blue-400" />
            <span>Scanner & Pager</span>
          </button>

          <button
            id="nav-radio-tab"
            onClick={() => { onSelectSection('radio'); playGtaUiSound('select'); }}
            className={`px-3 sm:px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeSection === 'radio'
                ? 'bg-emerald-600 text-black shadow-lg shadow-emerald-950 font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
            }`}
          >
            <Radio className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Radio</span>
          </button>

          <button
            id="nav-lore-tab"
            onClick={() => { onSelectSection('lore'); playGtaUiSound('select'); }}
            className={`px-3 sm:px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeSection === 'lore'
                ? 'bg-emerald-600 text-black shadow-lg shadow-emerald-950 font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Lore</span>
          </button>
        </nav>

        {/* Right: Authentic GTA Status HUD (Clock, Money, Wanted Stars, Health) */}
        <div className="flex items-center gap-4">
          
          {/* Digital Clock & Cash */}
          <div className="flex flex-col items-end">
            <div className="flex items-center gap-1 text-xs font-mono text-amber-400 font-bold tracking-wider">
              <Clock className="w-3 h-3 text-amber-500" />
              <span>{currentTime}</span>
            </div>
            
            <div className="text-sm sm:text-base font-mono font-black text-emerald-400 tracking-wider">
              ${(cashEarned + 350000).toLocaleString().padStart(8, '0')}
            </div>
          </div>

          {/* Health & Armor Bars */}
          <div className="hidden sm:flex flex-col gap-1 w-20">
            {/* Health Bar (Red) */}
            <div className="flex items-center gap-1">
              <Heart className="w-2.5 h-2.5 text-red-500 fill-red-500" />
              <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-red-500 w-full" />
              </div>
            </div>

            {/* Armor Bar (Silver/White) */}
            <div className="flex items-center gap-1">
              <Shield className="w-2.5 h-2.5 text-white fill-white" />
              <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-slate-200 w-4/5" />
              </div>
            </div>
          </div>

          {/* Wanted Level Stars (Interactive) */}
          <div 
            id="wanted-stars-toggle"
            onClick={toggleStarLevel}
            className="flex items-center gap-0.5 cursor-pointer bg-slate-900/90 hover:bg-slate-800 p-1.5 rounded-lg border border-slate-800 transition"
            title="Click to toggle Wanted Level (Changes Police Scanner Alert in Real-Time)"
          >
            {[1, 2, 3, 4, 5, 6].map((star) => (
              <Star
                key={star}
                className={`w-3 sm:w-3.5 h-3 sm:h-3.5 transition-all ${
                  star <= wantedLevel
                    ? 'text-amber-400 fill-amber-400 animate-pulse drop-shadow-[0_0_8px_rgba(245,158,11,0.9)]'
                    : 'text-slate-700'
                }`}
              />
            ))}
          </div>
        </div>

      </div>

      {/* Sub-Banner: Radio Tuner Quick Ticker */}
      <div className="bg-[#05070d] border-t border-slate-900 px-4 py-1.5 text-xs text-slate-400 flex items-center justify-between font-mono">
        <div className="flex items-center gap-2 truncate">
          <span className="text-emerald-400 font-bold uppercase flex items-center gap-1">
            <Radio className="w-3 h-3 animate-pulse text-emerald-400" />
            ON AIR:
          </span>
          <span className="text-white font-semibold">{selectedStation}</span>
          <span className="text-slate-500 hidden md:inline">• {RADIO_STATIONS[selectedStation] || 'West Coast Sound'}</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[11px] text-slate-500 hidden sm:inline">SAN ANDREAS WIDE BROADCAST</span>
          <button
            onClick={() => {
              setIsPlayingAudio(!isPlayingAudio);
              playGtaChime();
            }}
            className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1 text-[11px]"
          >
            {isPlayingAudio ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span>{isPlayingAudio ? 'Sound: ON' : 'Sound: Muted'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
