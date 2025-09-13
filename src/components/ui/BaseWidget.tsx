'use client';

import { X } from 'lucide-react';
import { ReactNode } from 'react';

interface BaseWidgetProps {
  title: string;
  onRemove: () => void;
  children: ReactNode;
  className?: string;
  height?: string;
}

export function BaseWidget({ 
  title, 
  onRemove, 
  children, 
  className = "",
  height = "h-[240px]" 
}: BaseWidgetProps) {
  return (
    <div className={`group relative bg-white border border-gray-200 rounded-lg p-4 ${height} ${className}`}>
      <button
        className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity z-10"
        onClick={onRemove}
        aria-label={`Remove ${title} widget`}
      >
        <X className="h-4 w-4" />
      </button>
      
      <h3 className="text-sm font-medium text-gray-900 mb-3">{title}</h3>
      
      <div className="h-[calc(100%-2rem)]">
        {children}
      </div>
    </div>
  );
}