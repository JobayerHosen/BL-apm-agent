# TASK 1.6 – State Management Infrastructure

**Task ID:** 1.6
**Phase:** 1 – Foundation & Configuration
**Agent:** Agent_Setup
**Assigned:** 2025-01-14
**Status:** Pending

---

## Project Context

**Project:** BaruLagi – Sustainable Fashion Marketplace
**Tech Stack:** Next.js 16, React 19, TypeScript (strict), Tailwind CSS v4, App Router, RSC-first architecture
**Workspace Root:** `c:\Users\jobay\swe\findit\barulagi-projects\barulagi\barulagi-by-findit\`

---

## Current State

**Completed in Tasks 1.1-1.5:**
- ✅ Next.js 16.1.1, React 19.2.3, TypeScript strict mode
- ✅ Tailwind CSS v4 configured with custom design system
- ✅ shadcn/ui with 18 UI components installed
- ✅ ESLint & Prettier configured
- ✅ API route structure with fetch utilities
- ✅ Zustand dependency installed (from Task 1.1)

**Project Structure:**
```
barulagi-by-findit/
├── src/
│   ├── lib/                    # EXISTS - has utils.ts, fetch/ types
│   ├── config/                  # EXISTS - has design-tokens.ts, api-urls.ts
│   ├── components/              # EXISTS - has ui/ directory
│   └── store/                   # DOES NOT EXIST - needs creation
```

---

## Objective

Set up Zustand stores for client-side state management (cart, coins/rewards, UI). These stores handle UI state only – auth state is managed server-side using NextAuth sessions.

---

## Expected Output

1. `src/store/cart.store.ts` – Cart state and operations
2. `src/store/coins.store.ts` – Eco Coins balance and transactions
3. `src/store/ui.store.ts` – UI state (modals, sidebars, filters)
4. `src/store/index.ts` – Central exports and shared types

---

## Store Design Principles

### Zustand Best Practices:
- Use TypeScript with strict typing for all state and actions
- Keep stores minimal – only for UI state that needs to be shared across components
- Avoid storing data that can be fetched from APIs (use TanStack Query instead)
- Use simple state structure – avoid deeply nested state
- Persist state to localStorage when appropriate

### What to Store:
- **Cart:** Shopping cart items, totals – persists to localStorage
- **Coins:** Eco Coin balance, transaction history – persists to localStorage
- **UI:** Modal states, sidebar toggles, filter panel state – no persistence needed

### What NOT to Store:
- **Auth state:** Use server-side NextAuth session (getSession(), useSession())
- **Product data:** Use TanStack Query with API calls
- **Order history:** Fetch from API, don't store locally
- **User profile:** Fetch from API, don't store locally

---

## Step-by-Step Instructions

### 1. Create Store Directory

```bash
mkdir -p src/store
```

### 2. Create Cart Store

Create `src/store/cart.store.ts`:

```typescript
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

// Types
export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  quantity: number;
  size?: string;
  condition?: string;
  image: string;
  ecoScore?: number;
}

export interface CartState {
  items: CartItem[];
  subtotal: number;
  ecoCoinsEstimate: number; // Coins earned if purchased
  isOpen: boolean; // Cart drawer state

  // Actions
  addItem: (item: Omit<CartItem, 'id'>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
}

// Calculate coins (1 coin per 10,000 IDR spent)
const calculateCoins = (subtotal: number) => Math.floor(subtotal / 10000);

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      // Initial state
      items: [],
      subtotal: 0,
      ecoCoinsEstimate: 0,
      isOpen: false,

      // Actions
      addItem: (item) => {
        const items = get().items;
        const existingItem = items.find(
          (i) => i.productId === item.productId && i.size === item.size
        );

        if (existingItem) {
          // Update quantity if item exists
          set({
            items: items.map((i) =>
              i.id === existingItem.id
                ? { ...i, quantity: i.quantity + item.quantity }
                : i
            ),
          });
        } else {
          // Add new item
          set({
            items: [...items, { ...item, id: `${item.productId}-${Date.now()}` }],
          });
        }

        // Recalculate totals
        const newItems = get().items;
        const subtotal = newItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
        set({ subtotal, ecoCoinsEstimate: calculateCoins(subtotal) });
      },

