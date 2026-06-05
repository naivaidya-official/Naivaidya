'use client';

import * as React from 'react';

export interface User {
  name: string;
  email: string;
  picture: string;
  id?: string;
  isMock?: boolean;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isGsiLoaded: boolean;
  loginWithGoogleCredential: (credential: string) => void;
  loginMock: (profile?: Partial<User>) => void;
  logout: () => void;
}

const AuthContext = React.createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<User | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [isGsiLoaded, setIsGsiLoaded] = React.useState(false);

  // Load user from localStorage on mount
  React.useEffect(() => {
    try {
      const storedUser = localStorage.getItem('naivaidya_user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Failed to load user session:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Dynamically load Google Identity Services Script
  React.useEffect(() => {
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    if (!clientId || clientId === 'YOUR_GOOGLE_CLIENT_ID_HERE.apps.googleusercontent.com') {
      console.warn('Google Client ID is missing or set to placeholder. Real Google Sign-In will be disabled.');
      return;
    }

    if (window.google?.accounts?.id) {
      setIsGsiLoaded(true);
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => {
      setIsGsiLoaded(true);
    };
    script.onerror = () => {
      console.error('Failed to load Google Identity Services SDK');
    };
    document.head.appendChild(script);

    return () => {
      // Clean up script on unmount
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  // Decode Google ID Token (JWT) manually to avoid dependencies
  const decodeGoogleJwt = (token: string): any => {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        window.atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.parse(jsonPayload);
    } catch (error) {
      console.error('Error decoding Google JWT credential:', error);
      return null;
    }
  };

  const loginWithGoogleCredential = React.useCallback((credential: string) => {
    const payload = decodeGoogleJwt(credential);
    if (payload) {
      const newUser: User = {
        name: payload.name || 'Google User',
        email: payload.email || '',
        picture: payload.picture || '',
        id: payload.sub || '',
        isMock: false,
      };
      setUser(newUser);
      localStorage.setItem('naivaidya_user', JSON.stringify(newUser));
    }
  }, []);

  const loginMock = React.useCallback((profile?: Partial<User>) => {
    const mockUser: User = {
      name: profile?.name || 'Dr. Ananya Sharma',
      email: profile?.email || 'ananya.sharma@gmail.com',
      picture: profile?.picture || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      id: 'mock-google-id-12345',
      isMock: true,
    };
    setUser(mockUser);
    localStorage.setItem('naivaidya_user', JSON.stringify(mockUser));
  }, []);

  const logout = React.useCallback(() => {
    setUser(null);
    localStorage.removeItem('naivaidya_user');
    // If GIS is loaded, disable auto-prompt/One Tap token persistence
    try {
      if (window.google?.accounts?.id) {
        window.google.accounts.id.disableAutoSelect();
      }
    } catch (e) {
      console.warn('Could not disable Google Auto Select:', e);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isGsiLoaded,
        loginWithGoogleCredential,
        loginMock,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = React.useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
