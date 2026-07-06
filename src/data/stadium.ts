import type { Facility, MatchInfo, NavigationPoint, StadiumZone } from '../types';

export const baseZones: StadiumZone[] = [
  {
    id: 'gate-a',
    name: 'Gate A',
    hindiName: 'गेट A',
    type: 'gate',
    crowdPercentage: 28,
    crowdLevel: 'low',
    capacity: 5200,
    staffAssigned: 8,
    accessible: true,
    mapPosition: { x: 14, y: 38 }
  },
  {
    id: 'gate-b',
    name: 'Gate B',
    hindiName: 'गेट B',
    type: 'gate',
    crowdPercentage: 86,
    crowdLevel: 'high',
    capacity: 4800,
    staffAssigned: 10,
    accessible: true,
    mapPosition: { x: 50, y: 9 }
  },
  {
    id: 'gate-c',
    name: 'Gate C',
    hindiName: 'गेट C',
    type: 'gate',
    crowdPercentage: 54,
    crowdLevel: 'medium',
    capacity: 5000,
    staffAssigned: 7,
    accessible: true,
    mapPosition: { x: 86, y: 61 }
  },
  {
    id: 'north-concourse',
    name: 'North Concourse',
    hindiName: 'उत्तर कॉन्कोर्स',
    type: 'concourse',
    crowdPercentage: 62,
    crowdLevel: 'medium',
    capacity: 9000,
    staffAssigned: 14,
    accessible: true,
    mapPosition: { x: 50, y: 28 }
  },
  {
    id: 'south-concourse',
    name: 'South Concourse',
    hindiName: 'दक्षिण कॉन्कोर्स',
    type: 'concourse',
    crowdPercentage: 35,
    crowdLevel: 'low',
    capacity: 9200,
    staffAssigned: 11,
    accessible: true,
    mapPosition: { x: 50, y: 72 }
  },
  {
    id: 'section-122',
    name: 'Section 122',
    hindiName: 'सेक्शन 122',
    type: 'section',
    crowdPercentage: 44,
    crowdLevel: 'medium',
    capacity: 2800,
    staffAssigned: 4,
    accessible: true,
    mapPosition: { x: 36, y: 54 }
  },
  {
    id: 'food-east',
    name: 'Food Court East',
    hindiName: 'पूर्व फूड कोर्ट',
    type: 'food',
    crowdPercentage: 76,
    crowdLevel: 'high',
    capacity: 1800,
    staffAssigned: 6,
    accessible: true,
    mapPosition: { x: 76, y: 40 }
  },
  {
    id: 'restroom-r3',
    name: 'Restroom R3',
    hindiName: 'शौचालय R3',
    type: 'restroom',
    crowdPercentage: 40,
    crowdLevel: 'medium',
    capacity: 900,
    staffAssigned: 3,
    accessible: true,
    mapPosition: { x: 27, y: 72 }
  },
  {
    id: 'medical-bay-1',
    name: 'Medical Bay 1',
    hindiName: 'मेडिकल बे 1',
    type: 'medical',
    crowdPercentage: 12,
    crowdLevel: 'low',
    capacity: 220,
    staffAssigned: 6,
    accessible: true,
    mapPosition: { x: 72, y: 75 }
  },
  {
    id: 'accessible-lift-l2',
    name: 'Accessible Lift L2',
    hindiName: 'सुलभ लिफ्ट L2',
    type: 'accessibility',
    crowdPercentage: 22,
    crowdLevel: 'low',
    capacity: 320,
    staffAssigned: 2,
    accessible: true,
    mapPosition: { x: 26, y: 33 }
  },
  {
    id: 'exit-e1',
    name: 'Exit E1',
    hindiName: 'निकास E1',
    type: 'exit',
    crowdPercentage: 30,
    crowdLevel: 'low',
    capacity: 6500,
    staffAssigned: 8,
    accessible: true,
    mapPosition: { x: 8, y: 70 }
  },
  {
    id: 'exit-e2',
    name: 'Exit E2',
    hindiName: 'निकास E2',
    type: 'exit',
    crowdPercentage: 68,
    crowdLevel: 'medium',
    capacity: 6200,
    staffAssigned: 7,
    accessible: true,
    mapPosition: { x: 92, y: 25 }
  }
];

