import React from 'react';
import Link from 'next/link';
import { GraduationCap } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-zinc-950 text-muted-foreground py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Vision */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2 text-indigo-400">
              <GraduationCap className="h-6 w-6" />
              <span className="font-bold text-lg text-white">
                coding<span className="text-indigo-400">sick</span>
              </span>
            </Link>
            <p className="text-sm max-w-sm leading-relaxed">
              Understand what to learn, why it matters, when to learn it, and how technologies connect in the real world. Elevate yourself from syntax learner to product engineer.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Explore Paths</h3>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li>
                <Link href="/roadmaps/java-backend" className="hover:text-white transition-colors">
                  Java Backend Developer
                </Link>
              </li>
              <li>
                <Link href="/roadmaps/frontend" className="hover:text-white transition-colors">
                  Frontend Developer
                </Link>
              </li>
              <li>
                <Link href="/roadmaps/devops" className="hover:text-white transition-colors">
                  DevOps Engineer
                </Link>
              </li>
            </ul>
          </div>

          {/* Vision Statement */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 font-mono text-indigo-400">
              // NO CHEAT CODES
            </h3>
            <p className="text-xs leading-relaxed">
              We focus on depth and architecture instead of simple command sheets. Built to guide developers who want to understand engineering, not just watch tutorials.
            </p>
          </div>
        </div>

        <div className="border-t border-zinc-900 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {currentYear} codingsick. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="text-zinc-600">Static MVP Phase 1</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
