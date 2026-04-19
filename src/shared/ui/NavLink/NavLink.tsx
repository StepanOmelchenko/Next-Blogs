'use client';

import { ReactNode } from 'react';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavLinkProps {
  href: string;
  children: ReactNode;
  exact?: boolean;
  className?: string;
  activeClassName?: string;
  inactiveClassName?: string;
}

const baseClasses = 'text-sm font-medium transition-colors';

export function NavLink({
  href,
  children,
  exact = false,
  className = '',
  activeClassName = 'text-blue-600 dark:text-blue-400',
  inactiveClassName = 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white',
}: NavLinkProps) {
  const pathname = usePathname();

  const isActive = exact
    ? pathname === href
    : pathname?.startsWith(href) && (href !== '/' || pathname === '/');

  const combinedClassName = `${baseClasses} ${className} ${
    isActive ? activeClassName : inactiveClassName
  }`.trim();

  return (
    <Link href={href} className={combinedClassName}>
      {children}
    </Link>
  );
}
