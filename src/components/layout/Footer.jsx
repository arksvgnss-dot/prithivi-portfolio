import React from 'react';
import { profile } from '../../data/resume';

export default function Footer() {
  return (
    <footer className="border-t border-zinc-900/10 dark:border-white/[0.08] bg-white/75 dark:bg-[#0a0404]/90 backdrop-blur-md text-zinc-600 dark:text-white/65 transition-colors">
      <div className="w-full px-6 sm:px-10 lg:px-[7.8125vw] py-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="font-display text-2xl tracking-wider text-zinc-950 dark:text-white">
              <span>{profile.name}</span>
            </div>
            <p className="text-xs text-zinc-500 dark:text-white/55">
              UI/UX &amp; Product Designer @ {profile.company}
            </p>
          </div>

          <div className="text-xs text-zinc-500 dark:text-white/50 sm:text-right">
            <span>
              <span className="text-[#d91428] dark:text-[#e6192e] font-semibold">©</span>{' '}
              {new Date().getFullYear()} {profile.name}. All rights reserved.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
