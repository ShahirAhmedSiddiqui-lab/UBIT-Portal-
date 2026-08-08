'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import {
  Home,
  BookOpen,
  Bell,
  User,
  Sliders
} from 'lucide-react';

export function BottomNav() {
  const pathname = usePathname();
  const { currentUser } = useAuth();
  const role = currentUser.role;
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setVisible(currentScrollY < lastScrollY || currentScrollY < 50);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Role-specific primary mobile navigation options per TRD/PRD
  const navItems = role === 'student'
    ? [
        { href: '/', label: 'Home', icon: Home },
        { href: '/materials', label: 'Classes', icon: BookOpen },
        { href: '/announcements', label: 'Notices', icon: Bell },
        { href: '/profile', label: 'Profile', icon: User },
      ]
    : role === 'teacher'
    ? [
        { href: '/', label: 'Home', icon: Home },
        { href: '/materials', label: 'Materials', icon: BookOpen },
        { href: '/teacher/manage', label: 'Manage', icon: Sliders },
        { href: '/profile', label: 'Profile', icon: User },
      ]
    : [
        // CR navigation
        { href: '/', label: 'Dashboard', icon: Home },
        { href: '/cr/manage', label: 'Manage', icon: Sliders },
        { href: '/announcements', label: 'Notices', icon: Bell },
        { href: '/profile', label: 'Profile', icon: User },
      ];

  return (
    <nav className={`fixed bottom-0 left-0 right-0 z-50 glass-nav border-t border-gray-200/80 pb-safe md:hidden transition-transform duration-300 ${visible ? 'translate-y-0' : 'translate-y-full'}`}>
      <div className="flex items-center justify-around h-14 max-w-md mx-auto px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.href === '/'
            ? pathname === '/' || pathname === '/dashboard'
            : pathname === item.href || pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center w-full h-full text-[11px] font-medium transition-colors ${
                isActive
                  ? 'text-[hsl(348,83%,28%)] font-bold'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 mb-0.5 transition-transform ${isActive ? 'scale-110' : ''}`} />
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[hsl(348,83%,28%)] rounded-full" />
                )}
              </div>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
