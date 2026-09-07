import React, { useState, useMemo } from 'react';
import { Mission, Weapon } from '../types';
import { 
  Search, Filter, CheckCircle, MapPin, Award, Crosshair, 
  ChevronRight, Sparkles, Image as ImageIcon, Flame, RotateCcw
} from 'lucide-react';

interface MissionListProps {
  missions: Mission[];
  weapons: Weapon[];
  completedMissionIds: string[];
  onToggleComplete: (missionId: string) => void;
  onSelectMission: (mission: Mission) => void;
  onSelectWeapon: (weaponId: string) => void;
}

export const MissionList: React.FC<MissionListProps> = ({
  missions,
  weapons,
  completedMissionIds,
  onToggleComplete,
  onSelectMission,
  onSelectWeapon,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedAct, setSelectedAct] = useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'pending'>('all');

  const acts = ['All', 'Los Santos', 'The Badlands', 'San Fierro', 'The Desert', 'Las Venturas', 'Return to Los Santos'];
  const difficulties = ['All', 'Easy', 'Medium', 'Hard', 'Extreme'];

  // Filter missions
  const filteredMissions = useMemo(() => {
    return missions.filter((m) => {
      // Act filter
      if (selectedAct !== 'All' && m.act !== selectedAct) return false;

      // Difficulty filter
      if (selectedDifficulty !== 'All' && m.difficulty !== selectedDifficulty) return false;

      // Completion status filter
      const isCompleted = completedMissionIds.includes(m.id);
      if (statusFilter === 'completed' && !isCompleted) return false;
      if (statusFilter === 'pending' && isCompleted) return false;

      // Search query
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesTitle = m.title.toLowerCase().includes(query);
        const matchesGiver = m.giver.toLowerCase().includes(query);
        const matchesLocation = m.location.toLowerCase().includes(query);
        const matchesSummary = m.summary.toLowerCase().includes(query);
        const matchesWeapons = m.recommendedWeapons.some(w => w.toLowerCase().includes(query));
        return matchesTitle || matchesGiver || matchesLocation || matchesSummary || matchesWeapons;
      }

      return true;
    });
  }, [missions, selectedAct, selectedDifficulty, statusFilter, searchQuery, completedMissionIds]);

  const completionPercentage = Math.round((completedMissionIds.length / missions.length) * 100) || 0;

  return (
    <div className="space-y-6">
      {/* Progress & Respect HUD Banner */}
      <div className="bg-gradient-to-r from-[#0d1624] via-[#091f15] to-[#12192b] border border-emerald-900/50 rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-xs font-mono font-bold tracking-widest text-emerald-400 uppercase">
                Grove Street Families • Campaign Progression
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-gta-heading text-white tracking-wide">
              San Andreas Mission Database
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Every critical storyline mission documented with long-form walkthroughs, 
              at least 5 visual captures per mission, weapons analysis, and pro strategies.
            </p>
          </div>

          {/* Stats Badges */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 bg-slate-900/80 p-4 rounded-xl border border-slate-800 backdrop-blur-sm">
            <div>
              <div className="text-[11px] text-slate-400 uppercase font-mono">Missions Cleared</div>
              <div className="text-xl sm:text-2xl font-bold text-white font-gta-menu">
                {completedMissionIds.length} <span className="text-slate-500 text-sm">/ {missions.length}</span>
              </div>
            </div>

            <div className="h-8 w-px bg-slate-800" />

            <div>
              <div className="text-[11px] text-slate-400 uppercase font-mono">Respect Rating</div>
              <div className="text-xl sm:text-2xl font-bold text-emerald-400 font-gta-menu">
                {completionPercentage}%
              </div>
            </div>

            {/* Respect bar */}
            <div className="w-full sm:w-36 pt-1">
              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 transition-all duration-500"
                  style={{ width: `${completionPercentage}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-[#0b0e17] border border-slate-800/80 rounded-xl p-4 space-y-4">
        {/* Search input & status toggle */}
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="search-missions-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by mission title, location, giver, or weapon..."
              className="w-full bg-[#121726] border border-slate-700/80 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 bg-[#121726] p-1 rounded-lg border border-slate-700/80 self-start md:self-auto">
            <button
              id="filter-status-all"
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                statusFilter === 'all'
                  ? 'bg-emerald-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              All ({missions.length})
            </button>
            <button
              id="filter-status-completed"
              onClick={() => setStatusFilter('completed')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1 transition ${
                statusFilter === 'completed'
                  ? 'bg-emerald-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <CheckCircle className="w-3.5 h-3.5" />
              Passed ({completedMissionIds.length})
            </button>
            <button
              id="filter-status-pending"
              onClick={() => setStatusFilter('pending')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                statusFilter === 'pending'
                  ? 'bg-emerald-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Pending ({missions.length - completedMissionIds.length})
            </button>
          </div>
        </div>

        {/* Act / Chapter selector tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          <span className="text-slate-500 font-mono flex items-center gap-1 pl-1 pr-2">
            <Filter className="w-3.5 h-3.5" /> Act:
          </span>
          {acts.map((act) => (
            <button
              key={act}
              id={`filter-act-${act.replace(/\s+/g, '-').toLowerCase()}`}
              onClick={() => setSelectedAct(act)}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap font-medium transition ${
                selectedAct === act
                  ? 'bg-emerald-600 text-black font-bold shadow-md'
                  : 'bg-slate-900/80 text-slate-300 hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {act}
            </button>
          ))}
        </div>

        {/* Difficulty pill filter */}
        <div className="flex items-center gap-2 text-xs pt-1 border-t border-slate-800/60">
          <span className="text-slate-500 font-mono">Difficulty:</span>
          {difficulties.map((diff) => (
            <button
              key={diff}
              id={`filter-diff-${diff.toLowerCase()}`}
              onClick={() => setSelectedDifficulty(diff)}
              className={`px-2.5 py-1 rounded text-xs transition ${
                selectedDifficulty === diff
                  ? 'bg-amber-500 text-black font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {diff}
            </button>
          ))}
          {(selectedAct !== 'All' || selectedDifficulty !== 'All' || searchQuery !== '' || statusFilter !== 'all') && (
            <button
              id="reset-all-filters-btn"
              onClick={() => {
                setSelectedAct('All');
                setSelectedDifficulty('All');
                setSearchQuery('');
                setStatusFilter('all');
              }}
              className="ml-auto text-xs text-amber-400 hover:underline flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" /> Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Missions Grid */}
      {filteredMissions.length === 0 ? (
        <div className="text-center py-16 bg-[#0c101b] border border-slate-800 rounded-2xl p-8">
          <Sparkles className="w-10 h-10 text-slate-500 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-white">No missions matched your criteria</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1">
            Try adjusting your search terms, changing the Act filter, or resetting all search options.
          </p>
          <button
            onClick={() => {
              setSelectedAct('All');
              setSelectedDifficulty('All');
              setSearchQuery('');
              setStatusFilter('all');
            }}
            className="mt-4 px-4 py-2 rounded-lg bg-emerald-600 text-black font-bold text-xs"
          >
            Show All Missions
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredMissions.map((mission) => {
            const isCompleted = completedMissionIds.includes(mission.id);
            return (
              <div
                key={mission.id}
                id={`mission-card-${mission.id}`}
                className={`bg-[#0d121f] border rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-300 group hover:shadow-xl ${
                  isCompleted 
                    ? 'border-emerald-900/50 hover:border-emerald-500/60' 
                    : 'border-slate-800 hover:border-amber-500/50'
                }`}
              >
                {/* Card Top Media Banner */}
                <div 
                  className="h-44 relative overflow-hidden cursor-pointer"
                  onClick={() => onSelectMission(mission)}
                >
                  <img
                    src={mission.images[0]?.url}
                    alt={mission.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d121f] via-transparent to-black/40" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded bg-black/70 backdrop-blur-md text-emerald-400 font-bold text-[11px] uppercase tracking-wide border border-emerald-500/30">
                      {mission.act}
                    </span>

                    <span className="px-2 py-0.5 rounded bg-black/70 backdrop-blur-md text-white font-mono text-[11px] flex items-center gap-1 border border-slate-700">
                      <ImageIcon className="w-3 h-3 text-amber-400" />
                      {mission.images.length} Captures
                    </span>
                  </div>

                  {/* Difficulty Tag */}
                  <div className="absolute bottom-2 left-3">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      mission.difficulty === 'Easy' ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/60' :
                      mission.difficulty === 'Medium' ? 'bg-blue-950/80 text-blue-400 border border-blue-800/60' :
                      mission.difficulty === 'Hard' ? 'bg-amber-950/80 text-amber-400 border border-amber-800/60' :
                      'bg-red-950/80 text-red-400 border border-red-800/60'
                    }`}>
                      {mission.difficulty.toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                      <span className="font-semibold text-emerald-400">{mission.giver}</span>
                      <span className="text-[11px] font-mono text-slate-500 truncate max-w-[140px] text-right">
                        {mission.location.split(',')[0]}
                      </span>
                    </div>

                    <h3 
                      onClick={() => onSelectMission(mission)}
                      className="text-lg font-bold font-gta-menu text-white group-hover:text-emerald-300 transition cursor-pointer"
                    >
                      {mission.title}
                    </h3>

                    <p className="text-xs text-slate-400 line-clamp-2 mt-1.5 leading-relaxed">
                      {mission.summary}
                    </p>
                  </div>

                  {/* Recommended Weapons Chips */}
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1 flex items-center gap-1">
                      <Crosshair className="w-3 h-3 text-emerald-400" /> Recommended Weapons:
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {mission.recommendedWeapons.slice(0, 3).map((wId) => (
                        <button
                          key={wId}
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectWeapon(wId);
                          }}
                          className="px-2 py-0.5 rounded bg-slate-900 hover:bg-emerald-900/60 border border-slate-800 text-[10px] text-slate-300 font-mono hover:text-emerald-300 transition"
                        >
                          {wId.replace(/-/g, ' ').toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Action Footer */}
                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
                    <button
                      id={`card-toggle-complete-${mission.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleComplete(mission.id);
                      }}
                      className={`text-xs font-bold flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg transition ${
                        isCompleted
                          ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/60'
                          : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                      }`}
                    >
                      <CheckCircle className={`w-3.5 h-3.5 ${isCompleted ? 'text-emerald-400' : 'text-slate-600'}`} />
                      {isCompleted ? 'Cleared' : 'Mark Done'}
                    </button>

                    <button
                      id={`open-guide-btn-${mission.id}`}
                      onClick={() => onSelectMission(mission)}
                      className="text-xs font-bold text-slate-200 hover:text-emerald-400 transition flex items-center gap-1"
                    >
                      Full Guide & Photos <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
