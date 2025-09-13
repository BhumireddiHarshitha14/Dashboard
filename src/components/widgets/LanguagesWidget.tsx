'use client';

import { X } from 'lucide-react';

interface LanguagesWidgetProps {
  onRemove: () => void;
}

interface Language {
  name: string;
  percentage: number;
  color: string;
}

export function LanguagesWidget({ onRemove }: LanguagesWidgetProps) {
  const languages: Language[] = [
    { name: 'Rust', percentage: 89.6, color: '#DEA584' },
    { name: 'CSS', percentage: 9.1, color: '#563D7C' },
    { name: 'JavaScript', percentage: 1.3, color: '#F1E05A' },
  ];

  const totalPercentage = languages.reduce((sum, lang) => sum + lang.percentage, 0);

  return (
    <div className="group relative bg-gray-900 border border-gray-800 rounded-xl p-6 h-full min-h-[200px] shadow-lg hover:shadow-xl transition-all duration-300">
      <button
        className="absolute top-4 right-4 text-gray-500 hover:text-gray-300 opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110 z-10"
        onClick={onRemove}
      >
        <X className="h-4 w-4" />
      </button>
      
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-white mb-4">Languages</h3>
        
        <div className="mb-4">
          <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
            <div className="flex h-full">
              {languages.map((language) => (
                <div
                  key={language.name}
                  className="transition-all duration-300 hover:brightness-110"
                  style={{
                    backgroundColor: language.color,
                    width: `${(language.percentage / totalPercentage) * 100}%`,
                  }}
                  title={`${language.name}: ${language.percentage}%`}
                />
              ))}
            </div>
          </div>
        </div>
        
        <div className="space-y-3">
          {languages.map((language) => (
            <div key={language.name} className="flex items-center space-x-3">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: language.color }}
              />
              <span className="text-white font-medium text-sm">
                {language.name}
              </span>
              <span className="text-gray-300 text-sm ml-auto">
                {language.percentage}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}