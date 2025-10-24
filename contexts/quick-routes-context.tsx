import { BUS_STOPS, BusStop } from '@/constants/bus-data';
import React, { createContext, ReactNode, useContext, useState } from 'react';

export interface QuickRoute {
  id: string;
  from: BusStop;
  to: BusStop;
  label: string;
}

interface QuickRoutesContextType {
  quickRoutes: QuickRoute[];
  addQuickRoute: (from: BusStop, to: BusStop) => void;
  removeQuickRoute: (id: string) => void;
  setQuickRoutes: (routes: QuickRoute[]) => void;
}

const QuickRoutesContext = createContext<QuickRoutesContextType | undefined>(undefined);

export const useQuickRoutes = () => {
  const context = useContext(QuickRoutesContext);
  if (!context) {
    throw new Error('useQuickRoutes must be used within a QuickRoutesProvider');
  }
  return context;
};

interface QuickRoutesProviderProps {
  children: ReactNode;
}

export const QuickRoutesProvider: React.FC<QuickRoutesProviderProps> = ({ children }) => {
  const [quickRoutes, setQuickRoutesState] = useState<QuickRoute[]>([
    {
      id: '1',
      from: BUS_STOPS.find(s => s.id === 'eth_spital')!,
      to: BUS_STOPS.find(s => s.id === 'eth_honggerberg')!,
      label: 'ETH Zentrum → Hönggerberg'
    },
    {
      id: '2',
      from: BUS_STOPS.find(s => s.id === 'eth_honggerberg')!,
      to: BUS_STOPS.find(s => s.id === 'eth_spital')!,
      label: 'Hönggerberg → ETH Zentrum'
    }
  ]);

  const addQuickRoute = (from: BusStop, to: BusStop) => {
    const newRoute: QuickRoute = {
      id: Date.now().toString(),
      from,
      to,
      label: `${from.displayName} → ${to.displayName}`
    };
    setQuickRoutesState(prev => [...prev, newRoute]);
  };

  const removeQuickRoute = (id: string) => {
    setQuickRoutesState(prev => prev.filter(route => route.id !== id));
  };

  const setQuickRoutes = (routes: QuickRoute[]) => {
    setQuickRoutesState(routes);
  };

  return (
    <QuickRoutesContext.Provider value={{
      quickRoutes,
      addQuickRoute,
      removeQuickRoute,
      setQuickRoutes
    }}>
      {children}
    </QuickRoutesContext.Provider>
  );
};