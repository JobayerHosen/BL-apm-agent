import { useState } from 'react';
import { useUser } from '../lib/user-context';
import { useLanguage } from '../lib/language-context';
import { useDropRequests } from '../lib/drop-context';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Separator } from './ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Edit,
  Trash2,
  Plus,
  Check,
  Home,
  Briefcase,
  Package,
  Heart,
  Settings,
  LogOut,
  Camera,
  Shield,
  Bell,
  CreditCard,
  Award,
  Recycle,
  Clock,
  Truck,
  CheckCircle2
} from 'lucide-react';
import { toast } from 'sonner';

interface ProfilePageProps {
  onNavigate: (page: string, params?: any) => void;
}

export function ProfilePage({ onNavigate }: ProfilePageProps) {
  const { user, logout, updateProfile, addAddress, updateAddress, deleteAddress, setDefaultAddress, orders } = useUser();
  const { t } = useLanguage();
  const { dropRequests } = useDropRequests();
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState<string | null>(null);

  // Form states
  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || ''
  });

  const [addressForm, setAddressForm] = useState({
    type: 'home' as 'home' | 'office' | 'other',
    label: '',
    fullName: '',
    phone: '',
    address: '',
    city: '',
    province: '',
    postalCode: '',
    isDefault: false
  });

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <Card className="max-w-md w-full p-8 text-center">
          <User className="h-16 w-16 text-black/20 mx-auto mb-4" />
          <h2 className="text-black mb-2" style={{ fontWeight: 800 }}>Please Log In</h2>
          <p className="text-black/60 mb-6">You need to be logged in to view your profile</p>
          <Button 
            className="bg-[#3B9EFF] hover:bg-[#3B9EFF]/90 text-white w-full"
            onClick={() => onNavigate('home')}
          >
            Go to Home
          </Button>
        </Card>
      </div>
    );
  }

  const handleProfileUpdate = () => {
    updateProfile(profileForm);
    setIsEditingProfile(false);
    toast.success('Profile updated successfully!');
  };

  const handleAddAddress = () => {
    addAddress(addressForm);
    setIsAddingAddress(false);
    setAddressForm({
      type: 'home',
      label: '',
      fullName: '',
      phone: '',
      address: '',
      city: '',
      province: '',
      postalCode: '',
      isDefault: false
    });
    toast.success('Address added successfully!');
  };

  const handleUpdateAddress = (id: string) => {
    updateAddress(id, addressForm);
    setEditingAddressId(null);
    toast.success('Address updated successfully!');
  };

  const handleDeleteAddress = (id: string) => {
    deleteAddress(id);
    toast.success('Address deleted successfully!');
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully!');
    onNavigate('home');
  };

  const recentOrders = orders.slice(0, 3);
  const recentDrops = dropRequests.slice(0, 3);
  const activeDropsCount = dropRequests.filter(d => d.status !== 'completed').length;

  const getDropStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700';
      case 'sorting':
        return 'bg-amber-100 text-amber-700';
      case 'received':
        return 'bg-purple-100 text-purple-700';
      case 'in-transit':
        return 'bg-blue-100 text-blue-700';
      case 'waiting':
        return 'bg-gray-100 text-gray-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getDropStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return CheckCircle2;
      case 'in-transit':
        return Truck;
      case 'waiting':
        return Clock;
      default:
        return Recycle;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-[#3B9EFF] to-[#2563eb] text-white py-12">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-6">
            <div className="relative group">
              <Avatar className="w-24 h-24 border-4 border-white/20">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className="bg-[#BFFF00] text-black" style={{ fontSize: '2rem', fontWeight: 900 }}>
                  {user.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <button className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Camera className="h-6 w-6 text-white" />
              </button>
            </div>
            <div className="flex-1">
              <h1 className="text-white mb-2" style={{ fontSize: '2rem', fontWeight: 900 }}>{user.name}</h1>
              <div className="flex items-center gap-4 text-white/80">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <span>{user.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>Member since {new Date(user.joinDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                </div>
              </div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <Award className="h-8 w-8 text-[#BFFF00] mx-auto mb-2" />
              <p className="text-white/80 text-sm mb-1">Eco Coins</p>
              <p className="text-white" style={{ fontSize: '2rem', fontWeight: 900 }}>{user.ecoCoins}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 -mt-8">
        <div className="grid grid-cols-12 gap-6">
          {/* Sidebar */}
          <div className="col-span-3">
            <Card className="p-6 sticky top-6">
              <nav className="space-y-2">
                <button 
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-[#3B9EFF]/10 text-[#3B9EFF] transition-colors"
                  style={{ fontWeight: 600 }}
                >
                  <User className="h-5 w-5" />
                  My Profile
                </button>
                <button 
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-black/70 hover:bg-gray-50 transition-colors"
                  style={{ fontWeight: 600 }}
                  onClick={() => onNavigate('orders')}
                >
                  <Package className="h-5 w-5" />
                  My Orders
                </button>
                <button 
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-black/70 hover:bg-gray-50 transition-colors relative"
                  style={{ fontWeight: 600 }}
                  onClick={() => onNavigate('tracking')}
                >
                  <Recycle className="h-5 w-5" />
                  Track My Drops
                  {activeDropsCount > 0 && (
                    <Badge className="bg-[#BFFF00] text-black border-0 ml-auto">
                      {activeDropsCount}
                    </Badge>
                  )}
                </button>
                <button 
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-black/70 hover:bg-gray-50 transition-colors"
                  style={{ fontWeight: 600 }}
                  onClick={() => onNavigate('favourites')}
                >
                  <Heart className="h-5 w-5" />
                  Wishlist
                </button>
                <button 
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-black/70 hover:bg-gray-50 transition-colors"
                  style={{ fontWeight: 600 }}
                  onClick={() => onNavigate('rewards')}
                >
                  <Award className="h-5 w-5" />
                  Eco Rewards
                </button>
                <Separator className="my-4" />
                <button 
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-black/70 hover:bg-gray-50 transition-colors"
                  style={{ fontWeight: 600 }}
                >
                  <Settings className="h-5 w-5" />
                  Settings
                </button>
                <button 
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                  style={{ fontWeight: 600 }}
                  onClick={handleLogout}
                >
                  <LogOut className="h-5 w-5" />
                  Log Out
                </button>
              </nav>
            </Card>
          </div>

          {/* Main Content */}
          <div className="col-span-9 space-y-6">
            {/* Personal Information */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-black" style={{ fontWeight: 800 }}>Personal Information</h2>
                {!isEditingProfile ? (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsEditingProfile(true)}
                    className="border-[#3B9EFF] text-[#3B9EFF]"
                  >
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                ) : (
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsEditingProfile(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      size="sm"
                      onClick={handleProfileUpdate}
                      className="bg-[#3B9EFF] hover:bg-[#3B9EFF]/90 text-white"
                    >
                      Save Changes
                    </Button>
                  </div>
                )}
              </div>

              {isEditingProfile ? (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={profileForm.name}
                      onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={profileForm.phone}
                      onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                      className="mt-1"
                    />
                  </div>
                  <div className="col-span-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={profileForm.email}
                      onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                      className="mt-1"
                    />
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-black/50 mb-1">Full Name</p>
                    <p style={{ fontWeight: 600 }}>{user.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-black/50 mb-1">Phone Number</p>
                    <p style={{ fontWeight: 600 }}>{user.phone}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm text-black/50 mb-1">Email Address</p>
                    <p style={{ fontWeight: 600 }}>{user.email}</p>
                  </div>
                </div>
              )}
            </Card>

            {/* Delivery Addresses */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-black" style={{ fontWeight: 800 }}>Delivery Addresses</h2>
                <Dialog open={isAddingAddress} onOpenChange={setIsAddingAddress}>
                  <DialogTrigger asChild>
                    <Button className="bg-[#3B9EFF] hover:bg-[#3B9EFF]/90 text-white">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Address
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[600px]">
                    <DialogHeader>
                      <DialogTitle>Add New Address</DialogTitle>
                      <DialogDescription>
                        Add a new delivery address to your account
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid grid-cols-2 gap-4 py-4">
                      <div>
                        <Label htmlFor="label">Address Label</Label>
                        <Input
                          id="label"
                          placeholder="e.g., Home, Office"
                          value={addressForm.label}
                          onChange={(e) => setAddressForm({ ...addressForm, label: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="type">Type</Label>
                        <select
                          id="type"
                          value={addressForm.type}
                          onChange={(e) => setAddressForm({ ...addressForm, type: e.target.value as any })}
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg"
                        >
                          <option value="home">Home</option>
                          <option value="office">Office</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                      <div>
                        <Label htmlFor="fullName">Full Name</Label>
                        <Input
                          id="fullName"
                          value={addressForm.fullName}
                          onChange={(e) => setAddressForm({ ...addressForm, fullName: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="addressPhone">Phone Number</Label>
                        <Input
                          id="addressPhone"
                          value={addressForm.phone}
                          onChange={(e) => setAddressForm({ ...addressForm, phone: e.target.value })}
                        />
                      </div>
                      <div className="col-span-2">
                        <Label htmlFor="address">Street Address</Label>
                        <Input
                          id="address"
                          value={addressForm.address}
                          onChange={(e) => setAddressForm({ ...addressForm, address: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="city">City</Label>
                        <Input
                          id="city"
                          value={addressForm.city}
                          onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="province">Province</Label>
                        <Input
                          id="province"
                          value={addressForm.province}
                          onChange={(e) => setAddressForm({ ...addressForm, province: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="postalCode">Postal Code</Label>
                        <Input
                          id="postalCode"
                          value={addressForm.postalCode}
                          onChange={(e) => setAddressForm({ ...addressForm, postalCode: e.target.value })}
                        />
                      </div>
                    </div>
                    <Button 
                      className="w-full bg-[#3B9EFF] hover:bg-[#3B9EFF]/90 text-white"
                      onClick={handleAddAddress}
                    >
                      Save Address
                    </Button>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="space-y-4">
                {user.addresses.map((address) => (
                  <div
                    key={address.id}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      address.isDefault
                        ? 'border-[#3B9EFF] bg-[#3B9EFF]/5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3 flex-1">
                        <div className={`p-2 rounded-lg ${address.isDefault ? 'bg-[#3B9EFF]' : 'bg-gray-100'}`}>
                          {address.type === 'home' ? (
                            <Home className={`h-5 w-5 ${address.isDefault ? 'text-white' : 'text-black/60'}`} />
                          ) : address.type === 'office' ? (
                            <Briefcase className={`h-5 w-5 ${address.isDefault ? 'text-white' : 'text-black/60'}`} />
                          ) : (
                            <MapPin className={`h-5 w-5 ${address.isDefault ? 'text-white' : 'text-black/60'}`} />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <p style={{ fontWeight: 700 }}>{address.label}</p>
                            {address.isDefault && (
                              <Badge className="bg-[#BFFF00] text-black border-0">
                                <Check className="h-3 w-3 mr-1" />
                                Default
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm mb-1" style={{ fontWeight: 600 }}>{address.fullName}</p>
                          <p className="text-sm text-black/60">{address.phone}</p>
                          <p className="text-sm text-black/60 mt-2">{address.address}</p>
                          <p className="text-sm text-black/60">{address.city}, {address.province} {address.postalCode}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        {!address.isDefault && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setDefaultAddress(address.id)}
                          >
                            Set Default
                          </Button>
                        )}
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDeleteAddress(address.id)}
                          className="text-red-600 border-red-200 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Recent Orders */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-black" style={{ fontWeight: 800 }}>Recent Orders</h2>
                <Button
                  variant="outline"
                  onClick={() => onNavigate('orders')}
                  className="border-[#3B9EFF] text-[#3B9EFF]"
                >
                  View All Orders
                </Button>
              </div>

              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div
                    key={order.id}
                    className="border border-gray-200 rounded-xl p-4 hover:border-[#3B9EFF]/30 transition-all cursor-pointer"
                    onClick={() => onNavigate('orders', { orderId: order.id })}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p style={{ fontWeight: 700 }}>{order.orderNumber}</p>
                        <p className="text-sm text-black/60">{new Date(order.date).toLocaleDateString()}</p>
                      </div>
                      <Badge
                        className={`${
                          order.status === 'delivered'
                            ? 'bg-green-100 text-green-700'
                            : order.status === 'shipped'
                            ? 'bg-blue-100 text-blue-700'
                            : order.status === 'processing'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-gray-100 text-gray-700'
                        } border-0`}
                      >
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </Badge>
                    </div>
                    <div className="flex gap-3 mb-3">
                      {order.items.slice(0, 3).map((item) => (
                        <div key={item.id} className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                      ))}
                      {order.items.length > 3 && (
                        <div className="w-16 h-16 rounded-lg bg-gray-100 flex items-center justify-center">
                          <p className="text-sm" style={{ fontWeight: 700 }}>+{order.items.length - 3}</p>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-black/60">{order.items.length} item(s)</p>
                      <p style={{ fontWeight: 700 }}>Rp{order.total.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Recent Drops */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-black" style={{ fontWeight: 800 }}>Recent Drops</h2>
                <Button
                  variant="outline"
                  onClick={() => onNavigate('tracking')}
                  className="border-[#3B9EFF] text-[#3B9EFF]"
                >
                  View All Drops
                </Button>
              </div>

              {recentDrops.length === 0 ? (
                <div className="text-center py-8">
                  <Recycle className="h-12 w-12 text-black/20 mx-auto mb-3" />
                  <p className="text-black/60 mb-4">You haven't dropped off any items yet</p>
                  <Button
                    className="bg-[#3B9EFF] hover:bg-[#3B9EFF]/90 text-white"
                    onClick={() => onNavigate('drop-submission')}
                  >
                    Drop Off Items
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {recentDrops.map((drop) => {
                    const StatusIcon = getDropStatusIcon(drop.status);
                    return (
                      <div
                        key={drop.id}
                        className="border border-gray-200 rounded-xl p-4 hover:border-[#3B9EFF]/30 transition-all cursor-pointer"
                        onClick={() => onNavigate('tracking')}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <p style={{ fontWeight: 700 }}>{drop.id}</p>
                            <p className="text-sm text-black/60">
                              {new Date(drop.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                          <Badge className={`${getDropStatusColor(drop.status)} border-0 flex items-center gap-1`}>
                            <StatusIcon className="h-3 w-3" />
                            {drop.status.charAt(0).toUpperCase() + drop.status.slice(1).replace('-', ' ')}
                          </Badge>
                        </div>
                        
                        {drop.photos.length > 0 && (
                          <div className="flex gap-2 mb-3">
                            {drop.photos.slice(0, 4).map((photo, idx) => (
                              <div key={idx} className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100">
                                <img src={photo} alt={`Drop item ${idx + 1}`} className="w-full h-full object-cover" />
                              </div>
                            ))}
                            {drop.photos.length > 4 && (
                              <div className="w-16 h-16 rounded-lg bg-gray-100 flex items-center justify-center">
                                <p className="text-sm" style={{ fontWeight: 700 }}>+{drop.photos.length - 4}</p>
                              </div>
                            )}
                          </div>
                        )}

                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-black/60">{drop.itemCount} item(s)</p>
                            <p className="text-xs text-black/50">
                              {drop.method === 'store' ? 'Store Drop-off' : drop.method === 'jnt' ? 'J&T Pickup' : 'Home Pickup'}
                            </p>
                          </div>
                          <div className="text-right">
                            {drop.finalCoins ? (
                              <div className="flex items-center gap-1">
                                <Award className="h-4 w-4 text-[#BFFF00]" />
                                <p style={{ fontWeight: 700 }} className="text-[#3B9EFF]">
                                  {drop.finalCoins} Coins
                                </p>
                              </div>
                            ) : (
                              <p className="text-sm text-black/60">
                                {drop.estimatedCoins.min}-{drop.estimatedCoins.max} Coins
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
