import React, { useState } from 'react';
import { MapBlip, Mission } from '../types';
import { 
  MapPin, Compass, Navigation, Shield, DollarSign, 
  Crosshair, Layers, ChevronRight, AlertTriangle, 
  Sparkles, ExternalLink, Flag, Info
} from 'lucide-react';
import { playGtaUiSound } from '../utils/realisticAudio';

interface SanAndreasRadarMapProps {
  missions: Mission[];
  onSelectMission: (missionId: string) => void;
  onSelectWeaponSection?: () => void;
}

const MAP_BLIPS: MapBlip[] = [
  // Los Santos Missions
  {
    id: 'blip-grove-st',
    name: 'Johnson House & Sweet',
    region: 'Los Santos',
    type: 'safehouse',
    coords: { x: 74, y: 76 },
    description: 'The Johnson family residence on Grove Street cul-de-sac. Wardrobe, spray can, and weapon cache upstairs.',
    relatedMissionId: 'in-the-beginning',
    turfOwner: 'Grove Street Families',
  },
  {
    id: 'blip-ryder',
    name: 'Ryder\'s House',
    region: 'Los Santos',
    type: 'mission',
    coords: { x: 73, y: 75 },
    description: 'Lance "Ryder" Wilson\'s house. Starting point for military train robberies and home invasion heists.',
    relatedMissionId: 'ryder',
    turfOwner: 'Grove Street Families',
  },
  {
    id: 'blip-big-smoke',
    name: 'Big Smoke\'s Residence',
    region: 'Los Santos',
    type: 'mission',
    coords: { x: 70, y: 73 },
    description: 'Melvin "Big Smoke" Harris\'s house in Idlewood before moving into his crack palace.',
    relatedMissionId: 'drive-thru',
    turfOwner: 'Ballas',
  },
  {
    id: 'blip-crash',
    name: 'C.R.A.S.H. Police Meet',
    region: 'Los Santos',
    type: 'mission',
    coords: { x: 67, y: 69 },
    description: 'Officer Frank Tenpenny and Pulaski rendezvous at the donut shop in Market.',
    relatedMissionId: 'badlands',
  },
  {
    id: 'blip-cesar',
    name: 'Cesar Vialpando (Varrios Los Aztecas)',
    region: 'Los Santos',
    type: 'mission',
    coords: { x: 68, y: 80 },
    description: 'El Corona cul-de-sac. Home of Cesar and base for lowrider hydraulics competitions.',
    relatedMissionId: 'cesar-vialpando',
  },
  {
    id: 'blip-ammu-ls-market',
    name: 'Ammu-Nation • Market',
    region: 'Los Santos',
    type: 'ammunation',
    coords: { x: 65, y: 70 },
    description: 'Premier downtown gun shop. Features indoor shooting range, body armor, and automatic weapons.',
  },
  {
    id: 'blip-ammu-ls-willowfield',
    name: 'Ammu-Nation • Willowfield',
    region: 'Los Santos',
    type: 'ammunation',
    coords: { x: 73, y: 81 },
    description: 'South Central neighborhood gun shop. High-volume supplier of 9mm handguns and Tec-9s.',
  },
  {
    id: 'blip-loco-low-co',
    name: 'Loco Low Co Mod Shop',
    region: 'Los Santos',
    type: 'modshop',
    coords: { x: 72, y: 80 },
    description: 'Specialist lowrider workshop. Installs hydraulic suspensions, custom paint jobs, and chrome wire wheels.',
  },
  {
    id: 'blip-paynspray-idlewood',
    name: 'Pay \'n\' Spray • Idlewood',
    region: 'Los Santos',
    type: 'spray',
    coords: { x: 71, y: 75 },
    description: 'Resprays vehicles for $100 and completely cancels up to 6 wanted stars.',
  },

  // Countryside & Badlands
  {
    id: 'blip-the-truth-farm',
    name: 'Leafy Hollow (The Truth)',
    region: 'The Badlands',
    type: 'mission',
    coords: { x: 42, y: 70 },
    description: 'Secluded crop farm hidden in the hills of Flint County where The Truth grows clandestine herbs.',
    relatedMissionId: 'are-you-going-to-san-fierro',
  },
  {
    id: 'blip-catalina-cabin',
    name: 'Catalina\'s Hideout (Fern Ridge)',
    region: 'The Badlands',
    type: 'mission',
    coords: { x: 58, y: 55 },
    description: 'Isolated wooden shack in Red County. Base for small town liquor store and bank robberies.',
    relatedMissionId: 'local-liquor-store',
  },
  {
    id: 'blip-mount-chiliad',
    name: 'Mount Chiliad Summit',
    region: 'The Badlands',
    type: 'landmark',
    coords: { x: 26, y: 78 },
    description: 'Highest geographic point in San Andreas (800m elevation). Sniper rifle and parachute spawn point.',
  },

  // San Fierro
  {
    id: 'blip-doherty-garage',
    name: 'Doherty Chop Shop Garage',
    region: 'San Fierro',
    type: 'safehouse',
    coords: { x: 22, y: 52 },
    description: 'Derelict auto repair shop won from Claude Speed in the Red County race. Carl\'s San Fierro headquarters.',
    relatedMissionId: 'wear-flowers-in-your-hair',
  },
  {
    id: 'blip-woozie-sf',
    name: 'Wu Zi Mu (Chinatown)',
    region: 'San Fierro',
    type: 'mission',
    coords: { x: 25, y: 44 },
    description: 'Mountain Cloud Triad headquarters and betting shop in Chinatown.',
    relatedMissionId: 'ran-fa-li',
    turfOwner: 'Mountain Cloud Triad',
  },
  {
    id: 'blip-ammu-sf',
    name: 'Ammu-Nation • Esplanade North',
    region: 'San Fierro',
    type: 'ammunation',
    coords: { x: 24, y: 40 },
    description: 'Supplies SMG MP5s, SPAS-12 combat shotguns, and sniper rifles to waterfront operators.',
  },
  {
    id: 'blip-naval-station',
    name: 'Easter Basin Naval Base',
    region: 'San Fierro',
    type: 'landmark',
    coords: { x: 30, y: 48 },
    description: 'Guarded military amphibious base containing aircraft carrier with Hydra VTOL fighter jets. 5-star trespass zone.',
    relatedMissionId: 'vertical-bird',
  },

  // Desert & Bone County
  {
    id: 'blip-toreno-ranch',
    name: 'Mike Toreno\'s Desert Ranch',
    region: 'The Desert',
    type: 'mission',
    coords: { x: 44, y: 35 },
    description: 'Covert CIA agent headquarters. Spawns heavy miniguns, heat-seeking launchers, and rocket launchers upon mission completion.',
    relatedMissionId: 'interdiction',
  },
  {
    id: 'blip-verdant-meadows',
    name: 'Verdant Meadows Airstrip',
    region: 'The Desert',
    type: 'safehouse',
    coords: { x: 52, y: 28 },
    description: 'Abandoned desert runway purchased for $80,000. Flight school training base and permanent Jetpack hangar.',
    relatedMissionId: 'learning-to-fly',
  },
  {
    id: 'blip-area-69',
    name: 'Area 69 Military Black Site',
    region: 'The Desert',
    type: 'landmark',
    coords: { x: 48, y: 38 },
    description: 'Ultra-classified subterranean government laboratory protected by SAM anti-air missile batteries.',
    relatedMissionId: 'black-project',
  },

  // Las Venturas
  {
    id: 'blip-four-dragons',
    name: 'The Four Dragons Casino',
    region: 'Las Venturas',
    type: 'safehouse',
    coords: { x: 72, y: 34 },
    description: 'Triad luxury casino on The Strip managed by Carl Johnson and Woozie. Planning room for Caligula\'s vault heist.',
    relatedMissionId: 'fender-ketchup',
  },
  {
    id: 'blip-caligulas',
    name: 'Caligula\'s Palace Casino',
    region: 'Las Venturas',
    type: 'mission',
    coords: { x: 74, y: 28 },
    description: 'Mafia-controlled casino run by Salvatore Leone, Sindacco, and Forelli crime families.',
    relatedMissionId: 'breaking-the-bank-at-caligula-s',
    turfOwner: 'Sindacco Family',
  },
  {
    id: 'blip-ammu-lv',
    name: 'Ammu-Nation • Come-A-Lot',
    region: 'Las Venturas',
    type: 'ammunation',
    coords: { x: 76, y: 38 },
    description: 'High-roller armory offering M4 Carbines, satellite charges, and military body armor.',
  },
];

