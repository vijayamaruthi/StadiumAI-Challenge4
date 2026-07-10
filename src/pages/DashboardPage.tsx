import { useCallback, useMemo, useState } from 'react';
import { AlertsPanel } from '../components/AlertsPanel';
import { AssistantPanel } from '../components/AssistantPanel';
import { CrowdStatusPanel } from '../components/CrowdStatusPanel';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { NavigationPanel } from '../components/NavigationPanel';
import { OrganizerDashboard } from '../components/OrganizerDashboard';
import { RoleSelector } from '../components/RoleSelector';
import { StadiumMap } from '../components/StadiumMap';
import { facilities, matchInfo, navigationPoints, baseZones } from '../data/stadium';
import { uiText } from '../data/i18n';
import { useCrowdSimulation } from '../hooks/useCrowdSimulation';
import type { Language, UserRole } from '../types';
import { analyzeCrowds, createZoneMap } from '../utils/crowd';
import { getZoneName } from '../utils/format';

export function DashboardPage() {
  const [language, setLanguage] = useState<Language>('en');
  const [role, setRole] = useState<UserRole>('organizer');
  const [selectedZoneId, setSelectedZoneId] = useState('gate-b');
  const [demoMode, setDemoMode] = useState(true);
  const [drillActive, setDrillActive] = useState(false);
  const [acknowledged, setAcknowledged] = useState(false);
  const zones = useCrowdSimulation(baseZones, demoMode);
  const text = uiText[language];

  const crowdAnalysis = useMemo(() => analyzeCrowds(zones, role), [role, zones]);
  const recommendations = crowdAnalysis.recommendations;
  const zoneMap = useMemo(() => createZoneMap(zones), [zones]);
  const selectedZone = useMemo(() => zoneMap.get(selectedZoneId) ?? zones[0], [selectedZoneId, zoneMap, zones]);

  const handleLanguageChange = useCallback((nextLanguage: Language) => {
    setLanguage(nextLanguage);
  }, []);

  const handleRoleChange = useCallback((nextRole: UserRole) => {
    setRole(nextRole);
  }, []);

  const handleDemoModeToggle = useCallback(() => {
    setDemoMode((current) => !current);
  }, []);

  const handleSelectZone = useCallback((zoneId: string) => {
    setSelectedZoneId(zoneId);
  }, []);

  const handleRunDrill = useCallback(() => {
    setDrillActive((current) => !current);
    setAcknowledged(false);
    setSelectedZoneId('medical-bay-1');
  }, []);

  const handleAcknowledge = useCallback(() => {
    setAcknowledged(true);
    setDrillActive(false);
  }, []);

  return (
    <div className="min-h-screen bg-[#F7FBF9] text-ink">
      <a
        href="#main-content"
        className="sr-only rounded-lg bg-white px-4 py-2 font-bold text-ink focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50"
      >
        Skip to main content
      </a>

      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-black uppercase text-emerald-800">{text.subtitle}</p>
              <h1 className="mt-2 text-3xl font-black text-ink sm:text-4xl">{text.appName}</h1>
              <p className="mt-2 max-w-3xl text-base leading-7 text-zinc-700">{text.heroTitle}</p>
            </div>
            <LanguageSwitcher language={language} onChange={handleLanguageChange} label={text.language} />
          </div>

          <div className="grid gap-4 rounded-lg border border-emerald-700 bg-emerald-50 p-4 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="font-bold text-emerald-950">{text.problemSolved}</p>
              <p className="mt-2 text-sm text-emerald-950">{text.heroBody}</p>
            </div>
            <div className="rounded-lg bg-white p-3 text-sm font-bold text-zinc-800">
              {text.aiCapabilities}
            </div>
          </div>

          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <RoleSelector language={language} role={role} onChange={handleRoleChange} label={text.chooseRole} />
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                aria-pressed={demoMode}
                className="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-black text-zinc-900 hover:border-emerald-700"
                onClick={handleDemoModeToggle}
              >
                {text.demoMode}: {demoMode ? text.liveSimulation : text.paused}
              </button>
              <button
                type="button"
                aria-pressed={drillActive}
                className="rounded-lg bg-red-700 px-4 py-2 text-sm font-black text-white hover:bg-red-800"
                onClick={handleRunDrill}
              >
                {text.runDrill}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main id="main-content" className="mx-auto grid max-w-7xl gap-5 px-4 py-6 sm:px-6 lg:grid-cols-[1.25fr_0.9fr] lg:px-8">
        <div className="grid gap-5">
          <StadiumMap zones={zones} selectedZoneId={selectedZoneId} language={language} onSelectZone={handleSelectZone} />
          <CrowdStatusPanel zones={zones} language={language} />
        </div>

        <div className="grid gap-5">
          <section className="rounded-lg border border-zinc-200 bg-white p-4 shadow-panel" aria-labelledby="selected-zone-title">
            <h2 id="selected-zone-title" className="text-xl font-black text-ink">
              {text.selectedZone}
            </h2>
            <p className="mt-2 text-2xl font-black text-teal-800">{getZoneName(selectedZone, language)}</p>
            <p className="mt-1 text-sm text-zinc-700">
              {selectedZone.crowdPercentage}% {language === 'hi' ? 'capacity पर' : 'capacity'} · {selectedZone.staffAssigned}{' '}
              {language === 'hi' ? 'staff assigned' : 'staff assigned'}
            </p>
          </section>

          <AlertsPanel
            language={language}
            recommendations={recommendations}
            drillActive={drillActive}
            acknowledged={acknowledged}
            onAcknowledge={handleAcknowledge}
          />
          <OrganizerDashboard language={language} zones={zones} matchInfo={matchInfo} role={role} />
          <NavigationPanel language={language} points={navigationPoints} zones={zones} selectedZoneId={selectedZoneId} />
        </div>

        <div className="lg:col-span-2">
          <AssistantPanel
            language={language}
            role={role}
            selectedZoneId={selectedZoneId}
            zones={zones}
            facilities={facilities}
            navigationPoints={navigationPoints}
            matchInfo={matchInfo}
          />
        </div>
      </main>
    </div>
  );
}
