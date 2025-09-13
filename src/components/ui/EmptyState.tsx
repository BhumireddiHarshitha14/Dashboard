'use client';

interface EmptyStateProps {
  message?: string;
  icon?: React.ComponentType<{ className?: string }>;
  className?: string;
}

function DefaultEmptyIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="3" y="3" width="18" height="18" rx="2" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 11l3 3L16 8" />
    </svg>
  );
}

export function EmptyState({ 
  message = "No graph data available!", 
  icon: Icon = DefaultEmptyIcon,
  className = ""
}: EmptyStateProps) {
  return (
    <div className={`flex items-center justify-center h-full ${className}`}>
      <div className="text-center">
        <div className="w-12 h-12 mb-3 mx-auto flex items-center justify-center">
          <Icon className="w-10 h-10 text-gray-300" />
        </div>
        <p className="text-xs text-gray-400">{message}</p>
      </div>
    </div>
  );
}