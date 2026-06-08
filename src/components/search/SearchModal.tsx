'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import MiniSearch from 'minisearch';
import { Search, Compass, FileText, X } from 'lucide-react';
import { SearchItem } from '@/lib/content';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchItem[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [allItems, setAllItems] = useState<SearchItem[]>([]);
  const searchIndexRef = useRef<MiniSearch<SearchItem> | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Fetch search items when modal is mounted/opened
  useEffect(() => {
    if (!isOpen) return;

    const fetchSearchItems = async () => {
      try {
        const res = await fetch('/api/search');
        if (!res.ok) throw new Error('Failed to fetch search index');
        const data: SearchItem[] = await res.json();
        setAllItems(data);

        // Initialize MiniSearch
        const miniSearch = new MiniSearch<SearchItem>({
          fields: ['title', 'description'],
          storeFields: ['title', 'description', 'type', 'path'],
          searchOptions: {
            boost: { title: 2 },
            fuzzy: 0.2,
            prefix: true,
          },
        });

        miniSearch.addAll(data);
        searchIndexRef.current = miniSearch;
      } catch (err) {
        console.error('Error fetching search index:', err);
      }
    };

    fetchSearchItems();
    setQuery('');
    setResults([]);
    setSelectedIndex(0);
    
    // Focus input field on animation frame delay
    const timer = setTimeout(() => inputRef.current?.focus(), 50);
    return () => clearTimeout(timer);
  }, [isOpen]);

  // Handle queries
  useEffect(() => {
    if (!query) {
      // Show default featured suggestions (roadmaps first)
      setResults(allItems.slice(0, 5));
      setSelectedIndex(0);
      return;
    }

    if (searchIndexRef.current) {
      const searchResults = searchIndexRef.current.search(query) as unknown as SearchItem[];
      setResults(searchResults);
      setSelectedIndex(0);
    }
  }, [query, allItems]);

  // Handle closing modal on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
      document.body.style.overflow = 'hidden'; // Lock background scroll
    }
    
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  // Keyboard navigation inside search results
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (results.length > 0 ? (prev + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (results.length > 0 ? (prev - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (results[selectedIndex]) {
        router.push(results[selectedIndex].path);
        onClose();
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 pt-20 sm:pt-32 px-4 backdrop-blur-sm">
      <div
        ref={modalRef}
        onKeyDown={handleKeyDown}
        className="w-full max-w-xl overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 shadow-2xl transition-all"
      >
        {/* Search Input */}
        <div className="relative flex items-center border-b border-zinc-900 px-4 py-3">
          <Search className="h-5 w-5 text-muted-foreground mr-3" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Type a technology or path name..."
            className="h-10 w-full bg-transparent text-sm text-white placeholder-muted-foreground focus:outline-none"
          />
          <button
            onClick={onClose}
            className="rounded p-1 hover:bg-zinc-900 text-muted-foreground hover:text-white transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[360px] overflow-y-auto p-2">
          {results.length > 0 ? (
            <div className="space-y-1">
              <p className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase px-3 py-2">
                {query ? 'Search Results' : 'Featured Paths & Topics'}
              </p>
              {results.map((item, idx) => (
                <div
                  key={item.path + idx}
                  onClick={() => {
                    router.push(item.path);
                    onClose();
                  }}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all ${
                    idx === selectedIndex
                      ? 'bg-indigo-600/10 text-indigo-400 border-l-2 border-indigo-500'
                      : 'hover:bg-zinc-900/60 text-zinc-300'
                  }`}
                  onMouseEnter={() => setSelectedIndex(idx)}
                >
                  {item.type === 'roadmap' ? (
                    <Compass className="h-4 w-4 text-indigo-500 flex-shrink-0" />
                  ) : (
                    <FileText className="h-4 w-4 text-zinc-500 flex-shrink-0" />
                  )}
                  <div className="flex flex-col min-w-0">
                    <span className="text-sm font-medium text-white truncate">{item.title}</span>
                    <span className="text-xs text-muted-foreground truncate">{item.description}</span>
                  </div>
                  <span className="ml-auto text-[10px] font-semibold tracking-wider uppercase text-zinc-600">
                    {item.type}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-12 text-center text-sm text-muted-foreground">
              No results found for &ldquo;<span className="text-white font-medium">{query}</span>&rdquo;
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="flex items-center justify-between border-t border-zinc-900 px-4 py-2 text-[10px] text-zinc-500 bg-zinc-950/50">
          <span className="flex items-center gap-1">
            Use <kbd className="bg-zinc-900 px-1 rounded">↑↓</kbd> to navigate, <kbd className="bg-zinc-900 px-1 rounded">Enter</kbd> to select
          </span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
