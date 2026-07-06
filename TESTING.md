# StadiumAI Testing Checklist

Verified production URL: https://competition-final-validation-rules.vercel.app

## Required Commands
Run before deployment:

```bash
npm install
npm run lint
npm test
npm run build
```

## Automated Coverage
- Chat assistant responses: `src/tests/aiEngine.test.ts`
- Language switching: `src/tests/components.test.tsx`
- Navigation logic: `src/tests/navigation.test.ts`
- Crowd recommendation logic: `src/tests/crowd.test.ts`
- Component rendering and clickable workflows: `src/tests/components.test.tsx`

## Manual Validation
Verified:

✓ Chat assistant working  
✓ Language switching working  
✓ Navigation working  
✓ Dashboard working  
✓ Mobile responsive  
✓ Accessibility checked  
✓ Build successful  
✓ Public Vercel deployment checked

## Judge Simulation Checklist
1. Homepage immediately explains the smart stadium problem, AI capabilities, and purpose.
2. English and Hindi buttons update real UI text and prompts.
3. Role buttons personalize assistant and operational recommendations.
4. Map zone buttons update the selected zone panel.
5. Demo mode button pauses/resumes the live-looking simulation.
6. Emergency drill button creates a real operational alert.
7. Acknowledge alerts button clears active alerts.
8. Navigation selectors and route button calculate a real route.
9. Assistant quick prompts and typed questions produce intent-based answers.
10. No placeholder sections, dead controls, exposed secrets, or required external APIs.
