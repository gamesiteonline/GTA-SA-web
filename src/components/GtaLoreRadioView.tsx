import React, { useState } from 'react';
import { RADIO_STATIONS } from '../data/missions';
import { 
  Radio, Volume2, Disc, MapPin, Shield, Users, 
  Flame, Skull, Award, CheckCircle, Sparkles, ExternalLink
} from 'lucide-react';

interface GtaLoreRadioViewProps {
  onSelectMissionByAct?: (act: string) => void;
}

export const GtaLoreRadioView: React.FC<GtaLoreRadioViewProps> = ({ onSelectMissionByAct }) => {
  const [activeTab, setActiveTab] = useState<'radio' | 'regions' | 'gangs'>('radio');
  const [activeStation, setActiveStation] = useState<string>('Radio Los Santos');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const stationsList = [
    {
      name: 'Radio Los Santos',
      genre: 'Early 90s West Coast Rap & Gangsta Hip-Hop',
      dj: 'Julio G',
      color: 'from-emerald-950 to-slate-900 border-emerald-600/40',
      badge: 'bg-emerald-600 text-black',
      tracks: [
        '2Pac (feat. Pabu) - "I Don\'t Give a Fuck"',
        'Dr. Dre & Snoop Dogg - "Nuthin\' but a \'G\' Thang"',
        'Dr. Dre & Snoop Dogg - "Fuck wit Dre Day"',
        'Ice Cube - "Check Yo Self"',
        'Ice Cube - "It Was a Good Day"',
        'Eazy-E - "Eazy-Er Said Than Dunn"',
        'The D.O.C. - "It\'s Funky Enough"',
        'Cypress Hill - "How I Could Just Kill a Man"',
      ]
    },
    {
      name: 'K-DST',
      genre: 'Classic Rock & 70s Stadium Anthems ("The Dust")',
      dj: 'Tommy "The Nightmare" Smith (Axl Rose)',
      color: 'from-amber-950 to-slate-900 border-amber-600/40',
      badge: 'bg-amber-500 text-black',
      tracks: [
        'The Who - "Eminent Front"',
        'Boston - "Smokin\'"',
        'Creedence Clearwater Revival - "Green River"',
        'Rod Stewart - "Young Turks"',
        'Lynyrd Skynyrd - "Free Bird"',
        'Toto - "Hold the Line"',
        'Heart - "Barracuda"',
        'Billy Idol - "White Wedding"',
      ]
    },
    {
      name: 'Radio X',
      genre: 'Modern Rock, Grunge & Alternative Metal',
      dj: 'Sage',
      color: 'from-purple-950 to-slate-900 border-purple-600/40',
      badge: 'bg-purple-600 text-white',
      tracks: [
        'Soundgarden - "Rusty Cage"',
        'Guns N\' Roses - "Welcome to the Jungle"',
        'Rage Against the Machine - "Killing in the Name"',
        'Faith No More - "Midlife Crisis"',
        'Stone Temple Pilots - "Plush"',
        'Alice in Chains - "Them Bones"',
        'Depeche Mode - "Personal Jesus"',
      ]
    },
    {
      name: 'Bounce FM',
      genre: 'Funk, Disco, Boogie & Groove',
      dj: 'The Funktipus (George Clinton)',
      color: 'from-cyan-950 to-slate-900 border-cyan-600/40',
      badge: 'bg-cyan-500 text-black',
      tracks: [
        'Rick James - "Cold Blooded"',
        'Kool & the Gang - "Hollywood Swinging"',
        'Ohio Players - "Love Rollercoaster"',
        'The Gap Band - "You Dropped a Bomb on Me"',
        'Zapp - "I Can Make You Dance"',
        'Dazz Band - "Let It Whip"',
      ]
    },
    {
      name: 'Playback FM',
      genre: 'East Coast Golden Age Hip Hop',
      dj: 'Forth Right MC (Chuck D)',
      color: 'from-rose-950 to-slate-900 border-rose-600/40',
      badge: 'bg-rose-600 text-white',
      tracks: [
        'Public Enemy - "Rebel Without a Pause"',
        'Eric B. & Rakim - "I Know You Got Soul"',
        'Rob Base and DJ E-Z Rock - "It Takes Two"',
        'Slick Rick - "Children\'s Story"',
        'Kool G Rap & DJ Polo - "Road to the Riches"',
        'Big Daddy Kane - "Warm It Up, Kane"',
      ]
    },
    {
      name: 'K-Rose',
      genre: 'Country, Bluegrass & Honky-Tonk',
      dj: 'Mary-Beth Maybell',
      color: 'from-yellow-950 to-slate-900 border-yellow-600/40',
      badge: 'bg-yellow-500 text-black',
      tracks: [
        'Willie Nelson - "Crazy"',
        'Patsy Cline - "Three Cigarettes in an Ashtray"',
        'Juice Newton - "Queen of Hearts"',
        'Eddie Rabbitt - "I Love a Rainy Night"',
        'Statler Brothers - "Bed of Rose\'s"',
      ]
    }
  ];

  const regions = [
    {
      name: 'Los Santos',
      realWorld: 'Los Angeles, California',
      description: 'A sun-drenched, palm-lined sprawling metropolis fraught with stark contrast—multi-million-dollar Vinewood movie mansions overlooking the impoverished gang-torn neighborhoods of Ganton and Idlewood.',
      acts: 'Act I & Act VI (Return)',
      landmarks: ['Ganton Grove Street Cul-de-sac', 'Vinewood Sign', 'Mulholland Intersection', 'Los Santos Tower', 'Santa Maria Beach Boardwalk', 'Los Santos International (LSX)'],
      color: 'border-emerald-700/60',
    },
    {
      name: 'The Badlands & Red County',
      realWorld: 'Rural California & Sierra Nevada Foothills',
      description: 'Rugged countryside containing dense pine forests, treacherous mountain passes, and eccentric backwoods inhabitants. Dominated by the colossal snow-capped Mount Chiliad peak.',
      acts: 'Act II (Rural Exile)',
      landmarks: ['Mount Chiliad Summit (800m)', 'Angel Pine Sawmill', 'Palomino Creek Bank', 'Leafy Hollow Farm', 'Fern Ridge Cabin', 'The Panopticon'],
      color: 'border-amber-700/60',
    },
    {
      name: 'San Fierro',
      realWorld: 'San Francisco, California',
      description: 'A foggy, hilly industrial and commercial bay city with cable cars, steep street gradients, iconic suspension bridges, and thriving Chinatown Triad culture.',
      acts: 'Act III (San Fierro Syndicate)',
      landmarks: ['Gant Bridge (Golden Gate)', 'Doherty Vehicle Chop Shop', 'Pier 69 Boardwalk', 'Pleasure Domes Club', 'Chinatown Pagodas', 'Easter Basin Naval Aircraft Carrier'],
      color: 'border-cyan-700/60',
    },
    {
      name: 'The Desert & Bone County',
      realWorld: 'Nevada Mojave Desert & Area 51',
      description: 'Arid desert mesas, abandoned ghost towns, clandestine black-budget military research complexes, and clandestine CIA airfields.',
      acts: 'Act IV (Government Operations)',
      landmarks: ['Area 69 Top Secret Bunker', 'Verdant Meadows Aircraft Boneyard', 'The Big Ear Radio Satellite Array', 'El Castillo del Diablo', 'Sherman Dam Reservoir'],
      color: 'border-yellow-700/60',
    },
    {
      name: 'Las Venturas',
      realWorld: 'Las Vegas, Nevada',
      description: 'A dazzling neon oasis surrounded by harsh desert. Home to immense replica hotel-casinos, high-stakes sports gambling, and bitter mafia turf wars.',
      acts: 'Act V (The Strip & Casino Heist)',
      landmarks: ['The Strip (Las Venturas Blvd)', 'The Four Dragons Casino', 'Caligula\'s Palace', 'Come-A-Lot Camelot Castle', 'Hunter Quarry', 'Pilson Intersection'],
      color: 'border-purple-700/60',
    }
  ];

  const gangs = [
    {
      name: 'Grove Street Families',
      color: 'text-emerald-400',
      bg: 'bg-emerald-950/40 border-emerald-500/50',
      territory: 'Ganton, Playa del Seville, Temple, Santa Maria Beach',
      leaders: 'Sweet Johnson, Carl "CJ" Johnson',
      lore: 'The protagonists\' neighborhood gang. Anti-narcotics traditionalists who wear green. Suffered fragmentation and defeat until Carl reunited the families.'
    },
    {
      name: 'Ballas (Rollin\' Heights, Front Yard, Kilo Tray)',
      color: 'text-purple-400',
      bg: 'bg-purple-950/40 border-purple-500/50',
      territory: 'Idlewood, East Los Santos, Glen Park, Jefferson',
      leaders: 'Kane, Little Weasel (backed by Big Smoke & Ryder)',
      lore: 'Grove Street\'s blood rivals. Clad in purple. Controlled the Los Santos crack trade under secret pacts with C.R.A.S.H. and the Russian Mafia.'
    },
    {
      name: 'Los Santos Vagos',
      color: 'text-yellow-400',
      bg: 'bg-yellow-950/40 border-yellow-500/50',
      territory: 'Los Flores, Las Colinas, East Beach',
      leaders: 'Big Poppa',
      lore: 'Major Hispanic gang dressed in yellow bandanas. Bitter enemies of Varrios Los Aztecas; armed with heavy rifles and involved in transnational drug cartels.'
    },
    {
      name: 'Mountain Cloud Triad',
      color: 'text-cyan-400',
      bg: 'bg-cyan-950/40 border-cyan-500/50',
      territory: 'Chinatown (San Fierro), The Four Dragons (Las Venturas)',
      leaders: 'Wu Zi Mu ("Woozie"), Ran Fa Li',
      lore: 'Disciplined, honorable Chinese syndicate. Formed an unbreakable alliance with CJ to defeat the Da Nang Boys and conquer the Las Venturas casino strip.'
    },
    {
      name: 'C.R.A.S.H. (Community Resources Against Street Hoodlums)',
      color: 'text-blue-400',
      bg: 'bg-blue-950/40 border-blue-500/50',
      territory: 'All Los Santos Police Departments, San Andreas Jurisdiction',
      leaders: 'Officers Frank Tenpenny, Eddie Pulaski, Jimmy Hernandez',
      lore: 'Rogue corrupt police unit that extorted gang leaders, framed whistleblowers, and funneled street narcotics to line their personal pockets.'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Subnav Tabs */}
      <div className="flex items-center gap-2 bg-[#090d16] p-2 rounded-xl border border-slate-800">
        <button
          id="lore-tab-radio"
          onClick={() => setActiveTab('radio')}
          className={`px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-2 ${
            activeTab === 'radio'
              ? 'bg-emerald-600 text-black shadow font-bold'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Radio className="w-4 h-4" />
          San Andreas Radio Tuner
        </button>

        <button
          id="lore-tab-regions"
          onClick={() => setActiveTab('regions')}
          className={`px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-2 ${
            activeTab === 'regions'
              ? 'bg-emerald-600 text-black shadow font-bold'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <MapPin className="w-4 h-4" />
          The Three Cities & Wilderness
        </button>

        <button
          id="lore-tab-gangs"
          onClick={() => setActiveTab('gangs')}
          className={`px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-2 ${
            activeTab === 'gangs'
              ? 'bg-emerald-600 text-black shadow font-bold'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Skull className="w-4 h-4" />
          Factions & Gang Syndicate Lore
        </button>
      </div>

      {/* TAB 1: RADIO TUNER */}
      {activeTab === 'radio' && (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-[#0d1624] via-[#091a13] to-[#12192b] border border-emerald-900/50 rounded-2xl p-6 shadow-xl">
            <div className="flex items-center gap-2">
              <Disc className="w-5 h-5 text-emerald-400 animate-spin" />
              <h2 className="text-2xl sm:text-3xl font-bold font-gta-heading text-white">
                San Andreas In-Vehicle Sound System
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mt-1 leading-relaxed">
              Grand Theft Auto: San Andreas featured 11 authentic radio stations loaded with over 150 licensed 
              anthems capturing the definitive cultural soundtrack of 1992 California.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {stationsList.map((station) => (
              <div
                key={station.name}
                id={`station-card-${station.name.replace(/\s+/g, '-').toLowerCase()}`}
                className={`bg-gradient-to-b ${station.color} border rounded-xl p-5 shadow-lg flex flex-col justify-between space-y-4`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`px-2.5 py-0.5 rounded text-[11px] font-bold uppercase font-mono ${station.badge}`}>
                      {station.name}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">DJ: {station.dj}</span>
                  </div>

                  <h3 className="text-lg font-bold text-white font-gta-menu tracking-wide mt-1">
                    {station.genre}
                  </h3>

                  <div className="mt-4 space-y-1.5 border-t border-slate-800/80 pt-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Iconic Broadcast Tracks:
                    </span>
                    <ul className="space-y-1 text-xs text-slate-300">
                      {station.tracks.map((track, i) => (
                        <li key={i} className="flex items-center gap-1.5 truncate">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                          <span className="truncate">{track}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      setActiveStation(station.name);
                      setIsPlaying(true);
                    }}
                    className="w-full py-1.5 rounded-lg bg-slate-900/90 hover:bg-emerald-600 hover:text-black transition text-xs font-semibold text-slate-200 flex items-center justify-center gap-1.5"
                  >
                    <Radio className="w-3.5 h-3.5" />
                    Tune Radio Dial
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: REGIONAL GEOGRAPHY & CITIES */}
      {activeTab === 'regions' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {regions.map((region) => (
              <div
                key={region.name}
                className={`bg-[#0d121f] border ${region.color} rounded-2xl p-6 shadow-xl space-y-4`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider font-mono">
                      State Territory
                    </span>
                    <h3 className="text-2xl font-bold font-gta-heading text-white tracking-wide mt-0.5">
                      {region.name}
                    </h3>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-xs font-mono text-amber-400 font-bold">
                    {region.acts}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {region.description}
                </p>

                <div className="pt-2 border-t border-slate-800">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2 font-mono">
                    Essential Key Landmarks & Spawns:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {region.landmarks.map((mark, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded bg-slate-900/80 border border-slate-800 text-xs text-slate-300 font-mono"
                      >
                        {mark}
                      </span>
                    ))}
                  </div>
                </div>

                {onSelectMissionByAct && (
                  <button
                    onClick={() => onSelectMissionByAct(region.name.includes('Los Santos') ? 'Los Santos' : region.name.includes('San Fierro') ? 'San Fierro' : region.name.includes('Desert') ? 'The Desert' : region.name.includes('Venturas') ? 'Las Venturas' : 'The Badlands')}
                    className="w-full py-2 rounded-lg bg-emerald-600/20 hover:bg-emerald-600 text-emerald-400 hover:text-black font-semibold text-xs transition"
                  >
                    View All {region.name} Missions
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: GANGS & FACTIONS */}
      {activeTab === 'gangs' && (
        <div className="space-y-4">
          {gangs.map((gang) => (
            <div
              key={gang.name}
              className={`p-5 rounded-xl border ${gang.bg} flex flex-col md:flex-row gap-5 items-start justify-between shadow-lg`}
            >
              <div className="space-y-1.5 max-w-2xl">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  <h3 className={`text-xl font-bold font-gta-menu tracking-wide ${gang.color}`}>
                    {gang.name}
                  </h3>
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {gang.lore}
                </p>
                <div className="text-xs text-slate-400 pt-1">
                  <span className="font-bold text-slate-300">Stronghold Turf: </span>
                  {gang.territory}
                </div>
              </div>

              <div className="w-full md:w-56 bg-black/40 p-3 rounded-lg border border-slate-800/80 text-xs space-y-1">
                <span className="text-slate-400 font-mono block text-[10px] uppercase">Command Hierarchy</span>
                <p className="text-white font-semibold font-mono">{gang.leaders}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
