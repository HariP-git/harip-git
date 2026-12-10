import { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Home,
  User,
  LayoutGrid,
  FolderKanban,
  Briefcase,
  Trophy,
  GraduationCap,
  FileText,
  Mail,
  Sun,
  Moon,
  Menu,
  X,
  ArrowRight,
} from 'lucide-react';
import { PORTFOLIO_DATA, NavItem } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_ICON_MAP: Record<string, typeof Home> = {
  home: Home,
  about: User,
  skills: LayoutGrid,
  projects: FolderKanban,
  experience: Briefcase,
  awards: Trophy,
  education: GraduationCap,
  resume: FileText,
  contact: Mail,
};

export function Navbar({
  activeSection,
  onNavigate,
  isDark,
  onToggleTheme,
}: NavbarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const filteredSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PORTFOLIO_DATA.navigation;
    return PORTFOLIO_DATA.navigation.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.sectionTitle.toLowerCase().includes(q) ||
        item.keywords.some((kw) => kw.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  useEffect(() => {
    setHighlightedIndex(0);
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectSection = (item: NavItem) => {
    onNavigate(item.id);
    setSearchQuery('');
    setSearchFocused(false);
    setMobileMenuOpen(false);
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        filteredSections.length > 0 ? (prev + 1) % filteredSections.length : 0
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        filteredSections.length > 0
          ? (prev - 1 + filteredSections.length) % filteredSections.length
          : 0
      );
    } else if (e.key === 'Enter' && filteredSections.length > 0) {
      e.preventDefault();
      handleSelectSection(filteredSections[highlightedIndex] || filteredSections[0]);
    } else if (e.key === 'Escape') {
      setSearchFocused(false);
      (e.target as HTMLInputElement).blur();
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-[#E6E0F7] bg-white/95 backdrop-blur-md shadow-[0_4px_20px_-4px_rgba(118,83,214,0.08)] dark:border-[#302652] dark:bg-[#191430]/95 transition-colors duration-300">
      <div className="mx-auto flex h-[70px] max-w-[1480px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Logo + Search Sections Input */}
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="text-[22px] font-extrabold tracking-tight text-[#4C1D95] dark:text-[#C4B5FD] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7653D6] rounded-lg px-1"
            aria-label="Go to top — Home"
          >
            {PORTFOLIO_DATA.brand.logoText}
          </button>

          <div ref={searchContainerRef} className="relative hidden sm:block w-44 md:w-48 lg:w-44 xl:w-60">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#77738A] dark:text-[#A69DC7]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchFocused(true);
              }}
              onKeyDown={handleSearchKeyDown}
              placeholder="Search sections..."
              aria-label="Search portfolio sections"
              aria-expanded={searchFocused}
              className="w-full rounded-full border border-[#E6E0F7] bg-[#F7F6FC] py-2 pl-9 pr-4 text-xs font-medium text-[#25213D] placeholder:text-[#77738A] transition-all focus:border-[#7653D6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7653D6]/20 dark:border-[#342A58] dark:bg-[#231B42] dark:text-white dark:placeholder:text-[#9D93C2] dark:focus:bg-[#2A204E]"
            />

            <AnimatePresence>
              {searchFocused && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 right-0 top-[calc(100%+8px)] overflow-hidden rounded-2xl border border-[#E6E0F7] bg-white p-1.5 shadow-softPurple dark:border-[#342A58] dark:bg-[#1E173B]"
                  role="listbox"
                  aria-label="Matching sections"
                >
                  {filteredSections.length === 0 ? (
                    <div className="px-3 py-2.5 text-xs text-[#77738A] dark:text-[#A69DC7]">
                      No matching section found.
                    </div>
                  ) : (
                    filteredSections.map((item, idx) => {
                      const Icon = NAV_ICON_MAP[item.id] || Home;
                      const isSelected = idx === highlightedIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onMouseEnter={() => setHighlightedIndex(idx)}
                          onClick={() => handleSelectSection(item)}
                          className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition-colors ${
                            isSelected
                              ? 'bg-[#F0EBFF] text-[#4C1D95] dark:bg-[#31255C] dark:text-white'
                              : 'text-[#25213D] hover:bg-[#F7F6FC] dark:text-[#E6E0F7] dark:hover:bg-[#271E48]'
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <Icon className="h-3.5 w-3.5 text-[#7653D6] dark:text-[#A68BEF]" />
                            <span>
                              <span className="font-semibold block">{item.label}</span>
                              <span className="text-[10px] text-[#77738A] dark:text-[#A69DC7]">
                                {item.sectionTitle}
                              </span>
                            </span>
                          </span>
                          <ArrowRight className="h-3 w-3 opacity-60" />
                        </button>
                      );
                    })
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Center: Nine Icon-Based Navigation Items */}
        <nav
          aria-label="Primary Portfolio Navigation"
          className="hidden lg:flex items-center gap-1 xl:gap-2.5"
        >
          {PORTFOLIO_DATA.navigation.map((item) => {
            const Icon = NAV_ICON_MAP[item.id] || Home;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectSection(item)}
                title={`${item.sectionTitle} — ${item.label}`}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative flex flex-col items-center justify-center rounded-xl px-2.5 py-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7653D6] xl:px-3 ${
                  isActive
                    ? 'text-[#4C1D95] dark:text-[#C4B5FD]'
                    : 'text-[#77738A] hover:bg-[#F0EBFF]/70 hover:text-[#4C1D95] dark:text-[#A69DC7] dark:hover:bg-[#29204B] dark:hover:text-white'
                }`}
              >
                <Icon
                  className={`h-[18px] w-[18px] transition-transform duration-200 group-hover:-translate-y-0.5 ${
                    isActive
                      ? 'text-[#7653D6] dark:text-[#A68BEF]'
                      : 'text-current'
                  }`}
                  strokeWidth={isActive ? 2.25 : 1.8}
                />
                <span className="mt-1 text-[11px] font-medium leading-none tracking-tight">
                  {item.label}
                </span>

                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute -bottom-[6px] left-2 right-2 h-[3px] rounded-full bg-gradient-to-r from-[#4C1D95] to-[#7653D6]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Appearance Toggle + Mobile Menu Button */}
        <div className="flex items-center gap-2.5">
          {/* Pill Light/Dark Toggle matching reference */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex items-center gap-1 rounded-full border border-[#E6E0F7] bg-[#F7F6FC] p-1 transition-colors hover:border-[#A68BEF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7653D6] dark:border-[#342A58] dark:bg-[#231B42]"
          >
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full transition-all ${
                !isDark
                  ? 'bg-white text-[#4C1D95] shadow-sm'
                  : 'text-[#A69DC7] hover:text-white'
              }`}
            >
              <Sun className="h-3.5 w-3.5" />
            </span>
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full transition-all ${
                isDark
                  ? 'bg-gradient-to-r from-[#4C1D95] to-[#7653D6] text-white shadow-sm'
                  : 'bg-[#4C1D95]/10 text-[#4C1D95]'
              }`}
            >
              <Moon className="h-3.5 w-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E6E0F7] bg-[#F7F6FC] text-[#4C1D95] transition-colors hover:bg-[#F0EBFF] lg:hidden dark:border-[#342A58] dark:bg-[#231B42] dark:text-[#C4B5FD]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[#E6E0F7] bg-white px-4 pb-4 pt-3 lg:hidden dark:border-[#302652] dark:bg-[#191430]"
          >
            {/* Mobile search */}
            <div className="relative mb-3 sm:hidden">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#77738A]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearchKeyDown}
                placeholder="Search sections..."
                aria-label="Search sections on mobile"
                className="w-full rounded-full border border-[#E6E0F7] bg-[#F7F6FC] py-2 pl-9 pr-4 text-xs font-medium text-[#25213D] focus:border-[#7653D6] focus:outline-none dark:border-[#342A58] dark:bg-[#231B42] dark:text-white"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              {filteredSections.map((item) => {
                const Icon = NAV_ICON_MAP[item.id] || Home;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectSection(item)}
                    className={`flex flex-col items-center justify-center rounded-xl border px-2 py-2.5 text-center transition-all ${
                      isActive
                        ? 'border-[#7653D6] bg-[#F0EBFF] text-[#4C1D95] dark:bg-[#2F2359] dark:text-white'
                        : 'border-[#E6E0F7] bg-[#F7F6FC]/60 text-[#77738A] hover:bg-[#F0EBFF] dark:border-[#342A58] dark:bg-[#221A40] dark:text-[#B4ACCF]'
                    }`}
                  >
                    <Icon className="h-4 w-4 text-[#7653D6] dark:text-[#A68BEF]" />
                    <span className="mt-1 text-[11px] font-medium">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
