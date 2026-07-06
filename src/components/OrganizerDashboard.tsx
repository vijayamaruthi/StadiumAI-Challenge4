import { uiText } from '../data/i18n';
import type { Language, MatchInfo, StadiumZone, UserRole } from '../types';
import { findHighestCrowdZone, recommendCrowdActions } from '../utils/crowd';
import { formatPercent, getZoneName } from '../utils/format';
import { MetricCard } from './MetricCard';

interface OrganizerDashboardProps {
  language: Language;
  zones: StadiumZone[];
  matchInfo: MatchInfo;
  role: UserRole;
}

export function OrganizerDashboard({ language, zones, matchInfo, role }: OrganizerDashboardProps) {
  const text = uiText[language];
  const highest = findHighestCrowdZone(zones);
  const averageCrowd = Math.round(zones.reduce((total, zone) => total + zone.crowdPercentage, 0) / zones.length);
  const totalStaff = zones.reduce((total, zone) => total + zone.staffAssigned, 0);
  const highZones = zones.filter((zone) => zone.crowdLevel === 'high' || zone.crowdLevel === 'critical').length;
  const recommendations = recommendCrowdActions(zones, role).slice(0, 3);

  return (
    <section aria-labelledby="dashboard-title" className="rounded-lg border border-zinc-200 bg-white p-4 shadow-panel">
      <h2 id="dashboard-title" className="text-xl font-black text-ink">
        {text.analytics}
      </h2>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <MetricCard
          label={language === 'hi' ? 'औसत भीड़' : 'Average crowd'}
          value={formatPercent(averageCrowd)}
          helper={highest ? `${language === 'hi' ? 'शीर्ष दबाव' : 'Top pressure'}: ${getZoneName(highest, language)}` : '-'}
        />
        <MetricCard
          label={language === 'hi' ? 'High-risk zones' : 'High-risk zones'}
          value={String(highZones)}
          helper={language === 'hi' ? 'AI routing में शामिल' : 'Included in AI routing'}
        />
        <MetricCard
          label={language === 'hi' ? 'स्टाफ ऑन डेक' : 'Staff on deck'}
          value={String(totalStaff)}
          helper={language === 'hi' ? 'ज़ोन assignments active' : 'Zone assignments active'}
        />
        <MetricCard
          label={text.attendance}
          value={matchInfo.attendance.toLocaleString('en-US')}
          helper={matchInfo.status}
        />
      </div>

      <div className="mt-5 rounded-lg border border-zinc-200 p-4">
        <h3 className="font-black text-ink">{text.currentMatch}</h3>
        <dl className="mt-3 grid gap-2 text-sm text-zinc-700">
          <div className="flex justify-between gap-3">
            <dt>{language === 'hi' ? 'मैच' : 'Match'}</dt>
            <dd className="font-bold text-ink">
              {matchInfo.homeTeam} vs {matchInfo.awayTeam}
            </dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt>{text.status}</dt>
            <dd className="max-w-56 text-right font-bold text-ink">{matchInfo.status}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt>{text.nextUpdate}</dt>
            <dd className="font-bold text-ink">{matchInfo.nextUpdate}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-5">
        <h3 className="font-black text-ink">{text.recommendations}</h3>
        <ul className="mt-3 grid gap-2">
          {recommendations.map((item) => (
            <li key={item.zoneId} className="rounded-lg border border-zinc-200 p-3 text-sm text-zinc-700">
              {language === 'hi' ? item.hindiMessage : item.message}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
