'use client';

import * as React from 'react';
import Image from 'next/image';
import { useAuth } from '@/context/auth-context';
import LoginDialog from '@/components/login-dialog';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { LogOut, LayoutDashboard, HeartPulse, User } from 'lucide-react';

export default function Header() {
  const { user, logout } = useAuth();
  const [isLoginOpen, setIsLoginOpen] = React.useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div className="flex items-center gap-2">
            <Image src="/naivaidya-icon.jpeg" alt="Naivaidya logo" width={32} height={32} className="h-8 w-8 object-contain rounded-md" />
            <span className="text-xl font-semibold text-foreground tracking-tight">Naivaidya</span>
          </div>

          <div className="flex items-center gap-6">
            <nav className="hidden gap-8 lg:flex items-center">
              <a href="#hero" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
                Home
              </a>
              {user && (
                <a href="#dashboard" className="text-sm text-primary hover:text-primary/80 transition-colors font-medium flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                  Dashboard
                </a>
              )}
              <a href="#benefits" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
                Benefits
              </a>
              <a href="#how-it-works" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
                How It Works
              </a>
            </nav>

            <div className="flex items-center gap-3">
              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger className="cursor-pointer focus:outline-hidden">
                    <Avatar className="h-9 w-9 border border-white/10 ring-primary/20 transition-all hover:ring-4">
                      <AvatarImage src={user.picture} alt={user.name} />
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold text-xs uppercase">
                        {user.name.split(' ').map((n) => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56 border-white/10 bg-slate-950 p-1.5 text-foreground rounded-2xl shadow-xl">
                    <DropdownMenuLabel className="px-2.5 py-2">
                      <div className="flex flex-col space-y-0.5">
                        <p className="text-sm font-semibold leading-none">{user.name}</p>
                        <p className="text-xs text-foreground/50 truncate mt-0.5">{user.email}</p>
                        {user.isMock && (
                          <span className="inline-flex max-w-max items-center rounded-md bg-yellow-400/10 px-1.5 py-0.5 text-[9px] font-semibold text-yellow-500 ring-1 ring-inset ring-yellow-400/20 mt-1.5">
                            Simulated Google Account
                          </span>
                        )}
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator className="bg-white/5" />
                    <DropdownMenuItem asChild className="cursor-pointer py-2 rounded-lg text-foreground/80 focus:text-foreground focus:bg-white/5">
                      <a href="#dashboard" className="flex w-full items-center gap-2">
                        <LayoutDashboard className="h-4 w-4 text-cyan-400" />
                        <span>Care Dashboard</span>
                      </a>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer py-2 rounded-lg text-foreground/80 focus:text-foreground focus:bg-white/5">
                      <div className="flex w-full items-center gap-2">
                        <HeartPulse className="h-4 w-4 text-pink-400" />
                        <span>Health Profile</span>
                      </div>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className="bg-white/5" />
                    <DropdownMenuItem
                      onClick={logout}
                      className="cursor-pointer py-2 rounded-lg text-red-400 focus:text-red-300 focus:bg-red-500/10"
                    >
                      <div className="flex w-full items-center gap-2">
                        <LogOut className="h-4 w-4" />
                        <span>Sign Out</span>
                      </div>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button
                  onClick={() => setIsLoginOpen(true)}
                  size="sm"
                  className="bg-primary text-primary-foreground hover:bg-primary/95 text-xs font-semibold px-4 py-2 rounded-xl transition-all shadow-md shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  Sign In
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      <LoginDialog isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </>
  );
}
