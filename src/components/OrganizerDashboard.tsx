import { memo, useMemo } from 'react';
import { uiText } from '../data/i18n';
import type { Language, MatchInfo, StadiumZone, UserRole } from '../types';
import { analyzeCrowds } from '../utils/crowd';
import { formatPercent, getZoneName } from '../utils/format';
import { RecommendationCard } from './ai/RecommendationCard';
import { EmptyState } from './common/EmptyState';
import { MetricCard } from './MetricCard';

interface OrganizerDashboardProps {
  language: Language;
  zones: StadiumZone[];
  matchInfo: MatchInfo;
  role: UserRole;
}

function OrganizerDashboardComponent({ language, zones, matchInfo, role }: OrganizerDashboardProps) {
  const text = uiText[language];
  const crowdAnalysis = useMemo(() => analyzeCrowds(zones, role), [role, zones]);
  const recommendations = useMemo(() => crowdAnalysis.recommendations.slice(0, 3), [crowdAnalysis.recommendations]);

  return (
    <section aria-labelledby="dashboard-title" className="rounded-lg border border-zinc-200 bg-white p-4 shadow-panel">
      <h2 id="dashboard-title" className="text-xl font-black text-ink">
        {text.analytics}
      </h2>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <MetricCard
          label={language === 'hi' ? 'औसत भीड़' : 'Average crowd'}
          value={formatPercent(crowdAnalysis.averageCrowd)}
          helper={
            crowdAnalysis.highestCrowdZone
              ? `${language === 'hi' ? 'शीर्ष दबाव' : 'Top pressure'}: ${getZoneName(crowdAnalysis.highestCrowdZone, language)}`
              : '-'
          }
        />
        <MetricCard
          label={language === 'hi' ? 'High-risk zones' : 'High-risk zones'}
          value={String(crowdAnalysis.highRiskZoneCount)}
          helper={language === 'hi' ? 'AI routing में शामिल' : 'Included in AI routing'}
        />
        <MetricCard
          label={language === 'hi' ? 'स्टाफ ऑन डेक' : 'Staff on deck'}
          value={String(crowdAnalysis.totalStaff)}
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
          {recommendations.length > 0 ? (
            recommendations.map((item) => <RecommendationCard key={item.zoneId} recommendation={item} language={language} />)
          ) : (
            <li>
              <EmptyState>{language === 'hi' ? 'फिलहाल कोई नई सिफारिश नहीं है।' : 'No new recommendations right now.'}</EmptyState>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}

export const OrganizerDashboard = memo(OrganizerDashboardComponent);