export const facilities: Facility[] = [
  {
    id: 'facility-gate-a',
    name: 'Gate A Entry',
    hindiName: 'गेट A प्रवेश',
    type: 'gate',
    zoneId: 'gate-a',
    accessible: true,
    description: 'Fastest entry for west-side ticket holders and accessible drop-off.',
    hindiDescription: 'पश्चिम दिशा के टिकट धारकों और सुलभ ड्रॉप-ऑफ के लिए सबसे तेज प्रवेश।'
  },
  {
    id: 'facility-gate-b',
    name: 'Gate B Entry',
    hindiName: 'गेट B प्रवेश',
    type: 'gate',
    zoneId: 'gate-b',
    accessible: true,
    description: 'North entry with current congestion risk.',
    hindiDescription: 'उत्तर प्रवेश जहां अभी भीड़ का जोखिम है।'
  },
  {
    id: 'facility-gate-c',
    name: 'Gate C Entry',
    hindiName: 'गेट C प्रवेश',
    type: 'gate',
    zoneId: 'gate-c',
    accessible: true,
    description: 'East entry recommended when Gate B is busy.',
    hindiDescription: 'गेट B व्यस्त होने पर पूर्व प्रवेश की सिफारिश।'
  },
  {
    id: 'facility-section-122',
    name: 'Seats Section 122',
    hindiName: 'सीट सेक्शन 122',
    type: 'seat',
    zoneId: 'section-122',
    accessible: true,
    description: 'Lower bowl seats near family services.',
    hindiDescription: 'फैमिली सेवाओं के पास लोअर बाउल सीटें।'
  },
  {
    id: 'facility-restroom-r3',
    name: 'Restroom R3',
    hindiName: 'शौचालय R3',
    type: 'restroom',
    zoneId: 'restroom-r3',
    accessible: true,
    description: 'Accessible restroom beside the South Concourse.',
    hindiDescription: 'दक्षिण कॉन्कोर्स के पास सुलभ शौचालय।'
  },
  {
    id: 'facility-medical-1',
    name: 'Medical Bay 1',
    hindiName: 'मेडिकल बे 1',
    type: 'medical',
    zoneId: 'medical-bay-1',
    accessible: true,
    description: 'First-aid, emergency response, and mobility support station.',
    hindiDescription: 'फर्स्ट-एड, आपात प्रतिक्रिया और मोबिलिटी सहायता केंद्र।'
  },
  {
    id: 'facility-food-east',
    name: 'Food Court East',
    hindiName: 'पूर्व फूड कोर्ट',
    type: 'food',
    zoneId: 'food-east',
    accessible: true,
    description: 'Food and beverage counters. Queue is currently elevated.',
    hindiDescription: 'खाना और पेय काउंटर। अभी कतार बढ़ी हुई है।'
  },
  {
    id: 'facility-exit-e1',
    name: 'Exit E1',
    hindiName: 'निकास E1',
    type: 'exit',
    zoneId: 'exit-e1',
    accessible: true,
    description: 'Low-crowd emergency and post-match exit.',
    hindiDescription: 'कम भीड़ वाला आपात और मैच के बाद निकास।'
  },
  {
    id: 'facility-exit-e2',
    name: 'Exit E2',
    hindiName: 'निकास E2',
    type: 'exit',
    zoneId: 'exit-e2',
    accessible: true,
    description: 'East-side exit with moderate crowd flow.',
    hindiDescription: 'पूर्व दिशा का निकास जहां मध्यम भीड़ प्रवाह है।'
  },
  {
    id: 'facility-lift-l2',
    name: 'Accessible Lift L2',
    hindiName: 'सुलभ लिफ्ट L2',
    type: 'accessibility',
    zoneId: 'accessible-lift-l2',
    accessible: true,
    description: 'Lift access to accessible seating and medical support.',
    hindiDescription: 'सुलभ सीटिंग और मेडिकल सहायता तक लिफ्ट सुविधा।'
  }
];

