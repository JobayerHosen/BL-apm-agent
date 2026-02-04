import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Address {
  id: string;
  type: 'home' | 'office' | 'other';
  label: string;
  fullName: string;
  phone: string;
  address: string;
  city: string;
  province: string;
  postalCode: string;
  isDefault: boolean;
}

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  joinDate: string;
  ecoCoins: number;
  addresses: Address[];
}

interface Review {
  id: string;
  productId: string;
  orderId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title: string;
  comment: string;
  images?: string[];
  date: string;
  verified: boolean;
  helpful: number;
  size?: string;
}

interface Order {
  id: string;
  orderNumber: string;
  date: string;
  status: 'processing' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled' | 'returned';
  items: {
    id: string;
    name: string;
    image: string;
    size: string;
    price: number;
    quantity: number;
    reviewed?: boolean;
  }[];
  subtotal: number;
  shipping: number;
  total: number;
  shippingAddress: Address;
  trackingNumber?: string;
  estimatedDelivery?: string;
  paymentMethod: string;
}

interface UserContextType {
  user: User | null;
  orders: Order[];
  reviews: Review[];
  isLoggedIn: boolean;
  login: (email: string, password: string) => void;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  updateAddress: (id: string, address: Partial<Address>) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  getOrderById: (id: string) => Order | undefined;
  cancelOrder: (id: string) => void;
  reorder: (id: string) => void;
  addReview: (review: Omit<Review, 'id' | 'userId' | 'userName' | 'userAvatar' | 'date' | 'verified' | 'helpful'>) => void;
  getProductReviews: (productId: string) => Review[];
  hasReviewedProduct: (productId: string, orderId: string) => boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

// Mock user data
const mockUser: User = {
  id: '1',
  name: 'Sarah Anderson',
  email: 'sarah.anderson@example.com',
  phone: '+62 812 3456 7890',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
  joinDate: '2024-01-15',
  ecoCoins: 2450,
  addresses: [
    {
      id: 'addr1',
      type: 'home',
      label: 'Home',
      fullName: 'Sarah Anderson',
      phone: '+62 812 3456 7890',
      address: 'Jl. Sudirman No. 123, Apartment Green Valley, Unit 15A',
      city: 'Jakarta Selatan',
      province: 'DKI Jakarta',
      postalCode: '12190',
      isDefault: true
    },
    {
      id: 'addr2',
      type: 'office',
      label: 'Office',
      fullName: 'Sarah Anderson',
      phone: '+62 812 3456 7890',
      address: 'Menara BCA, Jl. MH Thamrin No. 1, Lt. 25',
      city: 'Jakarta Pusat',
      province: 'DKI Jakarta',
      postalCode: '10310',
      isDefault: false
    }
  ]
};

// Mock orders data
const mockOrders: Order[] = [
  {
    id: 'ord1',
    orderNumber: 'BL-2024-001234',
    date: '2024-11-05',
    status: 'delivered',
    items: [
      {
        id: '1',
        name: 'Batik Parang Tunic',
        image: 'https://images.unsplash.com/photo-1680345575909-99633d4b6f46?w=400&h=400&fit=crop',
        size: 'M',
        price: 285000,
        quantity: 1
      },
      {
        id: '2',
        name: 'Tenun Ikat Dress',
        image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop',
        size: 'L',
        price: 425000,
        quantity: 1
      }
    ],
    subtotal: 710000,
    shipping: 0,
    total: 710000,
    shippingAddress: mockUser.addresses[0],
    trackingNumber: 'JT1234567890',
    estimatedDelivery: '2024-11-08',
    paymentMethod: 'Credit Card'
  },
  {
    id: 'ord2',
    orderNumber: 'BL-2024-001235',
    date: '2024-11-08',
    status: 'shipped',
    items: [
      {
        id: '3',
        name: 'Songket Wrap Skirt',
        image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=400&h=400&fit=crop',
        size: 'S',
        price: 380000,
        quantity: 1
      }
    ],
    subtotal: 380000,
    shipping: 25000,
    total: 405000,
    shippingAddress: mockUser.addresses[0],
    trackingNumber: 'JT0987654321',
    estimatedDelivery: '2024-11-12',
    paymentMethod: 'BCA Virtual Account'
  },
  {
    id: 'ord3',
    orderNumber: 'BL-2024-001236',
    date: '2024-11-09',
    status: 'processing',
    items: [
      {
        id: '4',
        name: 'Lurik Blazer',
        image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop',
        size: 'M',
        price: 520000,
        quantity: 1
      },
      {
        id: '5',
        name: 'Jumputan Top',
        image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=400&fit=crop',
        size: 'M',
        price: 295000,
        quantity: 2
      }
    ],
    subtotal: 1110000,
    shipping: 0,
    total: 1110000,
    shippingAddress: mockUser.addresses[1],
    paymentMethod: 'Gopay'
  }
];

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check if user is logged in from localStorage
    const storedUser = localStorage.getItem('baruLagi_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsLoggedIn(true);
    }
  }, []);

  useEffect(() => {
    // Load orders when user is logged in
    if (isLoggedIn && user) {
      const storedOrders = localStorage.getItem('baruLagi_orders');
      if (storedOrders) {
        setOrders(JSON.parse(storedOrders));
      } else {
        setOrders(mockOrders);
        localStorage.setItem('baruLagi_orders', JSON.stringify(mockOrders));
      }
    }
  }, [isLoggedIn, user]);

  useEffect(() => {
    // Load reviews
    const storedReviews = localStorage.getItem('baruLagi_reviews');
    if (storedReviews) {
      setReviews(JSON.parse(storedReviews));
    }
  }, []);

  const login = (email: string, password: string) => {
    // Mock login - in real app, this would call an API
    setUser(mockUser);
    setIsLoggedIn(true);
    localStorage.setItem('baruLagi_user', JSON.stringify(mockUser));
  };

  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
    localStorage.removeItem('baruLagi_user');
  };

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem('baruLagi_user', JSON.stringify(updatedUser));
    }
  };

  const addAddress = (address: Omit<Address, 'id'>) => {
    if (user) {
      const newAddress = {
        ...address,
        id: `addr${Date.now()}`
      };
      const updatedUser = {
        ...user,
        addresses: [...user.addresses, newAddress]
      };
      setUser(updatedUser);
      localStorage.setItem('baruLagi_user', JSON.stringify(updatedUser));
    }
  };

  const updateAddress = (id: string, addressData: Partial<Address>) => {
    if (user) {
      const updatedUser = {
        ...user,
        addresses: user.addresses.map(addr => 
          addr.id === id ? { ...addr, ...addressData } : addr
        )
      };
      setUser(updatedUser);
      localStorage.setItem('baruLagi_user', JSON.stringify(updatedUser));
    }
  };

  const deleteAddress = (id: string) => {
    if (user) {
      const updatedUser = {
        ...user,
        addresses: user.addresses.filter(addr => addr.id !== id)
      };
      setUser(updatedUser);
      localStorage.setItem('baruLagi_user', JSON.stringify(updatedUser));
    }
  };

  const setDefaultAddress = (id: string) => {
    if (user) {
      const updatedUser = {
        ...user,
        addresses: user.addresses.map(addr => ({
          ...addr,
          isDefault: addr.id === id
        }))
      };
      setUser(updatedUser);
      localStorage.setItem('baruLagi_user', JSON.stringify(updatedUser));
    }
  };

  const getOrderById = (id: string) => {
    return orders.find(order => order.id === id);
  };

  const cancelOrder = (id: string) => {
    const updatedOrders = orders.map(order => 
      order.id === id ? { ...order, status: 'cancelled' as const } : order
    );
    setOrders(updatedOrders);
    localStorage.setItem('baruLagi_orders', JSON.stringify(updatedOrders));
  };

  const reorder = (id: string) => {
    // This would add items to cart - to be implemented
    console.log('Reorder:', id);
  };

  const addReview = (reviewData: Omit<Review, 'id' | 'userId' | 'userName' | 'userAvatar' | 'date' | 'verified' | 'helpful'>) => {
    if (!user) return;

    const newReview: Review = {
      ...reviewData,
      id: `review-${Date.now()}`,
      userId: user.id,
      userName: user.name,
      userAvatar: user.avatar,
      date: new Date().toISOString(),
      verified: true,
      helpful: 0
    };

    const updatedReviews = [...reviews, newReview];
    setReviews(updatedReviews);
    localStorage.setItem('baruLagi_reviews', JSON.stringify(updatedReviews));

    // Mark the item as reviewed in the order
    const updatedOrders = orders.map(order => {
      if (order.id === reviewData.orderId) {
        return {
          ...order,
          items: order.items.map(item => 
            item.id === reviewData.productId ? { ...item, reviewed: true } : item
          )
        };
      }
      return order;
    });
    setOrders(updatedOrders);
    localStorage.setItem('baruLagi_orders', JSON.stringify(updatedOrders));
  };

  const getProductReviews = (productId: string) => {
    return reviews.filter(review => review.productId === productId);
  };

  const hasReviewedProduct = (productId: string, orderId: string) => {
    return reviews.some(review => 
      review.productId === productId && review.orderId === orderId
    );
  };

  return (
    <UserContext.Provider
      value={{
        user,
        orders,
        reviews,
        isLoggedIn,
        login,
        logout,
        updateProfile,
        addAddress,
        updateAddress,
        deleteAddress,
        setDefaultAddress,
        getOrderById,
        cancelOrder,
        reorder,
        addReview,
        getProductReviews,
        hasReviewedProduct
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
