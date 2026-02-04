import React, { createContext, useContext, useState, useEffect } from 'react';

export interface DropRequest {
  id: string;
  itemCount: number;
  photos: string[];
  categories: string[];
  estimatedCoins: { min: number; max: number };
  dropMethod: string;
  method: 'store' | 'jnt' | 'pickup';
  status: 'waiting' | 'in-transit' | 'received' | 'sorting' | 'completed';
  createdAt: string;
  completedAt?: string;
  finalCoins?: number;
}

interface DropContextType {
  dropRequests: DropRequest[];
  addDropRequest: (request: Omit<DropRequest, 'id' | 'status' | 'createdAt'>) => void;
  getDropRequest: (id: string) => DropRequest | undefined;
  updateDropStatus: (id: string, status: DropRequest['status'], finalCoins?: number) => void;
}

const DropContext = createContext<DropContextType | undefined>(undefined);

// Mock sample drop requests for demo
const mockDropRequests: DropRequest[] = [
  {
    id: 'DROP-001234',
    itemCount: 3,
    photos: [
      'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=400&fit=crop'
    ],
    categories: ['Tops', 'Dresses'],
    estimatedCoins: { min: 150, max: 300 },
    dropMethod: 'Store Drop-off at BaruLagi Jakarta Selatan',
    method: 'store',
    status: 'completed',
    createdAt: '2024-10-28T10:30:00Z',
    completedAt: '2024-11-02T14:20:00Z',
    finalCoins: 275
  },
  {
    id: 'DROP-001235',
    itemCount: 5,
    photos: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=400&h=400&fit=crop'
    ],
    categories: ['Dresses', 'Skirts'],
    estimatedCoins: { min: 250, max: 500 },
    dropMethod: 'J&T Express Pickup',
    method: 'jnt',
    status: 'sorting',
    createdAt: '2024-11-06T09:15:00Z'
  },
  {
    id: 'DROP-001236',
    itemCount: 2,
    photos: [
      'https://images.unsplash.com/photo-1680345575909-99633d4b6f46?w=400&h=400&fit=crop'
    ],
    categories: ['Batik'],
    estimatedCoins: { min: 100, max: 200 },
    dropMethod: 'Home Pickup Scheduled',
    method: 'pickup',
    status: 'in-transit',
    createdAt: '2024-11-09T14:00:00Z'
  }
];

export function DropProvider({ children }: { children: React.ReactNode }) {
  const [dropRequests, setDropRequests] = useState<DropRequest[]>(() => {
    const saved = localStorage.getItem('baruLagiDropRequests');
    if (saved) {
      return JSON.parse(saved);
    }
    // Initialize with mock data for demo
    const hasUser = localStorage.getItem('baruLagi_user');
    return hasUser ? mockDropRequests : [];
  });

  useEffect(() => {
    localStorage.setItem('baruLagiDropRequests', JSON.stringify(dropRequests));
  }, [dropRequests]);

  const addDropRequest = (request: Omit<DropRequest, 'id' | 'status' | 'createdAt'>) => {
    const newRequest: DropRequest = {
      ...request,
      id: `DROP-${Date.now().toString().slice(-6)}`,
      status: 'waiting',
      createdAt: new Date().toISOString(),
    };
    setDropRequests(prev => [newRequest, ...prev]);
  };

  const getDropRequest = (id: string) => {
    return dropRequests.find(req => req.id === id);
  };

  const updateDropStatus = (id: string, status: DropRequest['status'], finalCoins?: number) => {
    setDropRequests(prev =>
      prev.map(req =>
        req.id === id
          ? {
              ...req,
              status,
              ...(status === 'completed' && finalCoins ? { finalCoins, completedAt: new Date().toISOString() } : {}),
            }
          : req
      )
    );
  };

  return (
    <DropContext.Provider value={{ dropRequests, addDropRequest, getDropRequest, updateDropStatus }}>
      {children}
    </DropContext.Provider>
  );
}

export function useDropRequests() {
  const context = useContext(DropContext);
  if (context === undefined) {
    throw new Error('useDropRequests must be used within a DropProvider');
  }
  return context;
}
