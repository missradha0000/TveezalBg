import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Globe, Search } from 'lucide-react';
import type { SupportedLang } from '../i18n';

export type WorldLanguageCode = SupportedLang;

export interface WorldLanguageOption {
  code: WorldLanguageCode;
  shortLabel: string;
  fullLabel: string;
  rtl?: boolean;
  searchAliases: string;
}

export interface LanguageDropdownLabels {
  selectLanguageAria: string;
  searchLanguagePlaceholder: string;
  languagesListAria: string;
  noLanguageMatch: string;
  rtlTag: string;
}

export const WORLD_LANGUAGES: WorldLanguageOption[] = [
  { code: 'en', shortLabel: 'English', fullLabel: 'English', searchAliases: 'english en' },
  { code: 'hi', shortLabel: 'हिन्दी', fullLabel: 'हिन्दी — Hindi', searchAliases: 'hindi हिन्दी hi india' },
  { code: 'es', shortLabel: 'Español', fullLabel: 'Español — Spanish', searchAliases: 'spanish espanol español es' },
  { code: 'pt', shortLabel: 'Português', fullLabel: 'Português — Portuguese', searchAliases: 'portuguese portugues português pt brazil brasil' },
  { code: 'fr', shortLabel: 'Français', fullLabel: 'Français — French', searchAliases: 'french francais français fr' },
  { code: 'de', shortLabel: 'Deutsch', fullLabel: 'Deutsch — German', searchAliases: 'german deutsch de' },
  { code: 'ru', shortLabel: 'Русский', fullLabel: 'Русский — Russian', searchAliases: 'russian russkiy русский ru' },
  { code: 'ja', shortLabel: '日本語', fullLabel: '日本語 — Japanese', searchAliases: 'japanese nihongo 日本語 ja' },
  { code: 'ko', shortLabel: '한국어', fullLabel: '한국어 — Korean', searchAliases: 'korean 한국어 ko' },
  { code: 'zh-CN', shortLabel: '简体中文', fullLabel: '简体中文 — Chinese Simplified', searchAliases: 'chinese simplified 简体中文 zh-cn zh' },
  { code: 'zh-TW', shortLabel: '繁體中文', fullLabel: '繁體中文 — Chinese Traditional', searchAliases: 'chinese traditional 繁體中文 zh-tw zh' },
  { code: 'ar', shortLabel: 'العربية', fullLabel: 'العربية — Arabic', rtl: true, searchAliases: 'arabic العربية ar rtl' },
  { code: 'it', shortLabel: 'Italiano', fullLabel: 'Italiano — Italian', searchAliases: 'italian italiano it' },
  { code: 'tr', shortLabel: 'Türkçe', fullLabel: 'Türkçe — Turkish', searchAliases: 'turkish turkce türkçe tr' },
  { code: 'id', shortLabel: 'Bahasa Indonesia', fullLabel: 'Bahasa Indonesia — Indonesian', searchAliases: 'indonesian bahasa indonesia id' },
  { code: 'vi', shortLabel: 'Tiếng Việt', fullLabel: 'Tiếng Việt — Vietnamese', searchAliases: 'vietnamese tieng viet tiếng việt vi' },
  { code: 'th', shortLabel: 'ไทย', fullLabel: 'ไทย — Thai', searchAliases: 'thai ไทย th' },
  { code: 'pl', shortLabel: 'Polski', fullLabel: 'Polski — Polish', searchAliases: 'polish polski pl' },
  { code: 'nl', shortLabel: 'Nederlands', fullLabel: 'Nederlands — Dutch', searchAliases: 'dutch nederlands nl' },
  { code: 'uk', shortLabel: 'Українська', fullLabel: 'Українська — Ukrainian', searchAliases: 'ukrainian ukrayinska українська uk' },
  { code: 'fa', shortLabel: 'فارسی', fullLabel: 'فارسی — Persian', rtl: true, searchAliases: 'persian farsi فارسی fa rtl' },
  { code: 'bn', shortLabel: 'বাংলা', fullLabel: 'বাংলা — Bengali', searchAliases: 'bengali bangla বাংলা bn' },
  { code: 'mr', shortLabel: 'मराठी', fullLabel: 'मराठी — Marathi', searchAliases: 'marathi मराठी mr' },
  { code: 'ta', shortLabel: 'தமிழ்', fullLabel: 'தமிழ் — Tamil', searchAliases: 'tamil தமிழ் ta' },
];

export function isRtlLanguage(code: string): boolean {
  return code === 'ar' || code === 'fa';
}

interface LanguageDropdownProps {
  selectedCode: WorldLanguageCode;
  onSelect: (code: WorldLanguageCode) => void;
  variant?: 'navbar' | 'drawer';
  labels: LanguageDropdownLabels;
  getLocaleHref?: (code: WorldLanguageCode) => string;
  nativeNamesOnly?: boolean;
}

