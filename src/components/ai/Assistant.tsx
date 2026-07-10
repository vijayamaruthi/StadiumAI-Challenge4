import { type ChangeEvent, type FormEvent, memo, useCallback, useMemo, useState } from 'react';
import { uiText } from '../../data/i18n';
import type { AssistantContext, AssistantResponse, ChatMessage, Language, MatchInfo, NavigationPoint, StadiumZone, UserRole } from '../../types';
import { processAssistantMessage } from '../../utils/aiEngine';
import { validateUserInput } from '../../utils/sanitize';
import { LoadingSpinner } from '../common/LoadingSpinner';

interface AssistantProps {
  language: Language;
  role: UserRole;
  selectedZoneId: string;
  zones: StadiumZone[];
  navigationPoints: NavigationPoint[];
  facilities: AssistantContext['facilities'];
  matchInfo: MatchInfo;
}

function createAssistantText(response: AssistantResponse): string {
  const actions = response.actions.length > 0 ? `\nActions: ${response.actions.join(' ')}` : '';
  return `${response.summary}\n${response.recommendation}${actions}`;
}

function createMessage(
  sender: ChatMessage['sender'],
  text: string,
  intent?: ChatMessage['intent'],
  severity?: ChatMessage['severity']
): ChatMessage {
  return {
    id: `${sender}-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    sender,
    text,
    intent,
    severity
  };
}

function AssistantComponent({
  language,
  role,
  selectedZoneId,
  zones,
  navigationPoints,
  facilities,
  matchInfo
}: AssistantProps) {
  const text = uiText[language];
  const [input, setInput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      sender: 'assistant',
      text:
        'StadiumAI is online in local demo mode. Ask for routes, crowd guidance, emergency help, accessibility support, match status, or staff actions.',
      intent: 'unknown',
      severity: 'info'
    }
  ]);

  const context = useMemo<AssistantContext>(
    () => ({
      role,
      language,
      selectedZoneId,
      zones,
      facilities,
      navigationPoints,
      matchInfo,
      accessibleRouteRequired: false
    }),
    [facilities, language, matchInfo, navigationPoints, role, selectedZoneId, zones]
  );

  const prompts = useMemo(
    () => [text.promptExit, text.promptCrowd, text.promptMedical, text.promptAccessible, text.promptMatch, text.promptStaff],
    [text]
  );

  const submitQuestion = useCallback(
    (question: string) => {
      const validation = validateUserInput(question);

      if (!validation.ok) {
        setError(text.inputError);
        return;
      }

      setError(null);
      setIsProcessing(true);

      const response = processAssistantMessage(validation.value, context);
      setMessages((current) => [
        ...current,
        createMessage('user', validation.value),
        createMessage('assistant', createAssistantText(response), response.intent, response.severity)
      ]);
      setInput('');
      setIsProcessing(false);
    },
    [context, text.inputError]
  );

  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      submitQuestion(input);
    },
    [input, submitQuestion]
  );

  const handleInputChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setInput(event.target.value);
  }, []);

  return (
    <section aria-labelledby="assistant-title" className="rounded-lg border border-zinc-200 bg-white p-4 shadow-panel">
      <h2 id="assistant-title" className="text-xl font-black text-ink">
        {text.assistant}
      </h2>

      <div className="mt-4 max-h-[420px] overflow-y-auto rounded-lg border border-zinc-200 bg-zinc-50 p-3" aria-live="polite">
        {messages.map((message) => (
          <article
            key={message.id}
            className={`mb-3 rounded-lg p-3 text-sm ${
              message.sender === 'user' ? 'ml-auto bg-teal-700 text-white' : 'mr-auto bg-white text-zinc-900 shadow-sm'
            }`}
          >
            <p className="font-bold capitalize">{message.sender}</p>
            {message.text.split('\n').map((line, index) => (
              <p key={`${message.id}-${index}`} className="mt-1 whitespace-pre-wrap">
                {line}
              </p>
            ))}
            {message.intent && message.intent !== 'unknown' && <p className="mt-2 text-xs font-bold">Intent: {message.intent}</p>}
          </article>
        ))}
        {isProcessing && <LoadingSpinner label={language === 'hi' ? 'AI सोच रहा है' : 'AI is thinking'} />}
      </div>

      <form className="mt-4 flex flex-col gap-2 sm:flex-row" onSubmit={handleSubmit}>
        <label className="sr-only" htmlFor="assistant-input">
          {text.assistant}
        </label>
        <input
          id="assistant-input"
          className="min-h-11 flex-1 rounded-lg border border-zinc-300 px-3 py-2 text-zinc-950"
          maxLength={400}
          placeholder={text.askPlaceholder}
          value={input}
          onChange={handleInputChange}
        />
        <button type="submit" className="rounded-lg bg-emerald-700 px-5 py-3 text-sm font-black text-white hover:bg-emerald-800">
          {text.send}
        </button>
      </form>

      {error && (
        <p className="mt-2 rounded-lg border border-rose-700 bg-rose-50 p-2 text-sm font-bold text-rose-950" role="alert">
          {error}
        </p>
      )}

      <div className="mt-4">
        <h3 className="text-sm font-black text-ink">{text.quickPrompts}</h3>
        <div className="mt-2 flex flex-wrap gap-2">
          {prompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-bold text-zinc-900 hover:border-emerald-700"
              onClick={() => submitQuestion(prompt)}
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export const Assistant = memo(AssistantComponent);
