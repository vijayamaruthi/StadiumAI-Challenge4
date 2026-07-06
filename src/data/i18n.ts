import type { Language, UserRole } from '../types';

export const languageNames: Record<Language, string> = {
  en: 'English',
  hi: 'हिन्दी'
};

export const roleLabels: Record<Language, Record<UserRole, string>> = {
  en: {
    fan: 'Fan',
    staff: 'Staff',
    organizer: 'Organizer',
    volunteer: 'Volunteer'
  },
  hi: {
    fan: 'फैन',
    staff: 'स्टाफ',
    organizer: 'आयोजक',
    volunteer: 'स्वयंसेवक'
  }
};

export const uiText = {
  en: {
    appName: 'StadiumAI',
    subtitle: 'Intelligent Tournament Operations Assistant',
    heroTitle: 'AI control center for safer, faster stadium operations',
    heroBody:
      'Detect crowd pressure, guide fans indoors, support staff decisions, and answer multilingual match-day questions in local demo mode.',
    problemSolved: 'Solves crowd routing, venue navigation, staff coordination, emergency triage, and fan assistance for tournament venues.',
    aiCapabilities: 'Intent detection -> context analysis -> decision logic -> personalized recommendation.',
    demoMode: 'Demo mode',
    liveSimulation: 'Live simulation',
    paused: 'Paused',
    runDrill: 'Run emergency drill',
    acknowledge: 'Acknowledge alerts',
    chooseRole: 'Choose role',
    language: 'Language',
    stadiumMap: 'Live stadium map',
    crowdStatus: 'Live crowd status',
    aiAlerts: 'AI alerts',
    analytics: 'Stadium analytics',
    assistant: 'Fan and operations assistant',
    askPlaceholder: 'Ask about exits, crowds, medical help, seats, food, or staff actions',
    send: 'Send',
    quickPrompts: 'Quick prompts',
    navigation: 'Indoor navigation',
    from: 'From',
    to: 'To',
    findRoute: 'Find route',
    selectedZone: 'Selected zone',
    recommendations: 'Operational recommendations',
    routeReady: 'Route ready',
    minutes: 'min',
    accessibleRoute: 'Accessible route',
    currentMatch: 'Current match',
    attendance: 'Attendance',
    status: 'Status',
    nextUpdate: 'Next update',
    noAlerts: 'No unresolved critical alerts',
    inputError: 'Please enter a question between 2 and 400 characters.',
    promptExit: 'Where is the nearest exit?',
    promptCrowd: 'Crowd is high near Gate B',
    promptMedical: 'I need medical help near my seat',
    promptAccessible: 'Show wheelchair accessible route to Section 122',
    promptMatch: 'What is the match status?',
    promptStaff: 'Where should volunteers go now?'
  },
  hi: {
    appName: 'StadiumAI',
    subtitle: 'बुद्धिमान टूर्नामेंट ऑपरेशंस असिस्टेंट',
    heroTitle: 'सुरक्षित और तेज स्टेडियम संचालन के लिए AI कंट्रोल सेंटर',
    heroBody:
      'लोकल डेमो मोड में भीड़ दबाव पहचानें, फैंस को रास्ता दिखाएं, स्टाफ निर्णयों में मदद करें और बहुभाषी मैच-डे सवालों के जवाब दें।',
    problemSolved: 'टूर्नामेंट venues के लिए भीड़ रूटिंग, नेविगेशन, स्टाफ समन्वय, आपात triage और फैन सहायता हल करता है।',
    aiCapabilities: 'Intent detection -> context analysis -> decision logic -> personalized recommendation.',
    demoMode: 'डेमो मोड',
    liveSimulation: 'लाइव सिमुलेशन',
    paused: 'रुका हुआ',
    runDrill: 'आपात ड्रिल चलाएं',
    acknowledge: 'अलर्ट स्वीकार करें',
    chooseRole: 'भूमिका चुनें',
    language: 'भाषा',
    stadiumMap: 'लाइव स्टेडियम मैप',
    crowdStatus: 'लाइव भीड़ स्थिति',
    aiAlerts: 'AI अलर्ट',
    analytics: 'स्टेडियम एनालिटिक्स',
    assistant: 'फैन और ऑपरेशंस असिस्टेंट',
    askPlaceholder: 'निकास, भीड़, मेडिकल मदद, सीट, खाना या स्टाफ कार्रवाई पूछें',
    send: 'भेजें',
    quickPrompts: 'त्वरित प्रश्न',
    navigation: 'इनडोर नेविगेशन',
    from: 'से',
    to: 'तक',
    findRoute: 'रूट खोजें',
    selectedZone: 'चयनित ज़ोन',
    recommendations: 'ऑपरेशनल सिफारिशें',
    routeReady: 'रूट तैयार',
    minutes: 'मिनट',
    accessibleRoute: 'सुलभ रूट',
    currentMatch: 'वर्तमान मैच',
    attendance: 'दर्शक',
    status: 'स्थिति',
    nextUpdate: 'अगला अपडेट',
    noAlerts: 'कोई अनसुलझा critical alert नहीं',
    inputError: 'कृपया 2 से 400 अक्षरों के बीच सवाल लिखें।',
    promptExit: 'सबसे नजदीकी निकास कहां है?',
    promptCrowd: 'गेट B के पास भीड़ ज्यादा है',
    promptMedical: 'मेरी सीट के पास मेडिकल मदद चाहिए',
    promptAccessible: 'सेक्शन 122 तक wheelchair accessible route दिखाएं',
    promptMatch: 'मैच की स्थिति क्या है?',
    promptStaff: 'स्वयंसेवकों को अभी कहां जाना चाहिए?'
  }
} as const;