export function LanguageDropdown({
  selectedCode,
  onSelect,
  variant = 'navbar',
  labels,
  getLocaleHref,
  nativeNamesOnly = false,
}: LanguageDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement | null>(null);
  const menuPanelRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const activeLanguage = useMemo(
    () => WORLD_LANGUAGES.find((item) => item.code === selectedCode) || WORLD_LANGUAGES[0],
    [selectedCode]
  );

  const filteredLanguages = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return WORLD_LANGUAGES;
    return WORLD_LANGUAGES.filter(
      (item) =>
        item.fullLabel.toLowerCase().includes(normalized) ||
        item.shortLabel.toLowerCase().includes(normalized) ||
        item.code.toLowerCase().includes(normalized) ||
        item.searchAliases.toLowerCase().includes(normalized)
    );
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const focusTimer = window.setTimeout(() => {
      if (variant === 'drawer') {
        menuPanelRef.current?.scrollIntoView({ block: 'nearest' });
      }
      searchInputRef.current?.focus();
    }, 30);

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, variant]);

  const handleToggle = () => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) setQuery('');
      return next;
    });
  };

  const handlePick = (code: WorldLanguageCode) => {
    onSelect(code);
    setIsOpen(false);
    setQuery('');
  };

  const isDrawer = variant === 'drawer';

  return (
    <div ref={containerRef} className={`relative ${isDrawer ? 'w-full' : 'inline-block'}`}>
      <button
        type="button"
        onClick={handleToggle}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={labels.selectLanguageAria}
        className={
          isDrawer
            ? 'w-full min-h-[44px] flex items-center justify-between gap-2.5 bg-gray-50 hover:bg-gray-100 text-[#18181B] border border-gray-200 px-3.5 py-2.5 rounded-xl text-xs font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B]'
            : 'inline-flex items-center gap-1.5 lg:gap-2 bg-gray-100 hover:bg-gray-200/80 text-[#18181B] border border-gray-200 px-2.5 lg:px-3.5 py-1.5 rounded-full text-xs font-bold shadow-xs transition whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B]'
        }
      >
        <span className="inline-flex items-center gap-1.5 min-w-0">
          <Globe className="w-3.5 h-3.5 text-[#18181B] shrink-0" />
          <span className="truncate max-w-[90px] lg:max-w-[160px]">
            {isDrawer && !nativeNamesOnly ? activeLanguage.fullLabel : activeLanguage.shortLabel}
          </span>
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-gray-500 shrink-0 transition-transform duration-150 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div
          ref={menuPanelRef}
          className={
            isDrawer
              ? 'mt-2 w-full bg-white rounded-2xl shadow-xl border border-gray-200 p-2.5 z-50 text-[#18181B]'
              : 'absolute end-0 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-gray-200 p-2.5 z-50 text-[#18181B]'
          }
        >
          <div className="relative mb-2">
            <Search className="w-3.5 h-3.5 text-gray-400 absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={labels.searchLanguagePlaceholder}
              aria-label={labels.searchLanguagePlaceholder}
              className="w-full bg-gray-50 border border-gray-200 focus:border-[#FBBF24] rounded-xl ps-8 pe-3 py-2 text-xs text-[#18181B] placeholder:text-gray-400 outline-none"
            />
          </div>

          <ul
            role="listbox"
            aria-label={labels.languagesListAria}
            className="max-h-60 overflow-y-auto divide-y divide-gray-50 space-y-0.5 pe-0.5"
          >
            {filteredLanguages.length > 0 ? (
              filteredLanguages.map((item) => {
                const isSelected = item.code === activeLanguage.code;
                const optionLabel = nativeNamesOnly ? item.shortLabel : item.fullLabel;
                const optionClasses = `w-full text-start px-3 py-2 rounded-xl text-xs flex items-center justify-between gap-2 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B] ${
                  isSelected
                    ? 'bg-[#FEFCE8] text-[#18181B] font-extrabold border border-[#FBBF24]/60'
                    : 'text-gray-700 hover:bg-gray-50 font-semibold'
                }`;
                const optionContent = (
                  <>
                    <span className="truncate">{optionLabel}</span>
                    <span className="inline-flex items-center gap-1.5 shrink-0">
                      {item.rtl && (
                        <span className="text-[9px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded bg-gray-100 text-gray-500">
                          {labels.rtlTag}
                        </span>
                      )}
                      {isSelected && <Check className="w-3.5 h-3.5 text-[#7C3AED]" />}
                    </span>
                  </>
                );
                return (
                  <li key={item.code}>
                    {getLocaleHref ? (
                      <a
                        href={getLocaleHref(item.code)}
                        hrefLang={item.code}
                        role="option"
                        aria-selected={isSelected}
                        onClick={(e) => {
                          e.preventDefault();
                          handlePick(item.code);
                        }}
                        className={optionClasses}
                      >
                        {optionContent}
                      </a>
                    ) : (
                      <button
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => handlePick(item.code)}
                        className={optionClasses}
                      >
                        {optionContent}
                      </button>
                    )}
                  </li>
                );
              })
            ) : (
              <li className="px-3 py-4 text-center text-xs text-gray-500 font-medium">
                {labels.noLanguageMatch}
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
