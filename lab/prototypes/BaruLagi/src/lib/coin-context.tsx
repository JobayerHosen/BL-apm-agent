import React, { createContext, useContext, useState, useEffect } from 'react';

export interface CoinTransaction {
  id: string;
  type: 'earn' | 'spend';
  amount: number;
  balance: number;
  description: string;
  category: 'drop' | 'bonus' | 'achievement' | 'referral' | 'redemption' | 'purchase' | 'shopping';
  relatedId?: string;
  timestamp: string;
  metadata?: any;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  reward: number;
  unlocked: boolean;
  unlockedAt?: string;
  icon: string;
  category: string;
}

interface CoinContextType {
  balance: number;
  totalEarned: number;
  totalSpent: number;
  transactions: CoinTransaction[];
  achievements: Achievement[];
  addCoins: (amount: number, description: string, category: CoinTransaction['category'], relatedId?: string, metadata?: any) => void;
  spendCoins: (amount: number, description: string, category: CoinTransaction['category'], relatedId?: string, metadata?: any) => boolean;
  canAfford: (amount: number) => boolean;
  unlockAchievement: (achievementId: string) => void;
  getTransactionHistory: (limit?: number) => CoinTransaction[];
}

const CoinContext = createContext<CoinContextType | undefined>(undefined);

const STORAGE_KEY = 'barulagi-coins';
const TRANSACTIONS_KEY = 'barulagi-coin-transactions';
const ACHIEVEMENTS_KEY = 'barulagi-achievements';

const initialAchievements: Achievement[] = [
  {
    id: 'first-drop',
    name: 'First Drop',
    description: 'Complete your first drop-off',
    reward: 500,
    unlocked: false,
    icon: 'Package',
    category: 'drops'
  },
  {
    id: 'eco-warrior',
    name: 'Eco Warrior',
    description: 'Drop off 25 items',
    reward: 500,
    unlocked: false,
    icon: 'Leaf',
    category: 'drops'
  },
  {
    id: 'champion',
    name: 'Drop Champion',
    description: 'Drop off 50 items',
    reward: 1000,
    unlocked: false,
    icon: 'Award',
    category: 'drops'
  },
  {
    id: 'legend',
    name: 'Sustainability Legend',
    description: 'Drop off 100 items',
    reward: 2500,
    unlocked: false,
    icon: 'Trophy',
    category: 'drops'
  },
  {
    id: 'coin-collector',
    name: 'Coin Collector',
    description: 'Earn 1,000 total coins',
    reward: 200,
    unlocked: false,
    icon: 'Coins',
    category: 'coins'
  },
  {
    id: 'treasure-hunter',
    name: 'Treasure Hunter',
    description: 'Earn 5,000 total coins',
    reward: 750,
    unlocked: false,
    icon: 'Sparkles',
    category: 'coins'
  },
  {
    id: 'first-purchase',
    name: 'First Purchase',
    description: 'Make your first shop purchase',
    reward: 300,
    unlocked: false,
    icon: 'ShoppingBag',
    category: 'shopping'
  },
  {
    id: 'smart-shopper',
    name: 'Smart Shopper',
    description: 'Make 5 purchases',
    reward: 500,
    unlocked: false,
    icon: 'TrendingUp',
    category: 'shopping'
  },
  {
    id: 'first-redemption',
    name: 'First Redemption',
    description: 'Redeem your first reward',
    reward: 100,
    unlocked: false,
    icon: 'Gift',
    category: 'rewards'
  }
];

export function CoinProvider({ children }: { children: React.ReactNode }) {
  const [balance, setBalance] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved).balance : 2450; // Starting balance for demo
    }
    return 2450;
  });

  const [totalEarned, setTotalEarned] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved).totalEarned : 2450;
    }
    return 2450;
  });

  const [totalSpent, setTotalSpent] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved).totalSpent : 0;
    }
    return 0;
  });

  const [transactions, setTransactions] = useState<CoinTransaction[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(TRANSACTIONS_KEY);
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  const [achievements, setAchievements] = useState<Achievement[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(ACHIEVEMENTS_KEY);
      return saved ? JSON.parse(saved) : initialAchievements;
    }
    return initialAchievements;
  });

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ balance, totalEarned, totalSpent }));
  }, [balance, totalEarned, totalSpent]);

  useEffect(() => {
    localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(achievements));
  }, [achievements]);

  const addCoins = (
    amount: number, 
    description: string, 
    category: CoinTransaction['category'], 
    relatedId?: string,
    metadata?: any
  ) => {
    const newBalance = balance + amount;
    const newTotalEarned = totalEarned + amount;
    
    const transaction: CoinTransaction = {
      id: `tx-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type: 'earn',
      amount,
      balance: newBalance,
      description,
      category,
      relatedId,
      timestamp: new Date().toISOString(),
      metadata
    };

    setBalance(newBalance);
    setTotalEarned(newTotalEarned);
    setTransactions(prev => [transaction, ...prev]);

    // Check achievements
    checkAchievements(newTotalEarned, newBalance);
  };

  const spendCoins = (
    amount: number, 
    description: string, 
    category: CoinTransaction['category'], 
    relatedId?: string,
    metadata?: any
  ): boolean => {
    if (balance < amount) {
      return false;
    }

    const newBalance = balance - amount;
    const newTotalSpent = totalSpent + amount;
    
    const transaction: CoinTransaction = {
      id: `tx-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type: 'spend',
      amount: -amount,
      balance: newBalance,
      description,
      category,
      relatedId,
      timestamp: new Date().toISOString(),
      metadata
    };

    setBalance(newBalance);
    setTotalSpent(newTotalSpent);
    setTransactions(prev => [transaction, ...prev]);

    return true;
  };

  const canAfford = (amount: number): boolean => {
    return balance >= amount;
  };

  const unlockAchievement = (achievementId: string) => {
    setAchievements(prev => prev.map(achievement => {
      if (achievement.id === achievementId && !achievement.unlocked) {
        // Award the achievement coins
        addCoins(achievement.reward, `Achievement unlocked: ${achievement.name}`, 'achievement', achievementId);
        
        return {
          ...achievement,
          unlocked: true,
          unlockedAt: new Date().toISOString()
        };
      }
      return achievement;
    }));
  };

  const checkAchievements = (earned: number, currentBalance: number) => {
    // Coin milestones
    if (earned >= 1000 && !achievements.find(a => a.id === 'coin-collector')?.unlocked) {
      unlockAchievement('coin-collector');
    }
    if (earned >= 5000 && !achievements.find(a => a.id === 'treasure-hunter')?.unlocked) {
      unlockAchievement('treasure-hunter');
    }
  };

  const getTransactionHistory = (limit?: number): CoinTransaction[] => {
    if (limit) {
      return transactions.slice(0, limit);
    }
    return transactions;
  };

  return (
    <CoinContext.Provider value={{
      balance,
      totalEarned,
      totalSpent,
      transactions,
      achievements,
      addCoins,
      spendCoins,
      canAfford,
      unlockAchievement,
      getTransactionHistory
    }}>
      {children}
    </CoinContext.Provider>
  );
}

export function useCoins() {
  const context = useContext(CoinContext);
  if (context === undefined) {
    throw new Error('useCoins must be used within a CoinProvider');
  }
  return context;
}
