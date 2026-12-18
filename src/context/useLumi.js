import { createContext, useContext } from 'react';

export const LumiContext = createContext(null);

export function useLumi() {
  const ctx = useContext(LumiContext);
  if (!ctx) {
    throw new Error('useLumi must be used inside LumiProvider');
  }
  return ctx;
}

