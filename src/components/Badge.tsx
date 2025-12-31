interface BadgeProps {
  text: string;
  variant?: 'lead' | 'organizer' | 'winner' | 'finalist' | 'contributor' | 'mentor' | 'important' | 'event' | 'result' | 'open-source' | 'in-progress' | 'core';
}

export function Badge({ text, variant = 'core' }: BadgeProps) {
  const variants = {
    lead: 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-sm',
    organizer: 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-sm',
    core: 'bg-gradient-to-r from-blue-400 to-blue-500 text-white shadow-sm',
    winner: 'bg-gradient-to-r from-amber-400 to-amber-500 text-white shadow-sm',
    finalist: 'bg-gradient-to-r from-orange-400 to-orange-500 text-white shadow-sm',
    contributor: 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-sm',
    mentor: 'bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-sm',
    important: 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-sm',
    event: 'bg-gradient-to-r from-indigo-500 to-indigo-600 text-white shadow-sm',
    result: 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-sm',
    'open-source': 'bg-gradient-to-r from-gray-600 to-gray-700 text-white shadow-sm',
    'in-progress': 'bg-gradient-to-r from-gray-400 to-gray-500 text-white shadow-sm',
  };

  return (
    <span className={`px-2.5 py-1 rounded-md text-xs font-semibold ${variants[variant]}`}>
      {text}
    </span>
  );
}