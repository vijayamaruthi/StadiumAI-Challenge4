import { roleLabels } from '../data/i18n';
import type { Language, UserRole } from '../types';
import { cn } from '../utils/format';

interface RoleSelectorProps {
  language: Language;
  role: UserRole;
  onChange: (role: UserRole) => void;
  label: string;
}

const roles: UserRole[] = ['fan', 'staff', 'organizer', 'volunteer'];

export function RoleSelector({ language, role, onChange, label }: RoleSelectorProps) {
  return (
    <div aria-label={label} className="grid grid-cols-2 gap-2 sm:flex" role="group">
      {roles.map((item) => (
        <button
          key={item}
          type="button"
          aria-pressed={role === item}
          className={cn(
            'rounded-lg border px-3 py-2 text-sm font-bold transition',
            role === item
              ? 'border-teal-700 bg-teal-700 text-white'
              : 'border-zinc-300 bg-white text-zinc-900 hover:border-teal-700'
          )}
          onClick={() => onChange(item)}
        >
          {roleLabels[language][item]}
        </button>
      ))}
    </div>
  );
}
