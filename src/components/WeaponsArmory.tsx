import React, { useState } from 'react';
import { Weapon, WeaponCategory } from '../types';
import { WeaponViewer3D } from './WeaponViewer3D';
import { 
  Crosshair, ShieldAlert, Sparkles, Filter, Check, 
  MapPin, Award, Layers, Zap, ExternalLink
} from 'lucide-react';

interface WeaponsArmoryProps {
  weapons: Weapon[];
  selectedWeaponId: string;
  onSelectWeapon: (weaponId: string) => void;
  onSelectMission: (missionId: string) => void;
}

export const WeaponsArmory: React.FC<WeaponsArmoryProps> = ({
  weapons,
  selectedWeaponId,
  onSelectWeapon,
  onSelectMission,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories: string[] = [
    'All',
    'Handguns',
    'Shotguns',
    'Submachine Guns',
    'Assault Rifles',
    'Rifles',
    'Heavy',
    'Melee',
    'Thrown',
    'Special / Equipment',
  ];

  // Current active weapon
  const currentWeapon = weapons.find((w) => w.id === selectedWeaponId) || weapons[0];

  // Filtered weapons
  const filteredWeapons = weapons.filter((w) => {
    if (selectedCategory === 'All') return true;
    return w.category === selectedCategory;
  });

  return (
    <div id="weapons-armory-section" className="space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#0d1624] via-[#10221a] to-[#161c2e] border border-emerald-900/50 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-xs font-mono font-bold tracking-widest text-emerald-400 uppercase">
                San Andreas Ammu-Nation & Black Market
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-gta-heading text-white tracking-wide mt-1">
              Ballistic Arsenal & Interactive 3D Armory
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mt-1 leading-relaxed">
              Examine full three-dimensional models of every firearm, heavy ordnance, and specialized equipment 
              available across San Andreas. Rotate 360°, inspect wireframes, test recoil, and check mission synergies.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono bg-slate-900/80 px-4 py-2 rounded-xl border border-slate-800 text-slate-300 self-start md:self-auto">
            <Zap className="w-4 h-4 text-amber-400" />
            <span>Dual-Wielding Unlocks at <strong className="text-emerald-400">Hitman Rank</strong></span>
          </div>
        </div>
      </div>

      {/* Featured 3D Interactive Viewer Component */}
      <WeaponViewer3D weapon={currentWeapon} onSelectMission={onSelectMission} />

      {/* Category Tabs */}
      <div className="bg-[#0b0e17] border border-slate-800 rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 font-mono">
            <Filter className="w-3.5 h-3.5 text-emerald-400" /> Select Weapon Category
          </span>
          <span className="text-xs font-mono text-slate-500">
            {filteredWeapons.length} Models Available
          </span>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`armory-category-${cat.replace(/\s+/g, '-').toLowerCase()}`}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap font-medium transition ${
                selectedCategory === cat
                  ? 'bg-emerald-600 text-black font-bold shadow-md'
                  : 'bg-slate-900/80 text-slate-300 hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Weapons Grid Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredWeapons.map((wpn) => {
          const isSelected = wpn.id === currentWeapon.id;
          return (
            <div
              key={wpn.id}
              id={`weapon-card-${wpn.id}`}
              onClick={() => {
                onSelectWeapon(wpn.id);
                // Scroll smoothly to 3D viewer if needed
                const el = document.getElementById('weapon-3d-viewer-container');
                el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
              className={`bg-[#0d121f] border rounded-xl p-4 flex flex-col justify-between cursor-pointer transition-all group ${
                isSelected
                  ? 'border-emerald-500 shadow-lg shadow-emerald-950/60 bg-gradient-to-b from-[#101928] to-[#0d1422]'
                  : 'border-slate-800 hover:border-slate-700 hover:bg-[#0f1524]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 mb-1">
                  <span>SLOT {wpn.slot}</span>
                  <span className={isSelected ? 'text-emerald-400 font-bold' : 'text-slate-400'}>
                    {wpn.category}
                  </span>
                </div>

                <h3 className={`text-base font-bold font-gta-menu tracking-wide transition ${
                  isSelected ? 'text-emerald-300' : 'text-white group-hover:text-emerald-400'
                }`}>
                  {wpn.name}
                </h3>

                <p className="text-[11px] text-amber-400/90 font-mono mt-0.5 line-clamp-1">
                  {wpn.realLifeCounterpart}
                </p>

                <p className="text-xs text-slate-400 line-clamp-2 mt-2 leading-relaxed">
                  {wpn.description}
                </p>
              </div>

              {/* Quick Stat Bars */}
              <div className="mt-4 pt-3 border-t border-slate-800/80 space-y-1.5">
                <div>
                  <div className="flex justify-between text-[10px] text-slate-400 mb-0.5">
                    <span>Lethality</span>
                    <span className="font-mono text-emerald-400 font-bold">{wpn.stats.damage}%</span>
                  </div>
                  <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500" style={{ width: `${wpn.stats.damage}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[10px] text-slate-400 mb-0.5">
                    <span>Fire Rate</span>
                    <span className="font-mono text-amber-400 font-bold">{wpn.stats.fireRate}%</span>
                  </div>
                  <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500" style={{ width: `${wpn.stats.fireRate}%` }} />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1.5 text-[11px]">
                  <span className="text-slate-500 font-mono">Capacity:</span>
                  <span className="text-white font-mono font-bold">{wpn.stats.clipSize} rounds</span>
                </div>

                {wpn.dualWieldable && (
                  <div className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1 pt-0.5">
                    <Check className="w-3 h-3" /> Hitman Dual-Wield Capable
                  </div>
                )}
              </div>

              {/* Action button */}
              <div className="mt-3">
                <span className={`w-full py-1.5 rounded text-xs font-semibold flex items-center justify-center gap-1 transition ${
                  isSelected 
                    ? 'bg-emerald-600 text-black font-bold' 
                    : 'bg-slate-900 text-slate-300 group-hover:bg-slate-800'
                }`}>
                  <Crosshair className="w-3.5 h-3.5" />
                  {isSelected ? 'Currently Viewing in 3D' : 'Inspect in 3D'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
