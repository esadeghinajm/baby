'use client';

import { createContext, useState, useCallback, type ReactNode } from 'react';
import type { User, Gender, UserRelationship } from '@/types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (phone: string) => Promise<boolean>;
  verifyOtp: (code: string) => Promise<boolean>;
  completeProfile: (data: Omit<User, 'id' | 'phone' | 'createdAt'>) => Promise<boolean>;
  logout: () => void;
  otpSent: boolean;
  otpVerified: boolean;
  phone: string;
  step: 'phone' | 'otp' | 'profile' | 'complete';
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  login: async () => false,
  verifyOtp: async () => false,
  completeProfile: async () => false,
  logout: () => {},
  otpSent: false,
  otpVerified: false,
  phone: '',
  step: 'phone',
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [step, setStep] = useState<'phone' | 'otp' | 'profile' | 'complete'>('phone');

  const login = useCallback(async (phoneNumber: string): Promise<boolean> => {
    setPhone(phoneNumber);
    setOtpSent(true);
    setStep('otp');
    return true;
  }, []);

  const verifyOtp = useCallback(async (_code: string): Promise<boolean> => {
    setOtpVerified(true);
    setStep('profile');
    return true;
  }, []);

  const completeProfile = useCallback(
    async (data: Omit<User, 'id' | 'phone' | 'createdAt'>): Promise<boolean> => {
      const newUser: User = {
        id: `user-${Date.now()}`,
        phone,
        ...data,
        createdAt: new Date().toISOString(),
      };
      setUser(newUser);
      setStep('complete');
      return true;
    },
    [phone]
  );

  const logout = useCallback(() => {
    setUser(null);
    setPhone('');
    setOtpSent(false);
    setOtpVerified(false);
    setStep('phone');
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        verifyOtp,
        completeProfile,
        logout,
        otpSent,
        otpVerified,
        phone,
        step,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
