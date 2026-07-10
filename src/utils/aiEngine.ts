import type {
  AssistantContext,
  AssistantResponse,
  FacilityType,
  Intent,
  IntentDetection,
  NavigationPoint,
  StadiumZone,
  UserRole
} from '../types';
import { analyzeCrowds, createZoneMap, findLeastCrowdedGate, getZoneCrowdSummary } from './crowd';
import { getZoneName } from './format';
import {
  calculateRoute,
  createNavigationIndex,
  findFacilityByType,
  findNavigationPointForFacility,
  findPointByQuery,
  routeToText
} from './navigation';
import { validateUserInput } from './sanitize';

type AssistantResponseDraft = Omit<AssistantResponse, 'timestamp'>;

const intentKeywords: Record<Exclude<Intent, 'unknown'>, string[]> = {
  navigation: [
    'route',
    'where',
    'nearest',
    'go to',
    'find',
    'exit',
    'gate',
    'seat',
    'section',
    'restroom',
    'toilet',
    'food',
    'counter',
    'रूट',
    'कहां',
    'निकास',
    'गेट',
    'सीट',
    'सेक्शन',
    'शौचालय',
    'खाना'
  ],
  'crowd-control': [
    'crowd',
    'crowded',
    'queue',
    'congestion',
    'rush',
    'packed',
    'busy',
    'भीड़',
    'लाइन',
    'कतार',
    'ज्यादा',
    'भरा'
  ],
  emergency: [
    'emergency',
    'medical',
    'injury',
    'injured',
    'fire',
    'evacuate',
    'panic',
    'lost child',
    'help',
    'आपात',
    'मेडिकल',
    'चोट',
    'आग',
    'मदद',
    'बच्चा खो गया'
  ],
  accessibility: [
    'wheelchair',
    'accessible',
    'accessibility',
    'disabled',
    'elderly',
    'lift',
    'ramp',
    'mobility',
    'व्हीलचेयर',
    'सुलभ',
    'दिव्यांग',
    'बुजुर्ग',
    'लिफ्ट',
    'रैंप'
  ],
  'match-assistance': [
    'match',
    'kickoff',
    'kick off',
    'score',
    'teams',
    'warmup',
    'schedule',
    'lineup',
    'मैच',
    'किकऑफ',
    'स्कोर',
    'टीम',
    'शेड्यूल'
  ],
  'staff-operations': [
    'staff',
    'volunteer',
    'security',
    'deploy',
    'steward',
    'organizer',
    'operations',
    'shift',
    'स्टाफ',
    'स्वयंसेवक',
    'सुरक्षा',
    'तैनात',
    'आयोजक'
  ]
};

const emergencyPriority: Intent[] = ['emergency', 'accessibility', 'staff-operations', 'crowd-control', 'navigation', 'match-assistance'];

function displayPoint(point: NavigationPoint, context: AssistantContext): string {
  return context.language === 'hi' ? point.hindiLabel : point.label;
}

function displayZone(zone: StadiumZone | undefined, context: AssistantContext): string {
  if (!zone) {
    return context.language === 'hi' ? 'चयनित ज़ोन' : 'the selected zone';
  }

  return getZoneName(zone, context.language);
}

export function detectIntent(input: string): IntentDetection {
  const normalized = input.trim().toLowerCase();

  if (normalized.length === 0) {
    return {
      intent: 'unknown',
      confidence: 0,
      matchedSignals: []
    };
  }

  const scored = Object.entries(intentKeywords).map(([intent, keywords]) => {
    const matchedSignals: string[] = [];
    let score = 0;

    keywords.forEach((keyword) => {
      if (!normalized.includes(keyword)) {
        return;
      }

      matchedSignals.push(keyword);
      score += keyword.includes(' ') || keyword.length > 5 ? 1.25 : 1;

      if (normalized === keyword) {
        score += 0.5;
      }
    });

    return {
      intent: intent as Exclude<Intent, 'unknown'>,
      score,
      matchedSignals
    };
  });

  const matches = scored.filter((item) => item.score > 0);

  if (matches.length === 0) {
    return {
      intent: 'unknown',
      confidence: 0.2,
      matchedSignals: []
    };
  }

  const best = [...matches].sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }

    return emergencyPriority.indexOf(a.intent) - emergencyPriority.indexOf(b.intent);
  })[0];

  return {
    intent: best.intent,
    confidence: Math.min(0.98, 0.38 + best.score * 0.16),
    matchedSignals: best.matchedSignals
  };
}

