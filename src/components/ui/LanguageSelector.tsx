'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { LanguageCode } from '@/types';
import { Globe, Check, ChevronDown } from 'lucide-react';

export const LanguageSelector: React.FC<{ variant?: 'navbar' | 'footer' | 'dropdown' }> = ({
  variant = 'navbar',
}) => {
  const { language, setLanguage } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const languages: { code: LanguageCode; label: string; nativeName: string }[] = [
    { code: 'en', label: 'English', nativeName: 'English' },
    { code: 'hi', label: 'Hindi', nativeName: 'हिन्दी' },
    { code: 'te', label: 'Telugu', nativeName: 'తెలుగు' },
    { code: 'ta', label: 'Tamil', nativeName: 'தமிழ்' },
    { code: 'kn', label: 'Kannada', nativeName: 'ಕನ್ನಡ' },
    { code: 'mr', label: 'Marathi', nativeName: 'मराठी' },
    { code: 'bn', label: 'Bengali', nativeName: 'বাংলা' },
    { code: 'gu', label: 'Gujarati', nativeName: 'ગુજરાતી' },
  ];

  const current = languages.find((l) => l.code === language) || languages[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold transition ${
          variant === 'footer'
            ? 'bg-[#1E1E1E] hover:bg-[#252525] text-[#E0E0E0] border border-[#2E2E2E]'
            : 'bg-[#121212] hover:bg-[#1E1E1E] text-[#E0E0E0] hover:text-[#00E5FF] border border-[#2E2E2E]'
        }`}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <Globe className="w-3.5 h-3.5 text-[#00E5FF]" />
        <span>{current.nativeName}</span>
        <ChevronDown className="w-3 h-3 text-[#9E9E9E]" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-52 rounded-2xl bg-[#1E1E1E] border border-[#2E2E2E] shadow-2xl p-1.5 z-50 animate-in fade-in slide-in-from-top-2">
          <div className="px-3 py-1.5 text-[10px] uppercase font-bold tracking-wider text-[#00E5FF] border-b border-[#2E2E2E]">
            Select Language / भाषा चुनें
          </div>
          <div className="max-h-60 overflow-y-auto py-1 space-y-0.5">
            {languages.map((lang) => {
              const isSelected = lang.code === language;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => {
                    setLanguage(lang.code);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded-xl transition ${
                    isSelected
                      ? 'bg-[#6200EA] text-white font-bold shadow-indigo-sm'
                      : 'text-[#E0E0E0] hover:bg-[#121212] hover:text-[#00E5FF]'
                  }`}
                >
                  <div className="flex flex-col text-left">
                    <span className="font-semibold">{lang.nativeName}</span>
                    <span className="text-[10px] text-[#BDBDBD]">{lang.label}</span>
                  </div>
                  {isSelected && <Check className="w-3.5 h-3.5 text-[#00E5FF]" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
