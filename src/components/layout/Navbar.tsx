'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Compass, Search, GraduationCap } from 'lucide-react';
import SearchModal from '../search/SearchModal';

export default function Navbar() {
  const pathname = usePathname();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Keyboard shortcut listener (CMD/CTRL + K) to open search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition-colors">
              <GraduationCap className="h-7 w-7" />
              <span className="font-bold text-xl tracking-tight text-white">
                coding<span className="text-indigo-400">sick</span>
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
              <Link
                href="/roadmaps"
                className={`transition-colors hover:text-white flex items-center gap-1.5 ${
                  pathname.startsWith('/roadmaps') ? 'text-white' : ''
                }`}
              >
                <Compass className="h-4 w-4" />
                Roadmaps
              </Link>
            </nav>
          </div>

          {/* Right section (Search + Stats) */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center gap-2 h-9 w-40 lg:w-56 px-3 rounded-lg border border-border bg-zinc-900/50 hover:bg-zinc-800/50 hover:border-zinc-700 text-left text-xs text-muted-foreground transition-all cursor-pointer"
            >
              <Search className="h-3.5 w-3.5" />
              <span>Search roadmaps...</span>
              <kbd className="hidden lg:inline-flex ml-auto h-5 select-none items-center gap-0.5 rounded border border-zinc-700 bg-zinc-800 px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
                <span className="text-xs">⌘</span>K
              </kbd>
            </button>
            
            <Link 
              href="/roadmaps" 
              className="hidden sm:inline-flex h-9 items-center justify-center rounded-lg bg-indigo-600 px-4 text-xs font-semibold text-white transition-all hover:bg-indigo-500 shadow-lg shadow-indigo-600/10 cursor-pointer"
            >
              Explore Paths
            </Link>
          </div>
        </div>
      </header>

      {/* Global Search Dialog */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
