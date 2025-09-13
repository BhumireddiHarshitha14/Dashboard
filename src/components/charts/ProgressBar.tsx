'use client';

import { useState } from 'react';

interface ProgressBarSegment {
  name: string;
  value: number;
  color: string;
  gradientColor?: string;
}

interface ProgressBarProps {
  data: ProgressBarSegment[];
  total: number;
  title: string;
  height?: number;
  showGradient?: boolean;
}

export function ProgressBar({ data, total, title, height = 10, showGradient = false }: ProgressBarProps) {
  const [hoveredSegment, setHoveredSegment] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      <div className="text-center py-2">
        <div className="text-3xl font-bold text-gray-900 tracking-tight">
          {total.toLocaleString()}
        </div>
        <div className="text-sm text-gray-600 mt-1 font-medium">{title}</div>
      </div>
      
      <div className="relative">
        <div 
          className="w-full bg-gray-100 rounded-xl overflow-hidden shadow-inner" 
          style={{ height }}
        >
          <div className="flex h-full">
            {data.map((segment) => {
              const percentage = total > 0 ? (segment.value / total) * 100 : 0;
              const isHovered = hoveredSegment === segment.name;
              const isAnyHovered = hoveredSegment !== null;
              
              return (
                <div
                  key={segment.name}
                  className="relative transition-all duration-300 cursor-pointer"
                  style={{
                    background: showGradient && segment.gradientColor
                      ? `linear-gradient(135deg, ${segment.color} 0%, ${segment.gradientColor} 100%)`
                      : segment.color,
                    width: `${percentage}%`,
                    opacity: isAnyHovered ? (isHovered ? 1 : 0.6) : 1,
                    transform: isHovered ? 'scaleY(1.1)' : 'scaleY(1)',
                    transformOrigin: 'center',
                  }}
                  onMouseEnter={() => setHoveredSegment(segment.name)}
                  onMouseLeave={() => setHoveredSegment(null)}
                  title={`${segment.name}: ${segment.value.toLocaleString()} (${percentage.toFixed(1)}%)`}
                >
                  {isHovered && (
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-10">
                      {segment.name}: {segment.value.toLocaleString()}
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-2 border-r-2 border-t-2 border-transparent border-t-gray-900"></div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {data.filter(item => item.value > 0).map((entry) => {
          const percentage = total > 0 ? (entry.value / total) * 100 : 0;
          const isHovered = hoveredSegment === entry.name;
          
          return (
            <div 
              key={entry.name} 
              className={`flex flex-col items-center p-2 rounded-lg border transition-all duration-200 cursor-pointer ${
                isHovered 
                  ? 'bg-gray-50 border-gray-300 shadow-sm' 
                  : 'bg-white border-gray-200 hover:border-gray-300'
              }`}
              onMouseEnter={() => setHoveredSegment(entry.name)}
              onMouseLeave={() => setHoveredSegment(null)}
            >
              <div 
                className="w-3 h-3 rounded-full mb-1 shadow-sm"
                style={{ 
                  background: showGradient && entry.gradientColor
                    ? `linear-gradient(135deg, ${entry.color} 0%, ${entry.gradientColor} 100%)`
                    : entry.color
                }}
              />
              <span className="text-xs font-medium text-gray-700">{entry.name}</span>
              <span className="text-sm font-bold text-gray-900">{entry.value.toLocaleString()}</span>
              <span className="text-xs text-gray-500">{percentage.toFixed(1)}%</span>
            </div>
          );
        })}
      </div>
      
      {hoveredSegment && (
        <div className="text-center">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 border border-blue-200">
            <span className="text-sm text-blue-800">
              Showing details for <span className="font-semibold">{hoveredSegment}</span>
            </span>
          </div>
        </div>
      )}
    </div>
  );
}