# 🏟 StadiumAI - Challenge 4 Smart Stadiums & Tournament Operations

## Competition Alignment

This project is built specifically for Challenge 4: Smart Stadiums & Tournament Operations.

StadiumAI focuses on solving real-world tournament venue challenges by combining AI-assisted decision making, smart crowd management, accessibility support, emergency response, and operational intelligence into one unified platform.

## Real World Impact

During large sporting events like FIFA World Cup 2026, stadium teams must manage:

- Thousands of fans entering and exiting venues
- Crowd congestion and safety risks
- Emergency situations
- Accessibility requirements
- Volunteer and staff coordination
- Multilingual visitor support

StadiumAI helps organizers move from reactive management to proactive AI-powered operations.

## Target Users

- Stadium operators
- Tournament organizers
- Security teams
- Volunteers
- Fans and visitors
- Accessibility support teams

## Innovation Highlights

✔ AI-powered operational recommendations  
✔ Crowd-aware indoor routing  
✔ Emergency simulation workflow  
✔ Multilingual stadium assistant  
✔ Accessibility-first design  
✔ Secure local AI decision engine  

Live deployment: https://competition-final-validation-rules.vercel.app

## Challenge Vertical
Smart Stadiums & Tournament Operations

## Problem Statement
Tournament venues need fast decisions across crowd flow, indoor navigation, emergency response, accessibility, volunteer coordination, and fan support. Manual tools often leave organizers reacting late and fans searching for help in crowded areas.

## Solution Overview
StadiumAI is a production-ready React + TypeScript dashboard for FIFA World Cup 2026 style stadium operations. It combines a live-looking operations map, crowd analytics, AI alerts, indoor routing, and a multilingual assistant for fans, volunteers, staff, and organizers.

The app works fully in local demo mode with no external API key. Judges can open it, click every control, ask real stadium questions, switch languages, run an emergency drill, calculate routes, and inspect operational recommendations immediately.

## AI Logic Explanation
The assistant uses a local AI decision engine in `src/utils/aiEngine.ts`:

User Input  
↓  
Input validation and sanitization  
↓  
Intent detection  
↓  
Context analysis from zones, facilities, role, selected map zone, and match data  
↓  
Decision logic for routing, crowd control, emergency, accessibility, match, or staff operations  
↓  
Personalized recommendation with actions, severity, evidence, and optional route

Supported intents:
- Navigation
- Crowd Control
- Emergency
- Accessibility
- Match Assistance
- Staff Operations

## Features
- Smart AI chat assistant with intent-aware logical responses
- Dynamic crowd management for gates, concourses, exits, food, medical, restroom, and seating zones
- Indoor navigation with weighted route calculation and crowd avoidance
- English and Hindi language switching across UI and assistant prompts
- Organizer dashboard with analytics, alerts, recommendations, match status, and drill workflow
- Local demo mode that works without external services
- Keyboard-accessible controls, semantic landmarks, ARIA labels, visible focus states, and responsive layout

## Tech Stack
- React 18
- TypeScript
- Tailwind CSS
- Vite
- Vitest
- React Testing Library
- ESLint

## Architecture
```text
src/
  components/        Reusable dashboard, assistant, map, alert, common state, and navigation UI
    ai/              Assistant and recommendation cards
    alerts/          Alert panel and emergency drill cards
    common/          Error boundary, loading, and empty states
    stadium/         Stadium map, zone cards, and crowd status rows
  data/              Stadium zones, facilities, navigation graph, match info, i18n labels
  hooks/             Live demo crowd simulation
  pages/             Main dashboard composition
  tests/             Unit and component tests
  types/             Centralized AI, stadium, and navigation types
  utils/             AI engine, routing, crowd recommendations, sanitization, formatting
```

## Performance Optimizations
✔ React memoization for reusable map, alert, analytics, assistant, badge, and control components  
✔ Optimized rendering with stable callbacks and memoized derived dashboard data  
✔ Cached AI calculations through structured local context, indexed zones, and reusable crowd analysis  
✔ Efficient routing algorithm using cached navigation indexes and priority-queue pathfinding  
✔ Error boundaries around the main dashboard with safe recovery UI  
✔ Type-safe architecture with centralized `src/types/` models and no `any` usage  
✔ Performance testing for AI response speed, route calculation speed, and large crowd data handling

## How AI Assistant Works
Example: `Crowd is high near Gate B`

1. Sanitizes the input.
2. Detects `crowd-control` intent using English/Hindi signals.
3. Reads live zone data and finds Gate B crowd pressure.
4. Finds lower-crowd alternatives such as Gate A.
5. Returns a role-aware recommendation for fan routing or staff deployment.

Example: `Where is the nearest exit?`

1. Detects `navigation` intent.
2. Infers an exit destination.
3. Uses weighted route calculation from the selected map zone.
4. Penalizes high-crowd zones.
5. Returns a route, estimated minutes, accessibility status, and safety actions.

## Security Measures
- Input validation and sanitization for assistant messages
- No `dangerouslySetInnerHTML`
- No API keys, tokens, or credentials in the repository
- `.env.example` documents optional local settings only
- External GenAI integration is intentionally optional and must go through a server-side gateway
- Safe fallback responses for invalid or unclear requests

## Accessibility Features
- Semantic `header`, `main`, `section`, headings, labels, and forms
- Keyboard-accessible buttons, selects, chat form, map zones, and alert actions
- `aria-live` regions for assistant and alert updates
- `aria-pressed` on toggles and role/language controls
- Skip link and visible focus states
- High-contrast text and status colors
- Responsive mobile layout
- Reduced-motion CSS support

## Testing
Automated tests cover:
- Chat assistant responses
- Language switching
- Navigation route calculation
- Crowd recommendation logic
- Component rendering and clickable workflows
- Performance budgets for AI, routing, and crowd analytics
- Edge cases for Hindi, emergency, invalid routes, accessibility routing, and malformed input

Run:

```bash
npm install
npm run lint
npm test
npm run build
```

## Installation Steps
1. Install Node.js 18.18 or newer.
2. Run `npm install`.
3. Start development with `npm run dev`.
4. Open the local URL printed by Vite.
5. Run `npm run lint`, `npm test`, and `npm run build` before deployment.

## Deployment
The app is a static Vite build and is ready for Vercel or Netlify.

Verified production URL: https://competition-final-validation-rules.vercel.app

Vercel:
- Build command: `pnpm run build`
- Output directory: `dist`
- Install command: `pnpm install`

Netlify:
- `netlify.toml` is included.
- Build command: `pnpm run build`
- Publish directory: `dist`

## Assumptions
- Stadium data is simulated for reliable judging without external APIs.
- Crowd percentages represent live sensor or camera-derived estimates in a real deployment.
- Match information is local sample data for demo mode.
- Optional external GenAI support would be added through a secure backend, not exposed in the browser.

## Future Improvements
- Connect to venue IoT sensors and turnstile counts
- Add real GIS indoor map imports
- Integrate push notifications for staff radios and volunteer devices
- Add more tournament languages
- Add server-side GenAI gateway with audit logging and human approval for critical actions