      removeItem: (id) => {
        set({ items: get().items.filter((item) => item.id !== id) });
        const newItems = get().items;
        const subtotal = newItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
        set({ subtotal, ecoCoinsEstimate: calculateCoins(subtotal) });
      },

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }

        set({
          items: get().items.map((item) =>
            item.id === id ? { ...item, quantity } : item
          ),
        });

        const newItems = get().items;
        const subtotal = newItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
        set({ subtotal, ecoCoinsEstimate: calculateCoins(subtotal) });
      },

      clearCart: () => {
        set({ items: [], subtotal: 0, ecoCoinsEstimate: 0 });
      },

      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set({ isOpen: !get().isOpen }),
    }),
    {
      name: 'barulagi-cart',
      storage: createJSONStorage(() => localStorage,
      // Only persist items, recalculate totals on load
      partialize: (state) => ({ items: state.items }),
    }
  )
);

// Initialize totals on store creation (runs after hydration)
useCartStore.setState((state) => {
  const subtotal = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return { subtotal, ecoCoinsEstimate: calculateCoins(subtotal) };
});
```

### 3. Create Coins Store

Create `src/store/coins.store.ts`:

```typescript
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

// Types
export type TransactionType = 'earned' | 'spent' | 'redeemed';

export interface CoinTransaction {
  id: string;
  type: TransactionType;
  amount: number;
  description: string;
  date: string;
  metadata?: {
    orderId?: string;
    dropId?: string;
    rewardId?: string;
  };
}

export interface CoinsState {
  balance: number;
  transactions: CoinTransaction[];

  // Actions
  addCoins: (amount: number, description: string, metadata?: CoinTransaction['metadata']) => void;
  spendCoins: (amount: number, description: string, metadata?: CoinTransaction['metadata']) => void;
  setBalance: (balance: number) => void;
  clearTransactions: () => void;
}