export const navigationPoints: NavigationPoint[] = [
  {
    id: 'gate-a',
    label: 'Gate A',
    hindiLabel: 'गेट A',
    zoneId: 'gate-a',
    type: 'gate',
    accessible: true,
    neighbors: [
      { to: 'north-concourse', minutes: 3, accessible: true },
      { to: 'exit-e1', minutes: 2, accessible: true }
    ]
  },
  {
    id: 'gate-b',
    label: 'Gate B',
    hindiLabel: 'गेट B',
    zoneId: 'gate-b',
    type: 'gate',
    accessible: true,
    neighbors: [
      { to: 'north-concourse', minutes: 2, accessible: true },
      { to: 'exit-e2', minutes: 2, accessible: true }
    ]
  },
  {
    id: 'gate-c',
    label: 'Gate C',
    hindiLabel: 'गेट C',
    zoneId: 'gate-c',
    type: 'gate',
    accessible: true,
    neighbors: [
      { to: 'south-concourse', minutes: 3, accessible: true },
      { to: 'exit-e1', minutes: 4, accessible: true }
    ]
  },
  {
    id: 'north-concourse',
    label: 'North Concourse',
    hindiLabel: 'उत्तर कॉन्कोर्स',
    zoneId: 'north-concourse',
    type: 'concourse',
    accessible: true,
    neighbors: [
      { to: 'gate-a', minutes: 3, accessible: true },
      { to: 'gate-b', minutes: 2, accessible: true },
      { to: 'south-concourse', minutes: 4, accessible: true },
      { to: 'section-122', minutes: 3, accessible: true },
      { to: 'food-east', minutes: 2, accessible: true },
      { to: 'accessible-lift-l2', minutes: 2, accessible: true },
      { to: 'exit-e2', minutes: 4, accessible: true }
    ]
  },
  {
    id: 'south-concourse',
    label: 'South Concourse',
    hindiLabel: 'दक्षिण कॉन्कोर्स',
    zoneId: 'south-concourse',
    type: 'concourse',
    accessible: true,
    neighbors: [
      { to: 'gate-c', minutes: 3, accessible: true },
      { to: 'north-concourse', minutes: 4, accessible: true },
      { to: 'section-122', minutes: 4, accessible: true },
      { to: 'restroom-r3', minutes: 2, accessible: true },
      { to: 'medical-bay-1', minutes: 3, accessible: true },
      { to: 'exit-e1', minutes: 3, accessible: true }
    ]
  },
  {
    id: 'section-122',
    label: 'Section 122',
    hindiLabel: 'सेक्शन 122',
    zoneId: 'section-122',
    type: 'seat',
    accessible: true,
    neighbors: [
      { to: 'north-concourse', minutes: 3, accessible: true },
      { to: 'south-concourse', minutes: 4, accessible: true },
      { to: 'accessible-lift-l2', minutes: 2, accessible: true },
      { to: 'restroom-r3', minutes: 2, accessible: true }
    ]
  },
  {
    id: 'food-east',
    label: 'Food Court East',
    hindiLabel: 'पूर्व फूड कोर्ट',
    zoneId: 'food-east',
    type: 'food',
    accessible: true,
    neighbors: [
      { to: 'north-concourse', minutes: 2, accessible: true },
      { to: 'exit-e2', minutes: 3, accessible: true }
    ]
  },
  {
    id: 'restroom-r3',
    label: 'Restroom R3',
    hindiLabel: 'शौचालय R3',
    zoneId: 'restroom-r3',
    type: 'restroom',
    accessible: true,
    neighbors: [
      { to: 'south-concourse', minutes: 2, accessible: true },
      { to: 'section-122', minutes: 2, accessible: true }
    ]
  },
  {
    id: 'medical-bay-1',
    label: 'Medical Bay 1',
    hindiLabel: 'मेडिकल बे 1',
    zoneId: 'medical-bay-1',
    type: 'medical',
    accessible: true,
    neighbors: [{ to: 'south-concourse', minutes: 3, accessible: true }]
  },
  {
    id: 'accessible-lift-l2',
    label: 'Accessible Lift L2',
    hindiLabel: 'सुलभ लिफ्ट L2',
    zoneId: 'accessible-lift-l2',
    type: 'accessibility',
    accessible: true,
    neighbors: [
      { to: 'north-concourse', minutes: 2, accessible: true },
      { to: 'section-122', minutes: 2, accessible: true }
    ]
  },
  {
    id: 'exit-e1',
    label: 'Exit E1',
    hindiLabel: 'निकास E1',
    zoneId: 'exit-e1',
    type: 'exit',
    accessible: true,
    neighbors: [
      { to: 'gate-a', minutes: 2, accessible: true },
      { to: 'gate-c', minutes: 4, accessible: true },
      { to: 'south-concourse', minutes: 3, accessible: true }
    ]
  },
  {
    id: 'exit-e2',
    label: 'Exit E2',
    hindiLabel: 'निकास E2',
    zoneId: 'exit-e2',
    type: 'exit',
    accessible: true,
    neighbors: [
      { to: 'gate-b', minutes: 2, accessible: true },
      { to: 'north-concourse', minutes: 4, accessible: true },
      { to: 'food-east', minutes: 3, accessible: true }
    ]
  }
];

export const matchInfo: MatchInfo = {
  homeTeam: 'USA',
  awayTeam: 'Brazil',
  kickoff: '20:00 local time',
  venue: 'StadiumAI Arena',
  status: 'Gates open, warmups begin in 42 minutes',
  attendance: 68420,
  nextUpdate: 'Operations sync in 10 minutes'
};
