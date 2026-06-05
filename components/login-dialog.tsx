'use client';

import * as React from 'react';
import { useAuth } from '@/context/auth-context';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Chrome, Loader2, ShieldCheck, Sparkles } from 'lucide-react';

interface LoginDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LoginDialog({ isOpen, onClose }: LoginDialogProps) {
  const { isGsiLoaded, loginWithGoogleCredential, loginMock, user } = useAuth();
  const [isInitializing, setIsInitializing] = React.useState(true);

  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
  const isClientIdConfigured =
    clientId &&
    clientId !== 'YOUR_GOOGLE_CLIENT_ID_HERE.apps.googleusercontent.com' &&
    clientId.trim() !== '';

  React.useEffect(() => {
    if (user) {
      onClose();
    }
  }, [user, onClose]);

  React.useEffect(() => {
    if (!isOpen) return;

    setIsInitializing(true);

    if (isClientIdConfigured) {
      const checkGsiInterval = setInterval(() => {
        if (window.google?.accounts?.id) {
          clearInterval(checkGsiInterval);
          setIsInitializing(false);

          // Delay slightly to ensure the #google-signin-btn element is fully mounted
          setTimeout(() => {
            const btnElement = document.getElementById('google-signin-btn');
            if (btnElement && window.google?.accounts?.id) {
              try {
                window.google.accounts.id.initialize({
                  client_id: clientId,
                  callback: (response: any) => {
                    loginWithGoogleCredential(response.credential);
                    onClose();
                  },
                });
                window.google.accounts.id.renderButton(btnElement, {
                  theme: 'filled_blue',
                  size: 'large',
                  width: btnElement.clientWidth || 320,
                  text: 'signin_with',
                  shape: 'rectangular',
                });
              } catch (e) {
                console.error('Error initializing Google Sign-In button:', e);
              }
            }
          }, 150);
        }
      }, 100);

      // Timeout safety
      const timeout = setTimeout(() => {
        clearInterval(checkGsiInterval);
        setIsInitializing(false);
      }, 4000);

      return () => {
        clearInterval(checkGsiInterval);
        clearTimeout(timeout);
      };
    } else {
      // Dev mode / no client id
      const timer = setTimeout(() => {
        setIsInitializing(false);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [isOpen, isGsiLoaded, isClientIdConfigured, clientId, loginWithGoogleCredential, onClose]);

  const handleSimulatedLogin = (persona: 'doctor' | 'patient') => {
    if (persona === 'doctor') {
      loginMock({
        name: 'Dr. Ananya Sharma',
        email: 'ananya.sharma@naivaidya.org',
        picture: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&auto=format&fit=crop&q=80',
        id: 'mock-doctor-id-54321',
      });
    } else {
      loginMock({
        name: 'Pooja Patel (Patient)',
        email: 'pooja.patel@gmail.com',
        picture: 'https://images.unsplash.com/photo-1594744803329-e58b31de215f?w=150&auto=format&fit=crop&q=80',
        id: 'mock-patient-id-12345',
      });
    }
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="border border-white/10 bg-slate-950/95 p-8 shadow-2xl backdrop-blur-xl sm:max-w-md rounded-3xl overflow-hidden">
        {/* Glow Effect */}
        <div className="absolute -top-24 -left-24 h-48 w-48 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl" />

        <DialogHeader className="relative z-10 text-center sm:text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 border border-primary/20">
            <ShieldCheck className="h-6 w-6 text-primary" />
          </div>
          <DialogTitle className="text-2xl font-bold tracking-tight text-foreground sm:text-center">
            Access Portal
          </DialogTitle>
          <DialogDescription className="mt-2 text-sm text-foreground/60 sm:text-center">
            Sign in securely using your verified Google account to access patient charts, vitals logging, and AI Nurse consultations.
          </DialogDescription>
        </DialogHeader>

        <div className="relative z-10 mt-6 flex flex-col items-center justify-center gap-4 py-2">
          {isInitializing ? (
            <div className="flex flex-col items-center justify-center gap-3 py-6">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <span className="text-xs text-foreground/50">Initializing secure session...</span>
            </div>
          ) : isClientIdConfigured ? (
            <div className="w-full space-y-4">
              <div
                id="google-signin-btn"
                className="w-full flex justify-center border border-white/10 rounded-xl overflow-hidden min-h-[44px] bg-white/5"
              />
              <p className="text-[11px] text-center text-foreground/40">
                Secure authentication handled directly by Google.
              </p>
            </div>
          ) : (
            <div className="w-full space-y-5 rounded-2xl border border-yellow-500/10 bg-yellow-500/5 p-4 text-left">
              <div className="flex items-start gap-2.5">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-yellow-500" />
                <div>
                  <h4 className="text-sm font-semibold text-yellow-500">Developer Simulation Mode</h4>
                  <p className="mt-1 text-xs leading-relaxed text-foreground/60">
                    No `NEXT_PUBLIC_GOOGLE_CLIENT_ID` detected in `.env.local`. Choose a mock Google profile to preview the authenticated dashboard immediately.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <Button
                  onClick={() => handleSimulatedLogin('doctor')}
                  variant="outline"
                  className="w-full flex items-center justify-center gap-2 border-white/10 hover:bg-primary/20 hover:text-foreground text-xs h-11 rounded-xl transition-all"
                >
                  <Chrome className="h-4 w-4 text-cyan-400" />
                  Dr. (Doctor)
                </Button>
                <Button
                  onClick={() => handleSimulatedLogin('patient')}
                  variant="outline"
                  className="w-full flex items-center justify-center gap-2 border-white/10 hover:bg-primary/20 hover:text-foreground text-xs h-11 rounded-xl transition-all"
                >
                  <Chrome className="h-4 w-4 text-pink-400" />
                  Pooja (Patient)
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
