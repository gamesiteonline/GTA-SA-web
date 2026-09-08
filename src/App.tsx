import React, { useState, useEffect } from 'react';
import { MISSIONS_DATA } from './data/missions';
import { WEAPONS_DATA } from './data/weapons';
import { Mission, Weapon, AppSection } from './types';
import { DeveloperBanner, DeveloperFooter } from './components/DeveloperAttribution';
import { GtaHudHeader } from './components/GtaHudHeader';
import { MissionList } from './components/MissionList';
import { MissionDetailModal } from './components/MissionDetailModal';
import { WeaponsArmory } from './components/WeaponsArmory';
import { GtaLoreRadioView } from './components/GtaLoreRadioView';
import { SanAndreasRadarMap } from './components/SanAndreasRadarMap';
import { PoliceScannerAndPager } from './components/PoliceScannerAndPager';
import { FirebaseAuthPanel } from './components/FirebaseAuthPanel';
import { ImmersiveBroadcast } from './components/ImmersiveBroadcast';
import { LiveCommunityHub } from './components/LiveCommunityHub';
import { BottomThreeWeaponGallery } from './components/BottomThreeWeaponGallery';

const DEFAULT_COMPLETED_MISSIONS = ['big-smoke', 'ryder'];
const DEVICE_ID_STORAGE_KEY = 'gta_sa_device_id';

function getDeviceId() {
  const existing = localStorage.getItem(DEVICE_ID_STORAGE_KEY);
  if (existing) return existing;
  const created = `device_${crypto.randomUUID().replaceAll('-', '')}`;
  localStorage.setItem(DEVICE_ID_STORAGE_KEY, created);
  return created;
}

