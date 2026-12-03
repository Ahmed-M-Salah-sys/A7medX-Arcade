'use client';

import Link from 'next/link';
import { User } from 'lucide-react';

interface MeetDeveloperButtonProps {
  developerName: string;
}

export function MeetDeveloperButton({ developerName }: MeetDeveloperButtonProps) {
  return (
    <Link
      href="/about"
      className="px-6 py-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 text-slate-800 dark:text-slate-200 font-semibold text-sm sm:text-base hover:bg-slate-100 dark:hover:bg-white/10 hover:border-purple-500/60 dark:hover:border-cyan-400/60 hover:text-purple-700 dark:hover:text-cyan-300 shadow-sm hover:shadow-md dark:hover:shadow-cyan-500/10 transition-all duration-200 flex items-center gap-2"
    >
      <User className="w-4 h-4 text-purple-500 dark:text-cyan-400" />
      <span>{`Meet ${developerName}`}</span>
    </Link>
  );
}