function detectFacilityType(input: string, intent: Intent): FacilityType | null {
  const normalized = input.toLowerCase();

  if (normalized.includes('medical') || normalized.includes('injury') || normalized.includes('मेडिकल') || intent === 'emergency') {
    return 'medical';
  }

  if (normalized.includes('restroom') || normalized.includes('toilet') || normalized.includes('शौचालय')) {
    return 'restroom';
  }

  if (normalized.includes('food') || normalized.includes('counter') || normalized.includes('खाना')) {
    return 'food';
  }

  if (normalized.includes('exit') || normalized.includes('evacuate') || normalized.includes('निकास')) {
    return 'exit';
  }

  if (normalized.includes('seat') || normalized.includes('section') || normalized.includes('सीट') || normalized.includes('सेक्शन')) {
    return 'seat';
  }

  if (normalized.includes('wheelchair') || normalized.includes('accessible') || normalized.includes('lift') || normalized.includes('सुलभ') || normalized.includes('लिफ्ट')) {
    return 'accessibility';
  }

  if (normalized.includes('gate') || normalized.includes('गेट')) {
    return 'gate';
  }

  return null;
}

function inferDestination(input: string, context: AssistantContext, intent: Intent): NavigationPoint | undefined {
  const directPoint = findPointByQuery(input, context.navigationPoints);
  if (directPoint) {
    return directPoint;
  }

  const facilityType = detectFacilityType(input, intent);

  if (facilityType === 'gate') {
    const lowerCrowdGate = findLeastCrowdedGate(context.zones);
    return context.navigationPoints.find((point) => point.zoneId === lowerCrowdGate?.id);
  }

  const facility = findFacilityByType(facilityType ?? 'information', context.facilities);
  return findNavigationPointForFacility(facility, context.navigationPoints);
}

function selectedPoint(context: AssistantContext): NavigationPoint {
  const { pointsById } = createNavigationIndex(context.navigationPoints);

  return (
    context.navigationPoints.find((point) => point.zoneId === context.selectedZoneId) ??
    pointsById.get('gate-a') ??
    context.navigationPoints[0]
  );
}

function createRouteResponse(
  input: string,
  context: AssistantContext,
  intent: Intent
): Pick<AssistantResponse, 'route' | 'recommendation' | 'actions' | 'severity' | 'evidence'> {
  const start = selectedPoint(context);
  const destination = inferDestination(input, context, intent);
  const accessibleRequired = context.accessibleRouteRequired || intent === 'accessibility';

  if (!destination) {
    return {
      recommendation:
        context.language === 'hi'
          ? 'कृपया गेट, सीट, शौचालय, मेडिकल, फूड कोर्ट या निकास बताएं ताकि मैं सुरक्षित रूट बना सकूं।'
          : 'Please mention a gate, seat section, restroom, medical bay, food court, or exit so I can build a safe route.',
      actions:
        context.language === 'hi'
          ? ['पास के information desk या steward से पुष्टि करें।']
          : ['Confirm with the nearest information desk or steward.'],
      severity: 'info',
      evidence: ['No destination could be inferred from the request.']
    };
  }

  const route = calculateRoute(start.id, destination.id, context.navigationPoints, context.zones, accessibleRequired);

  if (!route) {
    return {
      recommendation:
        context.language === 'hi'
          ? `${displayPoint(start, context)} से ${displayPoint(destination, context)} तक सुरक्षित रूट अभी उपलब्ध नहीं है।`
          : `A safe route from ${displayPoint(start, context)} to ${displayPoint(destination, context)} is not available right now.`,
      actions:
        context.language === 'hi'
          ? ['निकटतम steward को सहायता के लिए बुलाएं।']
          : ['Ask the nearest steward for assisted routing.'],
      severity: 'warning',
      evidence: ['Navigation graph returned no valid route.']
    };
  }

  const routeText = routeToText(route, context.language);
  const recommendation =
    context.language === 'hi'
      ? `${displayPoint(start, context)} से ${displayPoint(destination, context)} तक ${route.minutes} मिनट का रूट: ${routeText}.`
      : `Use this ${route.minutes}-minute route from ${displayPoint(start, context)} to ${displayPoint(destination, context)}: ${routeText}.`;

  const actions =
    context.language === 'hi'
      ? [
          route.accessible ? 'यह पूरा रूट accessible है।' : 'इस रूट में accessibility सहायता की जरूरत हो सकती है।',
          route.crowdWarning ? 'भीड़ चेतावनी मिलने पर steward निर्देशों का पालन करें।' : 'रूट में कोई high-crowd zone नहीं है।'
        ]
      : [
          route.accessible ? 'This route is fully accessible.' : 'This route may need accessibility assistance.',
          route.crowdWarning ? 'Follow steward directions near the crowd warning area.' : 'No high-crowd zone is on this route.'
        ];

  return {
    route,
    recommendation,
    actions,
    severity: route.crowdWarning ? 'warning' : 'info',
    evidence: [`Route nodes: ${route.path.map((point) => point.id).join(' -> ')}`]
  };
}

