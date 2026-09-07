import React, { useState } from 'react';
import { Mission, Weapon } from '../types';
import { 
  X, CheckCircle, MapPin, Award, DollarSign, Crosshair, 
  AlertTriangle, Lightbulb, ChevronLeft, ChevronRight, 
  Maximize2, Volume2, Shield, Calendar
} from 'lucide-react';

interface MissionDetailModalProps {
  mission: Mission;
  allWeapons: Weapon[];
  isCompleted: boolean;
  onToggleComplete: (missionId: string) => void;
  onClose: () => void;
  onSelectWeapon: (weaponId: string) => void;
  onNavigateMission: (direction: 'prev' | 'next') => void;
}

export const MissionDetailModal: React.FC<MissionDetailModalProps> = ({
  mission,
  allWeapons,
  isCompleted,
  onToggleComplete,
  onClose,
  onSelectWeapon,
  onNavigateMission,
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'walkthrough' | 'gallery' | 'tactics' | 'lore'>('walkthrough');

  // Filter recommended weapons
  const recommendedWeaponObjects = allWeapons.filter(w => 
    mission.recommendedWeapons.includes(w.id)
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      {/* Modal Dialog Box */}
      <div 
        id="mission-modal-container" 
        className="bg-[#0b0f19] border border-emerald-900/60 w-full max-w-5xl rounded-2xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden my-auto text-slate-100 relative"
      >
        {/* Top Header Banner with GTA aesthetic */}
        <div className="bg-gradient-to-r from-[#07120a] via-[#0d1c15] to-[#0e1628] border-b border-emerald-800/40 px-6 py-4 flex items-center justify-between relative">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-950 border border-emerald-500/50 flex items-center justify-center text-emerald-400 font-bold font-gta-menu text-lg shadow-lg">
              SA
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 uppercase tracking-wider">
                  {mission.act}
                </span>
                <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-amber-500" />
                  {mission.location}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-gta-menu text-white tracking-wide mt-0.5">
                {mission.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Mission complete toggle */}
            <button
              id="modal-toggle-complete-btn"
              onClick={() => onToggleComplete(mission.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all shadow-md ${
                isCompleted 
                  ? 'bg-emerald-600 text-white shadow-emerald-900/40' 
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
              }`}
            >
              <CheckCircle className={`w-4 h-4 ${isCompleted ? 'text-white' : 'text-slate-400'}`} />
              {isCompleted ? 'COMPLETED' : 'MARK COMPLETE'}
            </button>

            {/* Navigation arrows */}
            <div className="hidden sm:flex items-center gap-1 bg-slate-900/80 p-1 rounded-lg border border-slate-800">
              <button
                id="modal-prev-mission-btn"
                onClick={() => onNavigateMission('prev')}
                className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition"
                title="Previous Mission"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                id="modal-next-mission-btn"
                onClick={() => onNavigateMission('next')}
                className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition"
                title="Next Mission"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Close button */}
            <button
              id="close-mission-modal-btn"
              onClick={onClose}
              className="p-2 rounded-lg bg-slate-800/80 hover:bg-red-600/80 text-slate-300 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-[#090d16] border-b border-slate-800/80 px-6 py-2.5 flex items-center justify-between overflow-x-auto">
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              id="tab-walkthrough-btn"
              onClick={() => setActiveTab('walkthrough')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                activeTab === 'walkthrough'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              Full Walkthrough & Objectives
            </button>
            <button
              id="tab-gallery-btn"
              onClick={() => setActiveTab('gallery')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 transition-all ${
                activeTab === 'gallery'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              Mission Visual Captures ({mission.images.length})
            </button>
            <button
              id="tab-tactics-btn"
              onClick={() => setActiveTab('tactics')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                activeTab === 'tactics'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              Weapons & Pro Strategy
            </button>
            <button
              id="tab-lore-btn"
              onClick={() => setActiveTab('lore')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                activeTab === 'lore'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              1992 Lore & Dialogue
            </button>
          </div>

          <div className="text-xs font-mono text-amber-400 hidden md:block">
            Difficulty: <span className="font-bold text-white">{mission.difficulty.toUpperCase()}</span>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">

          {/* Quick Summary Banner */}
          <div className="bg-[#101524] border border-slate-800 rounded-xl p-5 shadow-lg flex flex-col md:flex-row gap-6 items-start">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  Mission Giver:
                </span>
                <span className="text-sm font-bold text-white bg-slate-800/80 px-2.5 py-0.5 rounded border border-slate-700">
                  {mission.giver}
                </span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {mission.summary}
              </p>
            </div>

            {/* Mission Rewards Box */}
            <div className="w-full md:w-64 bg-[#090d16] border border-emerald-900/40 rounded-lg p-4 space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-emerald-400" />
                Mission Rewards
              </h4>
              <div className="space-y-1.5 text-xs">
                {mission.reward.cash !== undefined && (
                  <div className="flex justify-between items-center text-slate-300">
                    <span>Cash Reward:</span>
                    <span className="text-emerald-400 font-mono font-bold">
                      ${mission.reward.cash.toLocaleString()}
                    </span>
                  </div>
                )}
                {mission.reward.respect && (
                  <div className="flex justify-between items-center text-slate-300">
                    <span>Respect Boost:</span>
                    <span className="text-amber-400 font-bold">{mission.reward.respect}</span>
                  </div>
                )}
                {mission.reward.unlocks && (
                  <div className="pt-1.5 border-t border-slate-800 text-[11px] text-slate-400">
                    <span className="font-bold text-slate-300">Unlocks: </span>
                    {mission.reward.unlocks.join(', ')}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* TAB 1: WALKTHROUGH & OBJECTIVES */}
          {activeTab === 'walkthrough' && (
            <div className="space-y-6">
              {/* Featured Key Image Banner */}
              <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-slate-900 h-64 sm:h-80 group">
                <img 
                  src={mission.images[activeImageIndex]?.url} 
                  alt={mission.images[activeImageIndex]?.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                
                <div className="absolute top-3 right-3 flex items-center gap-2">
                  <button
                    id="open-lightbox-btn"
                    onClick={() => setIsLightboxOpen(true)}
                    className="p-2 rounded-lg bg-black/70 hover:bg-black text-white backdrop-blur-md transition flex items-center gap-1 text-xs"
                  >
                    <Maximize2 className="w-4 h-4" />
                    Fullscreen
                  </button>
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <span className="px-2 py-0.5 rounded bg-emerald-600 text-black font-bold text-xs uppercase tracking-wider">
                    {mission.images[activeImageIndex]?.tag}
                  </span>
                  <p className="text-base sm:text-lg font-bold text-white mt-1">
                    {mission.images[activeImageIndex]?.caption}
                  </p>
                  <p className="text-xs text-slate-300 mt-0.5 line-clamp-1">
                    {mission.images[activeImageIndex]?.description}
                  </p>
                </div>
              </div>

              {/* 5-Image Thumbnail Bar */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Mission Visual Archives (Select to preview)
                  </span>
                  <span className="text-xs text-slate-500 font-mono">
                    Image {activeImageIndex + 1} of {mission.images.length}
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {mission.images.map((img, idx) => (
                    <button
                      key={idx}
                      id={`walkthrough-img-thumb-${idx}`}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative rounded-lg overflow-hidden h-16 sm:h-20 border-2 transition ${
                        activeImageIndex === idx 
                          ? 'border-emerald-500 scale-[1.02] shadow-lg shadow-emerald-950' 
                          : 'border-slate-800 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img.url} alt={img.caption} className="w-full h-full object-cover" loading="lazy" />
                      <span className="absolute bottom-1 right-1 text-[9px] bg-black/80 px-1 rounded text-white font-mono">
                        #{idx + 1}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Key Objectives Checklist */}
              <div className="bg-[#0e1424] border border-slate-800 rounded-xl p-5">
                <h3 className="text-base font-bold font-gta-menu text-emerald-400 tracking-wide uppercase mb-3 flex items-center gap-2">
                  <Crosshair className="w-4 h-4 text-emerald-400" />
                  Primary Mission Objectives
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {mission.keyObjectives.map((obj, i) => (
                    <div key={i} className="flex items-start gap-2.5 p-2.5 bg-slate-900/60 rounded-lg border border-slate-800/80 text-xs text-slate-200">
                      <span className="w-5 h-5 rounded-full bg-emerald-900/60 text-emerald-400 flex items-center justify-center font-mono font-bold flex-shrink-0 text-[11px]">
                        {i + 1}
                      </span>
                      <span>{obj}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step-by-Step Walkthrough */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold font-gta-menu text-white tracking-wide uppercase flex items-center gap-2">
                  Chronological Mission Walkthrough
                </h3>
                <div className="space-y-3">
                  {mission.walkthroughSteps.map((step) => (
                    <div 
                      key={step.stepNumber} 
                      className="bg-[#0d121f] border border-slate-800/80 rounded-xl p-4.5 space-y-2 hover:border-slate-700 transition"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="px-2 py-0.5 rounded bg-emerald-500 text-black font-bold text-xs font-mono">
                          STEP {step.stepNumber}
                        </span>
                        <h4 className="text-base font-bold text-white">{step.title}</h4>
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed pl-1">
                        {step.detail}
                      </p>

                      {step.warning && (
                        <div className="flex items-start gap-2 p-2.5 bg-red-950/30 border border-red-900/50 rounded-lg text-xs text-red-300 mt-2">
                          <AlertTriangle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                          <span><strong>Warning:</strong> {step.warning}</span>
                        </div>
                      )}

                      {step.tacticalTip && (
                        <div className="flex items-start gap-2 p-2.5 bg-amber-950/30 border border-amber-900/50 rounded-lg text-xs text-amber-300 mt-2">
                          <Lightbulb className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                          <span><strong>Tactical Tip:</strong> {step.tacticalTip}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: COMPLETE 5+ VISUAL GALLERY */}
          {activeTab === 'gallery' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold font-gta-menu text-white tracking-wide uppercase">
                    High-Resolution Capture Gallery
                  </h3>
                  <p className="text-xs text-slate-400">
                    Exhaustive visual documentation displaying key mission beats, combat scenarios, and geographical targets.
                  </p>
                </div>
                <span className="text-xs font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800/50 px-2.5 py-1 rounded">
                  {mission.images.length} Captures Available
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {mission.images.map((img, idx) => (
                  <div 
                    key={idx}
                    className="bg-[#0e1424] border border-slate-800 rounded-xl overflow-hidden flex flex-col group shadow-lg"
                  >
                    <div 
                      className="h-56 relative overflow-hidden cursor-pointer"
                      onClick={() => {
                        setActiveImageIndex(idx);
                        setIsLightboxOpen(true);
                      }}
                    >
                      <img 
                        src={img.url} 
                        alt={img.caption} 
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500" 
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                        <span className="px-3 py-1.5 rounded-lg bg-black/80 text-white text-xs font-semibold backdrop-blur-sm flex items-center gap-1.5">
                          <Maximize2 className="w-3.5 h-3.5" /> Expand in Fullscreen
                        </span>
                      </div>
                      <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-emerald-600 text-black font-bold text-[11px] uppercase tracking-wide">
                        {img.tag}
                      </span>
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="text-sm font-bold text-white mb-1">{img.caption}</h4>
                        <p className="text-xs text-slate-400 leading-relaxed">{img.description}</p>
                      </div>
                      <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                        <span>GTA SA ARCHIVE • CAPTURE {idx + 1}</span>
                        <button
                          onClick={() => {
                            setActiveImageIndex(idx);
                            setIsLightboxOpen(true);
                          }}
                          className="text-emerald-400 hover:underline"
                        >
                          View Full Size
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: WEAPONS & PRO STRATEGY */}
          {activeTab === 'tactics' && (
            <div className="space-y-6">
              {/* Recommended Weapons Section */}
              <div className="bg-[#0e1424] border border-slate-800 rounded-xl p-5">
                <h3 className="text-base font-bold font-gta-menu text-white tracking-wide uppercase mb-3 flex items-center gap-2">
                  <Crosshair className="w-4 h-4 text-emerald-400" />
                  Recommended Firepower for this Mission
                </h3>
                <p className="text-xs text-slate-400 mb-4">
                  Select any weapon below to inspect its ballistic statistics, hitman skill perks, and interactive 3D model.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {recommendedWeaponObjects.map((wpn) => (
                    <div 
                      key={wpn.id}
                      className="bg-slate-900/80 border border-slate-800 hover:border-emerald-500/60 rounded-lg p-3.5 flex flex-col justify-between transition group"
                    >
                      <div>
                        <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1 font-mono">
                          <span>SLOT {wpn.slot}</span>
                          <span className="text-emerald-400">{wpn.category}</span>
                        </div>
                        <h4 className="text-base font-bold text-white group-hover:text-emerald-300 transition">
                          {wpn.name}
                        </h4>
                        <p className="text-xs text-slate-400 line-clamp-2 mt-1">
                          {wpn.description}
                        </p>
                      </div>

                      <button
                        id={`inspect-weapon-${wpn.id}`}
                        onClick={() => {
                          onClose();
                          onSelectWeapon(wpn.id);
                        }}
                        className="mt-3 w-full py-1.5 rounded bg-emerald-600/20 hover:bg-emerald-600 text-emerald-400 hover:text-black font-semibold text-xs transition flex items-center justify-center gap-1.5"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        Inspect in 3D Armory
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pro Tips & Speedrun Shortcuts */}
              <div className="bg-[#0d121f] border border-slate-800 rounded-xl p-5">
                <h3 className="text-base font-bold font-gta-menu text-amber-400 tracking-wide uppercase mb-3 flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-amber-400" />
                  Veteran Pro Tips & Speedrun Shortcuts
                </h3>
                <div className="space-y-2.5">
                  {mission.proTips.map((tip, i) => (
                    <div key={i} className="flex items-start gap-2.5 p-3 bg-amber-950/20 border border-amber-900/40 rounded-lg text-xs text-amber-200">
                      <span className="text-amber-400 font-bold font-mono">#{i + 1}</span>
                      <p className="leading-relaxed">{tip}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Fail Conditions Warning */}
              <div className="bg-[#120e18] border border-red-950 rounded-xl p-5">
                <h3 className="text-base font-bold font-gta-menu text-red-400 tracking-wide uppercase mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-400" />
                  Mission Failure Triggers
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {mission.failConditions.map((fail, i) => (
                    <div key={i} className="flex items-center gap-2 p-2.5 bg-red-950/30 rounded-lg text-xs text-red-300 border border-red-900/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                      <span>{fail}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: 1992 LORE & DIALOGUE */}
          {activeTab === 'lore' && (
            <div className="space-y-6">
              {/* Iconic Dialogue Banner */}
              <div className="p-5 bg-gradient-to-r from-emerald-950/40 via-[#0d1829] to-slate-900 border border-emerald-800/40 rounded-xl shadow-lg relative overflow-hidden">
                <div className="flex items-start gap-3">
                  <Volume2 className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-1" />
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">
                      Iconic Cutscene Dialogue: {mission.dialogueQuote.speaker}
                    </span>
                    <blockquote className="text-lg sm:text-xl font-bold font-gta-heading text-white italic tracking-wide mt-1">
                      "{mission.dialogueQuote.text}"
                    </blockquote>
                  </div>
                </div>
              </div>

              {/* In-depth Narrative Lore */}
              <div className="bg-[#0e1424] border border-slate-800 rounded-xl p-5 space-y-3">
                <h3 className="text-base font-bold font-gta-menu text-white tracking-wide uppercase flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-emerald-400" />
                  1992 Historical & Narrative Context
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {mission.backgroundLore}
                </p>
              </div>

              {/* Faction & City Profile */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-900/70 border border-slate-800 rounded-xl">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Regional Theatre
                  </span>
                  <h4 className="text-lg font-bold text-emerald-400 font-gta-menu mt-1">
                    {mission.act.toUpperCase()}
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Setting: {mission.location}. Reflects the distinct social landscape, law enforcement presence, and gang balance of this chapter.
                  </p>
                </div>

                <div className="p-4 bg-slate-900/70 border border-slate-800 rounded-xl">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Grove Street Standing
                  </span>
                  <h4 className="text-lg font-bold text-amber-400 font-gta-menu mt-1">
                    {mission.reward.respect || 'Narrative Progress'}
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Completing this mission increases CJ\'s authority among gang lieutenants and unlocks further city infrastructure.
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Bottom Footer */}
        <div className="bg-[#090d16] border-t border-slate-800 px-6 py-3 flex items-center justify-between text-xs text-slate-400">
          <div>
            <span className="text-slate-500 font-mono">STATUS: </span>
            <span className={isCompleted ? 'text-emerald-400 font-bold' : 'text-amber-400'}>
              {isCompleted ? 'MISSION PASSED (+ RESPECT)' : 'PENDING OBJECTIVE'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="footer-close-btn"
              onClick={onClose}
              className="px-4 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold transition"
            >
              Close Guide
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox for the 5+ Mission Images */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-60 bg-black/95 flex flex-col items-center justify-center p-4">
          <button
            id="close-lightbox-btn"
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-white hover:bg-slate-700 transition"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="max-w-5xl w-full flex flex-col items-center">
            <div className="relative w-full max-h-[75vh] flex items-center justify-center">
              <img 
                src={mission.images[activeImageIndex]?.url} 
                alt={mission.images[activeImageIndex]?.caption}
                className="max-h-[75vh] w-auto object-contain rounded-lg shadow-2xl border border-slate-800"
              />

              {/* Prev / Next within Lightbox */}
              <button
                id="lightbox-prev-btn"
                onClick={() => setActiveImageIndex((prev) => (prev > 0 ? prev - 1 : mission.images.length - 1))}
                className="absolute left-2 p-3 rounded-full bg-black/70 hover:bg-black text-white transition backdrop-blur-sm"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                id="lightbox-next-btn"
                onClick={() => setActiveImageIndex((prev) => (prev < mission.images.length - 1 ? prev + 1 : 0))}
                className="absolute right-2 p-3 rounded-full bg-black/70 hover:bg-black text-white transition backdrop-blur-sm"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            <div className="mt-4 text-center text-slate-200">
              <span className="px-2.5 py-0.5 rounded bg-emerald-600 text-black font-bold text-xs uppercase tracking-wider">
                {mission.images[activeImageIndex]?.tag} • Capture {activeImageIndex + 1} of {mission.images.length}
              </span>
              <h3 className="text-xl font-bold mt-1 text-white">
                {mission.images[activeImageIndex]?.caption}
              </h3>
              <p className="text-sm text-slate-400 max-w-2xl mx-auto mt-1">
                {mission.images[activeImageIndex]?.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