export function App() {
  const [activeSection, setActiveSection] = useState<AppSection>('missions');
  const [selectedMission, setSelectedMission] = useState<Mission | null>(null);
  const [selectedWeaponId, setSelectedWeaponId] = useState<string>(WEAPONS_DATA[0]?.id || 'ak-47');
  const [wantedLevel, setWantedLevel] = useState<number>(1);
  const [isProgressLoaded, setIsProgressLoaded] = useState(false);

  // Local storage provides an instant fallback while the server syncs.
  const [completedMissionIds, setCompletedMissionIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('gta_sa_completed_missions');
      return saved ? JSON.parse(saved) : DEFAULT_COMPLETED_MISSIONS;
    } catch {
      return DEFAULT_COMPLETED_MISSIONS;
    }
  });

  // Hydrate progress from Supabase through the server API.
  useEffect(() => {
    const deviceId = getDeviceId();
    fetch(`/api/progress/${deviceId}`)
      .then(async (response) => {
        if (!response.ok) throw new Error('Progress sync unavailable');
        return response.json();
      })
      .then((progress: { completedMissionIds?: string[]; wantedLevel?: number }) => {
        if (Array.isArray(progress.completedMissionIds)) {
          setCompletedMissionIds(progress.completedMissionIds);
        }
        if (Number.isInteger(progress.wantedLevel)) {
          setWantedLevel(Math.min(6, Math.max(0, progress.wantedLevel as number)));
        }
      })
      .catch(() => undefined)
      .finally(() => setIsProgressLoaded(true));
  }, []);

  // Persist locally and remotely after hydration, avoiding an initial overwrite.
  useEffect(() => {
    if (!isProgressLoaded) return;
    const progress = { completedMissionIds, wantedLevel };
    try {
      localStorage.setItem('gta_sa_completed_missions', JSON.stringify(completedMissionIds));
    } catch {
      // Local storage can be unavailable in privacy-restricted browsers.
    }
    fetch(`/api/progress/${getDeviceId()}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(progress),
    }).catch(() => undefined);
  }, [completedMissionIds, wantedLevel, isProgressLoaded]);

  // Toggle mission completion
  const handleToggleComplete = (missionId: string) => {
    setCompletedMissionIds((prev) => {
      if (prev.includes(missionId)) {
        return prev.filter((id) => id !== missionId);
      } else {
        return [...prev, missionId];
      }
    });
  };

  // Keyboard navigation for modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedMission(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Modal previous/next navigation
  const handleNavigateMission = (direction: 'prev' | 'next') => {
    if (!selectedMission) return;
    const currentIndex = MISSIONS_DATA.findIndex((m) => m.id === selectedMission.id);
    if (currentIndex === -1) return;

    if (direction === 'prev') {
      const prevIdx = currentIndex > 0 ? currentIndex - 1 : MISSIONS_DATA.length - 1;
      setSelectedMission(MISSIONS_DATA[prevIdx]);
    } else {
      const nextIdx = currentIndex < MISSIONS_DATA.length - 1 ? currentIndex + 1 : 0;
      setSelectedMission(MISSIONS_DATA[nextIdx]);
    }
  };

  // Select weapon and switch to armory view
  const handleSelectWeapon = (weaponId: string) => {
    setSelectedWeaponId(weaponId);
    setActiveSection('weapons');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Select mission from weapon screen
  const handleSelectMissionById = (missionId: string) => {
    const mission = MISSIONS_DATA.find((m) => m.id === missionId);
    if (mission) {
      setSelectedMission(mission);
    } else {
      setActiveSection('missions');
    }
  };

  // Calculate total cash earned from completed missions
  const cashEarned = completedMissionIds.reduce((total, id) => {
    const mission = MISSIONS_DATA.find((m) => m.id === id);
    return total + (mission?.reward?.cash || 0);
  }, 0);

  return (
    <div className="min-h-screen bg-[#07090f] text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-black">
      {/* Top Developer Verification Banner */}
      <DeveloperBanner />
      <div className="auth-dock"><FirebaseAuthPanel /></div>

      {/* GTA HUD Header with Clock, Minimap, Money, Wanted Stars */}
      <GtaHudHeader
        activeSection={activeSection}
        onSelectSection={(sec) => {
          setActiveSection(sec);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        completedMissionsCount={completedMissionIds.length}
        totalMissionsCount={MISSIONS_DATA.length}
        cashEarned={cashEarned}
        wantedLevel={wantedLevel}
        onWantedLevelChange={(lvl) => setWantedLevel(lvl)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 sm:py-8">
        <ImmersiveBroadcast />
        <LiveCommunityHub />
        {activeSection === 'missions' && (
          <MissionList
            missions={MISSIONS_DATA}
            weapons={WEAPONS_DATA}
            completedMissionIds={completedMissionIds}
            onToggleComplete={handleToggleComplete}
            onSelectMission={(mission) => setSelectedMission(mission)}
            onSelectWeapon={handleSelectWeapon}
          />
        )}

        {activeSection === 'weapons' && (
          <WeaponsArmory
            weapons={WEAPONS_DATA}
            selectedWeaponId={selectedWeaponId}
            onSelectWeapon={(id) => setSelectedWeaponId(id)}
            onSelectMission={handleSelectMissionById}
          />
        )}

        {activeSection === 'radar' && (
          <SanAndreasRadarMap
            missions={MISSIONS_DATA}
            onSelectMission={handleSelectMissionById}
            onSelectWeaponSection={() => {
              setActiveSection('weapons');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeSection === 'scanner' && (
          <PoliceScannerAndPager
            wantedLevel={wantedLevel}
            onSelectMission={handleSelectMissionById}
          />
        )}

        {(activeSection === 'radio' || activeSection === 'lore') && (
          <GtaLoreRadioView
            onSelectMissionByAct={(act) => {
              setActiveSection('missions');
            }}
          />
        )}
        <BottomThreeWeaponGallery weapons={WEAPONS_DATA} />
      </main>

      {/* Mission Detail Modal with 5+ Images & In-Depth Walkthrough */}
      {selectedMission && (
        <MissionDetailModal
          mission={selectedMission}
          allWeapons={WEAPONS_DATA}
          isCompleted={completedMissionIds.includes(selectedMission.id)}
          onToggleComplete={handleToggleComplete}
          onClose={() => setSelectedMission(null)}
          onSelectWeapon={handleSelectWeapon}
          onNavigateMission={handleNavigateMission}
        />
      )}

      {/* Developer and Studio Footer with Social Links */}
      <DeveloperFooter />
    </div>
  );
}

export default App;