function roleSpecificStaffAction(role: UserRole, context: AssistantContext): string {
  const crowdAnalysis = analyzeCrowds(context.zones, role);
  const top = crowdAnalysis.recommendations[0];

  if (!top) {
    return context.language === 'hi'
      ? 'सभी high-risk crowd zones नियंत्रण में हैं। Patrol cadence बनाए रखें।'
      : 'All high-risk crowd zones are under control. Maintain patrol cadence.';
  }

  return context.language === 'hi' ? top.hindiMessage : top.message;
}

function buildResponse(input: string, context: AssistantContext, detection: IntentDetection): AssistantResponseDraft {
  const zoneMap = createZoneMap(context.zones);
  const selectedZone = zoneMap.get(context.selectedZoneId);
  const crowdAnalysis = analyzeCrowds(context.zones, context.role);
  const highestCrowd = crowdAnalysis.highestCrowdZone;
  const leastCrowdedGate = crowdAnalysis.leastCrowdedGate;
  const baseEvidence = [
    `Intent signals: ${detection.matchedSignals.join(', ') || 'none'}`,
    `Confidence score: ${detection.confidence.toFixed(2)}`,
    highestCrowd ? `Highest crowd: ${highestCrowd.name} ${highestCrowd.crowdPercentage}%` : 'No crowd data',
    selectedZone ? `Selected zone: ${selectedZone.name}` : 'No selected zone',
    `High-risk zones: ${crowdAnalysis.highRiskZoneCount}`
  ];

  if (detection.intent === 'navigation' || detection.intent === 'accessibility') {
    const routeDecision = createRouteResponse(input, context, detection.intent);
    return {
      intent: detection.intent,
      confidence: detection.confidence,
      summary:
        context.language === 'hi'
          ? `${displayZone(selectedZone, context)} से सुरक्षित indoor navigation बनाया गया।`
          : `Built safe indoor navigation from ${displayZone(selectedZone, context)}.`,
      ...routeDecision,
      evidence: [...baseEvidence, ...routeDecision.evidence]
    };
  }

  if (detection.intent === 'crowd-control') {
    const targetedZone = findPointByQuery(input, context.navigationPoints);
    const targetZone = targetedZone
      ? zoneMap.get(targetedZone.zoneId)
      : highestCrowd;
    const gateName = leastCrowdedGate ? getZoneName(leastCrowdedGate, context.language) : 'Gate A';

    return {
      intent: detection.intent,
      confidence: detection.confidence,
      summary: targetZone
        ? getZoneCrowdSummary(targetZone, context.language)
        : context.language === 'hi'
          ? 'भीड़ डेटा उपलब्ध है और monitor किया जा रहा है।'
          : 'Crowd data is available and being monitored.',
      recommendation:
        context.language === 'hi'
          ? `भीड़ कम करने के लिए ${gateName} की ओर routing करें और high-density lane पर staff visibility बढ़ाएं।`
          : `Route people toward ${gateName} and increase staff visibility at the high-density lane.`,
      actions: crowdAnalysis.recommendations.map((action) => (context.language === 'hi' ? action.hindiMessage : action.message)),
      severity: targetZone?.crowdLevel === 'critical' ? 'critical' : 'warning',
      evidence: baseEvidence
    };
  }

  if (detection.intent === 'emergency') {
    const routeDecision = createRouteResponse('medical', context, detection.intent);

    return {
      intent: 'emergency',
      confidence: detection.confidence,
      summary:
        context.language === 'hi'
          ? 'आपात सहायता प्राथमिकता पर है। निकटतम medical response route बनाया गया।'
          : 'Emergency assistance is prioritized. A route to medical response has been prepared.',
      recommendation:
        context.language === 'hi'
          ? `${routeDecision.recommendation} शांत रहें, nearby steward को signal करें, और रास्ता खाली रखें।`
          : `${routeDecision.recommendation} Stay calm, signal the nearest steward, and keep the path clear.`,
      actions:
        context.language === 'hi'
          ? ['Medical Bay 1 को alert करें।', 'भीड़ को South Concourse की ओर divert करें।', 'घायल व्यक्ति को move न करें जब तक medical staff न आए।']
          : ['Alert Medical Bay 1.', 'Divert nearby crowd toward South Concourse.', 'Do not move an injured person until medical staff arrives.'],
      route: routeDecision.route,
      severity: 'critical',
      evidence: [...baseEvidence, ...routeDecision.evidence]
    };
  }

  if (detection.intent === 'match-assistance') {
    return {
      intent: 'match-assistance',
      confidence: detection.confidence,
      summary:
        context.language === 'hi'
          ? `${context.matchInfo.homeTeam} बनाम ${context.matchInfo.awayTeam}, ${context.matchInfo.venue}.`
          : `${context.matchInfo.homeTeam} vs ${context.matchInfo.awayTeam} at ${context.matchInfo.venue}.`,
      recommendation:
        context.language === 'hi'
          ? `${context.matchInfo.status}. Kickoff ${context.matchInfo.kickoff} है। ${context.matchInfo.nextUpdate}.`
          : `${context.matchInfo.status}. Kickoff is ${context.matchInfo.kickoff}. ${context.matchInfo.nextUpdate}.`,
      actions:
        context.language === 'hi'
          ? ['अपनी सीट के लिए Section 122 या nearest steward से route लें।']
          : ['Use the assistant route finder for your section or ask the nearest steward.'],
      severity: 'info',
      evidence: [...baseEvidence, `Attendance: ${context.matchInfo.attendance}`]
    };
  }

  if (detection.intent === 'staff-operations') {
    const action = roleSpecificStaffAction(context.role, context);

    return {
      intent: 'staff-operations',
      confidence: detection.confidence,
      summary:
        context.language === 'hi'
          ? 'ऑपरेशंस view ने current crowd pressure और staffing gap का विश्लेषण किया।'
          : 'Operations view analyzed current crowd pressure and staffing gaps.',
      recommendation: action,
      actions:
        context.language === 'hi'
          ? ['Gate B पर queue split करें।', 'Food Court East पर mobile ordering signage दिखाएं।', 'Medical Bay 1 access lane खुला रखें।']
          : ['Split the Gate B queue.', 'Show mobile-order signage at Food Court East.', 'Keep the Medical Bay 1 access lane open.'],
      severity: 'warning',
      evidence: baseEvidence
    };
  }

  const fallback = createRouteResponse(input, context, 'navigation');

  return {
    intent: 'unknown',
    confidence: detection.confidence,
    summary:
      context.language === 'hi'
        ? 'मैंने सवाल को सुरक्षित stadium assistance request माना।'
        : 'I treated this as a safe stadium assistance request.',
    recommendation: fallback.recommendation,
    actions: fallback.actions,
    route: fallback.route,
    severity: fallback.severity,
    evidence: [...baseEvidence, ...fallback.evidence]
  };
}

export function processAssistantMessage(rawInput: string, context: AssistantContext): AssistantResponse {
  const timestamp = new Date().toISOString();
  const validation = validateUserInput(rawInput);

  if (!validation.ok) {
    return {
      intent: 'unknown',
      confidence: 0,
      summary:
        context.language === 'hi'
          ? 'मैं इस संदेश को सुरक्षित रूप से पढ़ नहीं सका।'
          : 'I could not safely read that message.',
      recommendation:
        context.language === 'hi'
          ? 'कृपया एक छोटा और स्पष्ट सवाल लिखें।'
          : 'Please enter a short, clear stadium question.',
      actions: [],
      severity: 'warning',
      evidence: [validation.error ?? 'Invalid input'],
      timestamp
    };
  }

  const detection = detectIntent(validation.value);
  return {
    ...buildResponse(validation.value, context, detection),
    timestamp
  };
}
