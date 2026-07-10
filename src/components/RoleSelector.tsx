import { memo, useCallback } from 'react';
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

function RoleSelectorComponent({ language, role, onChange, label }: RoleSelectorProps) {
  const handleFan = useCallback(() => onChange('fan'), [onChange]);
  const handleStaff = useCallback(() => onChange('staff'), [onChange]);
  const handleOrganizer = useCallback(() => onChange('organizer'), [onChange]);
  const handleVolunteer = useCallback(() => onChange('volunteer'), [onChange]);
  const roleHandlers: Record<UserRole, () => void> = {
    fan: handleFan,
    staff: handleStaff,
    organizer: handleOrganizer,
    volunteer: handleVolunteer
  };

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
          onClick={roleHandlers[item]}
        >
          {roleLabels[language][item]}
        </button>
      ))}
    </div>
  );
}

export const RoleSelector = memo(RoleSelectorComponent);