export const useCoinsStore = create<CoinsState>()(
  persist(
    (set, get) => ({
      // Initial state
      balance: 0,
      transactions: [],

      // Actions
      addCoins: (amount, description, metadata) => {
        const transaction: CoinTransaction = {
          id: `txn-${Date.now()}`,
          type: 'earned',
          amount,
          description,
          date: new Date().toISOString(),
          metadata,
        };

        set((state) => ({
          balance: state.balance + amount,
          transactions: [transaction, ...state.transactions],
        }));
      },

      spendCoins: (amount, description, metadata) => {
        const currentBalance = get().balance;

        if (currentBalance < amount) {
          console.warn('Insufficient coins balance');
          return;
        }

        const transaction: CoinTransaction = {
          id: `txn-${Date.now()}`,
          type: 'spent',
          amount: -amount, // Negative for spending
          description,
          date: new Date().toISOString(),
          metadata,
        };

        set((state) => ({
          balance: state.balance - amount,
          transactions: [transaction, ...state.transactions],
        }));
      },

      setBalance: (balance) => {
        set({ balance });
      },

      clearTransactions: () => {
        set({ transactions: [] });
      },
    }),
    {
      name: 'barulagi-coins',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
```

### 4. Create UI Store

Create `src/store/ui.store.ts`:

```typescript
import { create } from 'zustand';

// Types
export type ModalType = 'auth' | 'quickView' | 'confirm' | 'share' | null;

export interface UIState {
  // Modal state
  activeModal: ModalType;
  modalData?: unknown;

  // Sidebar/drawer state
  mobileMenuOpen: boolean;
  filterPanelOpen: boolean;

  // Loading states
  globalLoading: boolean;

  // Notifications
  notification: {
    message: string;
    type: 'success' | 'error' | 'info' | 'warning';
  } | null;

  // Actions
  openModal: (type: ModalType, data?: unknown) => void;
  closeModal: () => void;

  openMobileMenu: () => void;
  closeMobileMenu: () => void;
  toggleMobileMenu: () => void;

  openFilterPanel: () => void;
  closeFilterPanel: () => void;
  toggleFilterPanel: () => void;

  setGlobalLoading: (loading: boolean) => void;

  showNotification: (message: string, type: UIState['notification']['type']) => void;
  clearNotification: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  // Initial state
  activeModal: null,
  modalData: undefined,
  mobileMenuOpen: false,
  filterPanelOpen: false,
  globalLoading: false,
  notification: null,

  // Actions
  openModal: (type, data) => set({ activeModal: type, modalData: data }),
  closeModal: () => set({ activeModal: null, modalData: undefined }),

  openMobileMenu: () => set({ mobileMenuOpen: true }),
  closeMobileMenu: () => set({ mobileMenuOpen: false }),
  toggleMobileMenu: () => set((state) => ({ mobileMenuOpen: !state.mobileMenuOpen })),

  openFilterPanel: () => set({ filterPanelOpen: true }),
  closeFilterPanel: () => set({ filterPanelOpen: false }),
  toggleFilterPanel: () => set((state) => ({ filterPanelOpen: !state.filterPanelOpen })),

  setGlobalLoading: (loading) => set({ globalLoading: loading }),

  showNotification: (message, type) => set({ notification: { message, type } }),
  clearNotification: () => set({ notification: null }),
}));
```

### 5. Create Central Exports

Create `src/store/index.ts`:

```typescript
// Export all stores
export { useCartStore } from './cart.store';
export { useCoinsStore } from './coins.store';
export { useUIStore } from './ui.store';

// Export types
export type { CartItem, CartState } from './cart.store';
export type { CoinTransaction, TransactionType, CoinsState } from './coins.store';
export type { ModalType, UIState } from './ui.store';
```

### 6. Verification

Create a simple test to verify stores work (optional but recommended):

```typescript
// In any test component or page
import { useCartStore, useCoinsStore, useUIStore } from '@/store';

export default function StoreTest() {
  const { items, addItem, subtotal } = useCartStore();
  const { balance, addCoins } = useCoinsStore();
  const { openModal, mobileMenuOpen } = useUIStore();

  return (
    <div className="p-4 space-y-4">
      <div>
        <p>Cart Items: {items.length}</p>
        <p>Subtotal: Rp {subtotal.toLocaleString()}</p>
        <button onClick={() => addItem({ productId: '1', name: 'Test', price: 100000, quantity: 1, image: '/test.jpg' })}>
          Add Item
        </button>
      </div>

      <div>
        <p>Coins: {balance}</p>
        <button onClick={() => addCoins(10, 'Test coins')}>
          Add 10 Coins
        </button>
      </div>

      <div>
        <p>Mobile Menu: {mobileMenuOpen ? 'Open' : 'Closed'}</p>
        <button onClick={() => openModal('auth')}>
          Open Auth Modal
        </button>
      </div>
    </div>
  );
}
```

Run `npm run dev` and verify:
- No TypeScript errors
- Stores can be imported from `@/store`
- State updates work correctly
- Cart and coins stores persist to localStorage

---

## Important Notes

- **No auth state:** Auth is managed server-side with NextAuth – do NOT create an auth store
- **localStorage persistence:** Only cart and coins persist; UI state resets on page refresh
- **Hydration:** Zustand persist middleware handles hydration automatically
- **TypeScript strict:** All state, actions, and types must be properly typed
- **Minimal state:** Keep stores small – don't store data that should come from APIs

---

## Reference Documents

- Implementation Plan: `.apm/Implementation_Plan.md`
- Zustand Documentation: https://zustand.docs.pmnd.rs/
- Zustand Persist Middleware: https://zustand.docs.pmnd.rs/integrations/persisting-store-data

---

## Completion Checklist

- [ ] `src/store/` directory created
- [ ] `src/store/cart.store.ts` created with all cart operations
- [ ] `src/store/coins.store.ts` created with balance/transactions
- [ ] `src/store/ui.store.ts` created with modal/UI state
- [ ] `src/store/index.ts` created with exports
- [ ] All stores use TypeScript with strict typing
- [ ] Cart and coins stores persist to localStorage
- [ ] No TypeScript errors when importing from `@/store`
- [ ] Stores are functional (can add items, update state, etc.)

---

## Next Steps

After completing this task, report back to the Manager Agent with:
1. Confirmation of all three stores created
2. Verification that stores work correctly
3. Any TypeScript errors or issues
4. Ready for Task 1.7 (File Structure & Directories Setup)