export const SanAndreasRadarMap: React.FC<SanAndreasRadarMapProps> = ({
  missions,
  onSelectMission,
  onSelectWeaponSection,
}) => {
  const [selectedBlip, setSelectedBlip] = useState<MapBlip>(MAP_BLIPS[0]);
  const [activeFilter, setActiveFilter] = useState<'all' | 'mission' | 'ammunation' | 'safehouse' | 'spray'>('all');
  const [showTurfOverlay, setShowTurfOverlay] = useState<boolean>(true);

  // Filter blips
  const filteredBlips = MAP_BLIPS.filter((blip) => {
    if (activeFilter === 'all') return true;
    return blip.type === activeFilter;
  });

  // Calculate distance from Grove Street (74, 76)
  const calculateDistance = (coords: { x: number; y: number }) => {
    const dx = coords.x - 74;
    const dy = coords.y - 76;
    const distUnits = Math.hypot(dx, dy);
    const miles = (distUnits * 0.12).toFixed(1);
    const km = (distUnits * 0.19).toFixed(1);
    return `${miles} mi (${km} km)`;
  };

  return (
    <div id="san-andreas-gps-map-section" className="space-y-6">
      {/* Map Header */}
      <div className="bg-[#0b101c] border border-emerald-900/50 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-xs font-mono font-bold tracking-widest text-emerald-400 uppercase">
                SAN ANDREAS PAUSE MENU GPS RADAR
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-gta-heading text-white tracking-wide mt-1">
              Statewide Tactical Radar & Gang Warfare Intel
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mt-1 leading-relaxed">
              Explore the entire 36-square-kilometer state of San Andreas. Track mission triggers, Ammu-Nation 
              firearm caches, safehouse garages, and live gang warfare territory boundaries.
            </p>
          </div>

          {/* Turf Warfare Breakdown Ticker */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono bg-[#060912] p-3 rounded-xl border border-slate-800">
            <span className="text-slate-400 flex items-center gap-1">
              <Flag className="w-3.5 h-3.5 text-emerald-400" /> Turf Control:
            </span>
            <span className="px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/50 text-emerald-400 font-bold">
              Grove St: 46%
            </span>
            <span className="px-2 py-0.5 rounded bg-purple-950/60 border border-purple-500/50 text-purple-400 font-bold">
              Ballas: 34%
            </span>
            <span className="px-2 py-0.5 rounded bg-amber-950/60 border border-amber-500/50 text-amber-400 font-bold">
              Vagos: 20%
            </span>
          </div>
        </div>

        {/* Filter bar and Turf Toggle */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800/80">
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
            {[
              { id: 'all', label: 'All Intel Blips' },
              { id: 'mission', label: 'Story Missions' },
              { id: 'ammunation', label: 'Ammu-Nation' },
              { id: 'safehouse', label: 'Safehouses' },
              { id: 'spray', label: 'Pay \'n\' Spray' },
            ].map((tab) => (
              <button
                key={tab.id}
                id={`radar-filter-${tab.id}`}
                onClick={() => { setActiveFilter(tab.id as any); playGtaUiSound('select'); }}
                className={`px-3 py-1.5 rounded-lg transition ${
                  activeFilter === tab.id
                    ? 'bg-emerald-600 text-black font-bold'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            id="toggle-turf-overlay-btn"
            onClick={() => { setShowTurfOverlay(!showTurfOverlay); playGtaUiSound('select'); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 transition ${
              showTurfOverlay
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/40'
                : 'bg-slate-800 text-slate-400 hover:text-white border border-slate-700'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            {showTurfOverlay ? 'Gang Turf Overlay: ON' : 'Gang Turf Overlay: OFF'}
          </button>
        </div>
      </div>

      {/* Main Interactive Map & Details Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Vector San Andreas Radar Stage (8 Cols) */}
        <div className="lg:col-span-8 bg-[#070b14] border border-slate-800 rounded-2xl p-4 relative overflow-hidden min-h-[480px] sm:min-h-[580px] shadow-2xl flex flex-col">
          {/* Top GPS Coordinate Readout */}
          <div className="absolute top-3 left-4 right-4 z-10 flex items-center justify-between pointer-events-none text-xs font-mono">
            <span className="text-emerald-400 bg-black/60 px-2 py-1 rounded border border-emerald-900/50">
              TARGET: {selectedBlip.name.toUpperCase()}
            </span>
            <span className="text-slate-400 bg-black/60 px-2 py-1 rounded border border-slate-800">
              GPS: {selectedBlip.coords.x.toFixed(1)}°W, {selectedBlip.coords.y.toFixed(1)}°N
            </span>
          </div>

          {/* SVG Map Canvas */}
          <div className="relative w-full flex-1 mt-6 rounded-xl overflow-hidden bg-[#0a1220] border border-slate-800/80">
            {/* Ambient Water Texture */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#0a1426] via-[#091122] to-[#060c18]" />

            {/* Simulated Geographic Landmasses using SVG */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <defs>
                {/* Los Santos Grass & Concrete */}
                <linearGradient id="land-ls" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1a251c" />
                  <stop offset="100%" stopColor="#25241d" />
                </linearGradient>

                {/* Desert Bone County */}
                <linearGradient id="land-desert" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#36291a" />
                  <stop offset="100%" stopColor="#45311c" />
                </linearGradient>

                {/* Countryside / Mount Chiliad */}
                <linearGradient id="land-mountain" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1c2b1e" />
                  <stop offset="100%" stopColor="#142116" />
                </linearGradient>
              </defs>

              {/* Major Highway Corridors */}
              <path
                d="M 24 45 Q 40 46 54 32 T 74 34 Q 70 54 72 76 Q 60 70 42 70 Q 28 65 24 45"
                fill="none"
                stroke="#334155"
                strokeWidth="1.2"
                strokeDasharray="1.5 1.5"
                opacity="0.6"
              />

              {/* Southwestern Island: San Fierro & Mount Chiliad */}
              <polygon
                points="14,35 34,36 36,60 30,86 16,84 12,65"
                fill="url(#land-mountain)"
                stroke="#1e3224"
                strokeWidth="0.8"
              />

              {/* Central Rural: Red County & Flint County */}
              <polygon
                points="36,60 62,54 66,74 42,75 30,86"
                fill="url(#land-mountain)"
                stroke="#1e3224"
                strokeWidth="0.8"
              />

              {/* Southeastern Island: Los Santos Metropolitan */}
              <polygon
                points="62,54 86,55 90,88 64,88 66,74"
                fill="url(#land-ls)"
                stroke="#2a382d"
                strokeWidth="0.8"
              />

              {/* Northern Island: Bone County Desert & Las Venturas */}
              <polygon
                points="36,20 86,18 88,48 54,48 38,34"
                fill="url(#land-desert)"
                stroke="#4a3721"
                strokeWidth="0.8"
              />

              {/* Gant Bridge (connecting SF to Desert) */}
              <line x1="24" y1="36" x2="36" y2="28" stroke="#ef4444" strokeWidth="1.5" strokeOpacity="0.8" />
              {/* Garver Bridge */}
              <line x1="34" y1="46" x2="48" y2="44" stroke="#e2e8f0" strokeWidth="1.2" strokeOpacity="0.6" />

              {/* Gang Warfare Turf Overlay Polygons */}
              {showTurfOverlay && (
                <>
                  {/* Grove Street Turf (Ganton, East Beach) - Emerald Green */}
                  <polygon
                    points="72,73 78,73 80,82 72,82"
                    fill="#10b981"
                    fillOpacity="0.32"
                    stroke="#10b981"
                    strokeWidth="0.8"
                  />

                  {/* Ballas Turf (Idlewood, Glen Park, Jefferson) - Purple */}
                  <polygon
                    points="68,68 76,68 76,73 68,73"
                    fill="#a855f7"
                    fillOpacity="0.35"
                    stroke="#a855f7"
                    strokeWidth="0.8"
                  />

                  {/* Los Santos Vagos (Las Colinas, Los Flores) - Amber Yellow */}
                  <polygon
                    points="76,60 85,60 86,70 76,70"
                    fill="#f59e0b"
                    fillOpacity="0.32"
                    stroke="#f59e0b"
                    strokeWidth="0.8"
                  />

                  {/* San Fierro Rifa (Garcia) - Cyan */}
                  <polygon
                    points="20,48 26,48 26,56 20,56"
                    fill="#06b6d4"
                    fillOpacity="0.28"
                    stroke="#06b6d4"
                    strokeWidth="0.8"
                  />
                </>
              )}
            </svg>

            {/* Region Labels */}
            <div className="absolute top-8 right-16 pointer-events-none font-gta-heading text-amber-500/70 text-lg sm:text-xl font-bold tracking-widest">
              LAS VENTURAS
            </div>
            <div className="absolute bottom-12 right-12 pointer-events-none font-gta-heading text-emerald-500/70 text-lg sm:text-xl font-bold tracking-widest">
              LOS SANTOS
            </div>
            <div className="absolute top-1/3 left-6 pointer-events-none font-gta-heading text-cyan-400/70 text-lg sm:text-xl font-bold tracking-widest">
              SAN FIERRO
            </div>
            <div className="absolute bottom-16 left-12 pointer-events-none font-mono text-emerald-300/40 text-xs">
              ▲ Mount Chiliad (800m)
            </div>
            <div className="absolute top-1/4 left-1/3 pointer-events-none font-mono text-amber-400/50 text-xs">
              ☢ Area 69 (Restricted)
            </div>

            {/* Interactive Map Blips */}
            {filteredBlips.map((blip) => {
              const isSelected = selectedBlip.id === blip.id;
              let blipColor = 'bg-amber-400 text-black';

              if (blip.type === 'safehouse') blipColor = 'bg-emerald-500 text-black';
              else if (blip.type === 'ammunation') blipColor = 'bg-red-500 text-white';
              else if (blip.type === 'spray') blipColor = 'bg-cyan-400 text-black';
              else if (blip.type === 'modshop') blipColor = 'bg-purple-400 text-black';

              return (
                <button
                  key={blip.id}
                  id={`map-blip-${blip.id}`}
                  onClick={() => { setSelectedBlip(blip); playGtaUiSound('select'); }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 transition-transform duration-200 z-20 group ${
                    isSelected ? 'scale-125 z-30' : 'hover:scale-110'
                  }`}
                  style={{ left: `${blip.coords.x}%`, top: `${blip.coords.y}%` }}
                >
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px] shadow-lg border border-black ${blipColor}`}>
                    {blip.type === 'mission' && '★'}
                    {blip.type === 'safehouse' && '⌂'}
                    {blip.type === 'ammunation' && '✦'}
                    {blip.type === 'spray' && 'S'}
                    {blip.type === 'modshop' && 'M'}
                    {blip.type === 'landmark' && '▲'}
                  </div>

                  {/* Pulsing ring on selected blip */}
                  {isSelected && (
                    <span className="absolute -inset-1.5 rounded-full border-2 border-emerald-400 animate-ping pointer-events-none" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Bottom Map Legend */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Safehouse
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> Story Mission
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500" /> Ammu-Nation
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" /> Pay 'n' Spray
              </span>
            </div>
            <span className="text-slate-500">Scale: 1:50,000</span>
          </div>
        </div>

        {/* Selected Blip Tactical Dossier (4 Cols) */}
        <div className="lg:col-span-4 flex flex-col justify-between bg-[#0b101c] border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-emerald-400 font-bold uppercase tracking-wider">
                {selectedBlip.region} • {selectedBlip.type.toUpperCase()}
              </span>
              <span className="text-slate-400">
                {calculateDistance(selectedBlip.coords)}
              </span>
            </div>

            <h3 className="text-2xl font-bold font-gta-heading text-white tracking-wide mt-1">
              {selectedBlip.name}
            </h3>

            {selectedBlip.turfOwner && (
              <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-xs font-mono">
                <Flag className="w-3.5 h-3.5 text-purple-400" />
                <span className="text-slate-300">Controlling Gang:</span>
                <strong className={selectedBlip.turfOwner.includes('Grove') ? 'text-emerald-400' : 'text-purple-400'}>
                  {selectedBlip.turfOwner}
                </strong>
              </div>
            )}

            <p className="text-xs text-slate-300 mt-3 leading-relaxed">
              {selectedBlip.description}
            </p>

            {/* Ammu-Nation Branch Inventory Preview */}
            {selectedBlip.type === 'ammunation' && (
              <div className="mt-4 p-3 rounded-xl bg-slate-950/80 border border-red-900/40 space-y-2">
                <span className="text-xs font-bold text-red-400 font-mono block">
                  Branch Inventory & Firearms In Stock:
                </span>
                <ul className="text-xs space-y-1 font-mono text-slate-300">
                  <li className="flex justify-between"><span>• 9mm Pistol (17 Rds)</span> <strong className="text-emerald-400">$200</strong></li>
                  <li className="flex justify-between"><span>• Tec-9 Submachine Gun</span> <strong className="text-emerald-400">$300</strong></li>
                  <li className="flex justify-between"><span>• Pump-Action Shotgun</span> <strong className="text-emerald-400">$600</strong></li>
                  <li className="flex justify-between"><span>• Kevlar Body Armor (100 HP)</span> <strong className="text-emerald-400">$200</strong></li>
                </ul>

                {onSelectWeaponSection && (
                  <button
                    id="goto-armory-btn"
                    onClick={() => { onSelectWeaponSection(); playGtaUiSound('select'); }}
                    className="w-full mt-2 py-2 rounded-lg bg-red-600/20 hover:bg-red-600/30 border border-red-500/50 text-red-300 text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition"
                  >
                    <span>Inspect 3D Weapon Models</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                )}
              </div>
            )}

            {/* Story Mission Link */}
            {selectedBlip.relatedMissionId && (
              <div className="mt-4 p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-900/40 space-y-2">
                <span className="text-xs font-bold text-emerald-400 font-mono block">
                  Connected Mission Dossier:
                </span>
                <p className="text-xs text-slate-300 leading-normal">
                  This location serves as the trigger point or key objective for <strong>{selectedBlip.relatedMissionId.replace(/-/g, ' ')}</strong>.
                </p>

                <button
                  id={`view-mission-detail-${selectedBlip.relatedMissionId}`}
                  onClick={() => {
                    if (selectedBlip.relatedMissionId) {
                      onSelectMission(selectedBlip.relatedMissionId);
                      playGtaUiSound('select');
                    }
                  }}
                  className="w-full mt-2 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-black font-bold text-xs font-mono flex items-center justify-center gap-1.5 transition shadow-lg shadow-emerald-900/30"
                >
                  <span>Open Full Mission Walkthrough</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* GPS Quick Coordinates Card */}
          <div className="p-3 bg-[#070b14] rounded-xl border border-slate-800/80 text-[11px] font-mono text-slate-400 space-y-1">
            <div className="flex justify-between">
              <span>Map Coordinates:</span>
              <strong className="text-white">X:{selectedBlip.coords.x * 30} Y:{selectedBlip.coords.y * 30} Z:12.5</strong>
            </div>
            <div className="flex justify-between">
              <span>Grove St Transit Time:</span>
              <strong className="text-emerald-400">~{Math.round(parseInt(calculateDistance(selectedBlip.coords)) * 1.8)} mins (via Sabre)</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
