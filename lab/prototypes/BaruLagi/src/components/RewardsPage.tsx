import { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { 
  Coins, 
  Gift, 
  Car, 
  Coffee, 
  ShoppingCart, 
  Tv, 
  Smartphone,
  Store,
  Sparkles,
  Check,
  Copy,
  Mail,
  Clock,
  Lock,
  ArrowLeft,
  TrendingUp,
  Award
} from 'lucide-react';
import { useCoins } from '../lib/coin-context';
import { toast } from 'sonner@2.0.3';

interface Reward {
  id: string;
  name: string;
  value: string;
  coinsCost: number;
  category: 'transport' | 'food' | 'ecommerce' | 'entertainment' | 'data' | 'shopping';
  icon: any;
  color: string;
  description: string;
  terms: string[];
  instructions: string[];
  provider: string;
}

interface Voucher {
  id: string;
  code: string;
  rewardId: string;
  rewardName: string;
  rewardValue: string;
  coinsCost: number;
  status: 'active' | 'used' | 'expired';
  redeemedAt: string;
  expiresAt: string;
  usageInstructions: {
    steps: string[];
    validUntil: string;
    termsAndConditions: string[];
  };
}

const rewards: Reward[] = [
  {
    id: 'gojek-50',
    name: 'Gojek Rp 50,000',
    value: 'Rp 50,000',
    coinsCost: 500,
    category: 'transport',
    icon: Car,
    color: 'from-emerald-500 to-emerald-600',
    description: 'Use for GoCar, GoRide, GoFood, or GoSend services',
    provider: 'Gojek Indonesia',
    terms: [
      'Valid for 90 days from redemption',
      'Can be used for all Gojek services',
      'Cannot be combined with other promos',
      'Non-refundable and non-transferable'
    ],
    instructions: [
      'Open Gojek app',
      'Go to "Promos" section',
      'Enter voucher code',
      'Code will be applied automatically to your next ride/order'
    ]
  },
  {
    id: 'gojek-100',
    name: 'Gojek Rp 100,000',
    value: 'Rp 100,000',
    coinsCost: 950,
    category: 'transport',
    icon: Car,
    color: 'from-emerald-500 to-emerald-600',
    description: 'Premium Gojek credit - Better value!',
    provider: 'Gojek Indonesia',
    terms: [
      'Valid for 90 days from redemption',
      'Can be used for all Gojek services',
      'Cannot be combined with other promos',
      'Non-refundable and non-transferable'
    ],
    instructions: [
      'Open Gojek app',
      'Go to "Promos" section',
      'Enter voucher code',
      'Code will be applied automatically'
    ]
  },
  {
    id: 'starbucks-75',
    name: 'Starbucks Rp 75,000',
    value: 'Rp 75,000',
    coinsCost: 700,
    category: 'food',
    icon: Coffee,
    color: 'from-green-700 to-green-800',
    description: 'Enjoy your favorite Starbucks beverages',
    provider: 'Starbucks Indonesia',
    terms: [
      'Valid at all Starbucks Indonesia locations',
      'Cannot be used to purchase whole beans',
      'Valid for 90 days',
      'One-time use only'
    ],
    instructions: [
      'Show voucher code at Starbucks cashier',
      'Code will be scanned from your phone',
      'Voucher amount will be deducted from total',
      'Any remaining balance will be forfeited'
    ]
  },
  {
    id: 'shopee-100',
    name: 'Shopee Rp 100,000',
    value: 'Rp 100,000',
    coinsCost: 900,
    category: 'ecommerce',
    icon: ShoppingCart,
    color: 'from-orange-500 to-orange-600',
    description: 'Shop anything on Shopee with this voucher',
    provider: 'Shopee Indonesia',
    terms: [
      'Minimum purchase Rp 200,000',
      'Valid platform-wide (some exclusions apply)',
      'Cannot be combined with Shopee Coins',
      'Valid for 90 days'
    ],
    instructions: [
      'Add items to cart on Shopee',
      'Proceed to checkout',
      'Enter voucher code in "Voucher" field',
      'Discount will be applied automatically'
    ]
  },
  {
    id: 'netflix-1month',
    name: 'Netflix 1 Month Premium',
    value: '1 Month Subscription',
    coinsCost: 1500,
    category: 'entertainment',
    icon: Tv,
    color: 'from-red-600 to-red-700',
    description: '4K quality, 4 screens - Premium plan',
    provider: 'Netflix',
    terms: [
      'Premium plan (4 screens, Ultra HD)',
      'Valid for new and existing users',
      'Auto-renewal can be disabled',
      'Activate within 90 days'
    ],
    instructions: [
      'Go to netflix.com/redeem',
      'Enter the voucher code',
      'Sign in or create account',
      'Start watching immediately'
    ]
  },
  {
    id: 'telkomsel-10gb',
    name: 'Telkomsel 10GB Data',
    value: '10GB 4G Data',
    coinsCost: 400,
    category: 'data',
    icon: Smartphone,
    color: 'from-red-500 to-red-600',
    description: 'Best value! 10GB data package for 30 days',
    provider: 'Telkomsel',
    terms: [
      'Valid for 30 days from activation',
      'Works on Telkomsel network nationwide',
      '4G/LTE speed',
      'Cannot be transferred to other numbers'
    ],
    instructions: [
      'Dial *363*CODE# (replace CODE with voucher)',
      'Wait for confirmation SMS',
      'Data will be activated immediately',
      'Check balance with *888#'
    ]
  },
  {
    id: 'shop-credit-200',
    name: 'BaruLagi Shop Credit Rp 200K',
    value: 'Rp 200,000',
    coinsCost: 1800,
    category: 'shopping',
    icon: Store,
    color: 'from-blue-500 to-blue-600',
    description: 'Premium credit for BaruLagi Shop purchases',
    provider: 'BaruLagi by Findit',
    terms: [
      'Valid only on BaruLagi Shop',
      'Can be stacked with coin payments',
      'Valid for 180 days',
      'Non-refundable'
    ],
    instructions: [
      'Browse BaruLagi Shop',
      'Add items to cart',
      'At checkout, enter shop credit code',
      'Credit will be applied to total'
    ]
  }
];

interface RewardsPageProps {
  onNavigate: (page: string) => void;
}

export function RewardsPage({ onNavigate }: RewardsPageProps) {
  const { balance, spendCoins, unlockAchievement, achievements } = useCoins();
  const [selectedReward, setSelectedReward] = useState<Reward | null>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [showVoucherDialog, setShowVoucherDialog] = useState(false);
  const [voucherData, setVoucherData] = useState<Voucher | null>(null);
  const [isRedeeming, setIsRedeeming] = useState(false);
  const [myVouchers, setMyVouchers] = useState<Voucher[]>([]);
  const [activeTab, setActiveTab] = useState<'rewards' | 'vouchers'>('rewards');

  const categoryIcons: Record<string, any> = {
    transport: Car,
    food: Coffee,
    ecommerce: ShoppingCart,
    entertainment: Tv,
    data: Smartphone,
    shopping: Store
  };

  const categoryColors: Record<string, string> = {
    transport: 'bg-emerald-500',
    food: 'bg-green-700',
    ecommerce: 'bg-orange-500',
    entertainment: 'bg-red-600',
    data: 'bg-red-500',
    shopping: 'bg-blue-500'
  };

  const handleSelectReward = (reward: Reward) => {
    setSelectedReward(reward);
    setShowConfirmDialog(true);
  };

  const handleConfirmRedemption = async () => {
    if (!selectedReward) return;

    setIsRedeeming(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    const success = spendCoins(
      selectedReward.coinsCost,
      `Redeemed ${selectedReward.name}`,
      'redemption',
      selectedReward.id
    );

    if (success) {
      // Generate voucher
      const voucher: Voucher = {
        id: `voucher-${Date.now()}`,
        code: generateVoucherCode(selectedReward.id),
        rewardId: selectedReward.id,
        rewardName: selectedReward.name,
        rewardValue: selectedReward.value,
        coinsCost: selectedReward.coinsCost,
        status: 'active',
        redeemedAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(), // 90 days
        usageInstructions: {
          steps: selectedReward.instructions,
          validUntil: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toLocaleDateString('id-ID'),
          termsAndConditions: selectedReward.terms
        }
      };

      setVoucherData(voucher);
      setMyVouchers(prev => [voucher, ...prev]);
      setShowConfirmDialog(false);
      setShowVoucherDialog(true);

      // Check for first redemption achievement
      const firstRedemptionAchievement = achievements.find(a => a.id === 'first-redemption');
      if (firstRedemptionAchievement && !firstRedemptionAchievement.unlocked) {
        setTimeout(() => {
          unlockAchievement('first-redemption');
          toast.success('Achievement Unlocked! 🏆', {
            description: 'First Redemption - Earned 100 coins!'
          });
        }, 2000);
      }

      toast.success('Voucher redeemed successfully! 🎉', {
        description: `${selectedReward.name} has been added to your vouchers.`
      });
    } else {
      toast.error('Insufficient coins', {
        description: `You need ${selectedReward.coinsCost - balance} more coins to redeem this reward.`
      });
    }

    setIsRedeeming(false);
  };

  const generateVoucherCode = (rewardId: string): string => {
    const prefix = rewardId.split('-')[0].toUpperCase();
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `${prefix}-${timestamp}-${random}`;
  };

  const copyVoucherCode = (code: string) => {
    navigator.clipboard.writeText(code);
    toast.success('Code copied!', {
      description: 'Voucher code copied to clipboard'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Header */}
      <div className="bg-white border-b border-black/5 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 text-black/70 hover:text-black transition-colors group"
            >
              <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
              <span style={{ fontWeight: 700 }}>Back</span>
            </button>
            <div className="flex gap-3">
              <Button
                variant={activeTab === 'rewards' ? 'default' : 'outline'}
                onClick={() => setActiveTab('rewards')}
                className={activeTab === 'rewards' ? 'bg-black' : ''}
              >
                <Gift className="mr-2 h-4 w-4" />
                Rewards
              </Button>
              <Button
                variant={activeTab === 'vouchers' ? 'default' : 'outline'}
                onClick={() => setActiveTab('vouchers')}
                className={activeTab === 'vouchers' ? 'bg-black' : ''}
              >
                <Award className="mr-2 h-4 w-4" />
                My Vouchers
                {myVouchers.length > 0 && (
                  <Badge className="ml-2 bg-[#BFFF00] text-black border-0">
                    {myVouchers.length}
                  </Badge>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {activeTab === 'rewards' ? (
          <>
            {/* Hero Balance Card */}
            <div className="mb-12 relative overflow-hidden">
              <Card className="bg-gradient-to-br from-black via-gray-900 to-black border-0 shadow-2xl">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30" />
                
                {/* Animated orbs */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-[#BFFF00] rounded-full blur-3xl opacity-10 animate-pulse" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#3B9EFF] rounded-full blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '1s' }} />
                
                <div className="relative p-8 md:p-12">
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-14 h-14 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center shadow-xl">
                          <Coins className="h-7 w-7 text-white" />
                        </div>
                        <div>
                          <p className="text-white/70 text-sm uppercase tracking-wider" style={{ fontWeight: 600 }}>
                            Your Eco Coins
                          </p>
                          <p className="text-white/50 text-xs">Available Balance</p>
                        </div>
                      </div>
                      
                      <div className="mb-6">
                        <div className="flex items-baseline gap-3">
                          <span className="text-white" style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', fontWeight: 900, lineHeight: 1 }}>
                            {balance.toLocaleString()}
                          </span>
                          <span className="text-white/60 text-2xl mb-2" style={{ fontWeight: 700 }}>
                            coins
                          </span>
                        </div>
                        <p className="text-[#BFFF00] mt-2" style={{ fontWeight: 600 }}>
                          ≈ Rp {(balance * 1000).toLocaleString()} value
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-6">
                        <div>
                          <p className="text-white/50 text-xs mb-1">Ready to Spend</p>
                          <p className="text-white" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
                            {balance}
                          </p>
                        </div>
                        <div className="border-l border-white/20 pl-6">
                          <p className="text-white/50 text-xs mb-1">Lowest Reward</p>
                          <p className="text-emerald-400" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
                            400 coins
                          </p>
                        </div>
                        <div className="border-l border-white/20 pl-6">
                          <p className="text-white/50 text-xs mb-1">Best Value</p>
                          <p className="text-[#BFFF00]" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
                            Data 10GB
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3">
                      <Button
                        size="lg"
                        onClick={() => onNavigate('drop-off')}
                        className="bg-[#BFFF00] hover:bg-[#BFFF00]/90 text-black border-0 h-14 px-8"
                      >
                        <Sparkles className="mr-2 h-5 w-5" />
                        Earn More Coins
                      </Button>
                      <Button
                        size="lg"
                        variant="outline"
                        onClick={() => onNavigate('shop-women')}
                        className="border-2 border-white/30 text-[rgb(0,0,0)] hover:bg-white/10 h-14 px-8"
                      >
                        <Store className="mr-2 h-5 w-5" />
                        Shop with Coins
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Rewards Grid */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="mb-2" style={{ fontSize: '2rem', fontWeight: 900 }}>
                    Available Rewards
                  </h2>
                  <p className="text-black/60">Redeem your coins for amazing rewards</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-black/50 mb-1">Best Value</p>
                  <Badge className="bg-gradient-to-r from-amber-400 to-amber-600 text-white border-0 px-4 py-2">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    125 Rp per coin
                  </Badge>
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rewards.map((reward) => {
                  const Icon = reward.icon;
                  const canAfford = balance >= reward.coinsCost;
                  const shortage = reward.coinsCost - balance;

                  return (
                    <Card
                      key={reward.id}
                      className={`group relative overflow-hidden border-2 transition-all duration-500 ${
                        canAfford 
                          ? 'border-black/10 hover:border-[#3B9EFF] hover:shadow-2xl cursor-pointer' 
                          : 'border-black/5 opacity-60'
                      }`}
                      onClick={() => canAfford && handleSelectReward(reward)}
                    >
                      {/* Background gradient */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${reward.color} opacity-0 group-hover:opacity-5 transition-opacity`} />
                      
                      {/* Lock overlay for unaffordable rewards */}
                      {!canAfford && (
                        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm z-10 flex items-center justify-center">
                          <div className="text-center p-6">
                            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-3">
                              <Lock className="h-8 w-8 text-white" />
                            </div>
                            <p className="text-white mb-1" style={{ fontWeight: 700 }}>
                              Need {shortage} more coins
                            </p>
                            <Button
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                onNavigate('drop-off');
                              }}
                              className="bg-[#BFFF00] hover:bg-[#BFFF00]/90 text-black border-0 mt-2"
                            >
                              Earn Coins
                            </Button>
                          </div>
                        </div>
                      )}

                      <div className="p-6">
                        {/* Icon & Category */}
                        <div className="flex items-start justify-between mb-4">
                          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${reward.color} flex items-center justify-center shadow-lg`}>
                            <Icon className="h-7 w-7 text-white" />
                          </div>
                          <Badge className={`${categoryColors[reward.category]} text-white border-0 capitalize`}>
                            {reward.category}
                          </Badge>
                        </div>

                        {/* Reward details */}
                        <h3 className="text-black mb-2" style={{ fontWeight: 800, fontSize: '1.25rem' }}>
                          {reward.name}
                        </h3>
                        <p className="text-black/60 text-sm mb-4 line-clamp-2">
                          {reward.description}
                        </p>

                        {/* Pricing */}
                        <div className="flex items-center justify-between pt-4 border-t border-black/5">
                          <div>
                            <p className="text-xs text-black/50 mb-1">Cost</p>
                            <div className="flex items-center gap-2">
                              <Coins className="h-5 w-5 text-amber-500" />
                              <span className="text-black" style={{ fontSize: '1.5rem', fontWeight: 900 }}>
                                {reward.coinsCost}
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-black/50 mb-1">Value</p>
                            <p className="text-emerald-600" style={{ fontWeight: 800 }}>
                              {reward.value}
                            </p>
                          </div>
                        </div>

                        {canAfford && (
                          <Button
                            className="w-full mt-4 bg-black hover:bg-black/90 text-white"
                            onClick={() => handleSelectReward(reward)}
                          >
                            Redeem Now
                          </Button>
                        )}
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>

            {/* Info Section */}
            <Card className="bg-gradient-to-br from-blue-50 to-blue-100/50 border-blue-200/50 p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#3B9EFF] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-black mb-2" style={{ fontWeight: 800, fontSize: '1.25rem' }}>
                    How to Earn More Coins
                  </h3>
                  <ul className="space-y-2 text-black/70">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span><strong>Drop off items:</strong> Earn 150-400 coins per item + instant 200 coin bonus</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span><strong>Shop purchases:</strong> Earn coins with every purchase from our shop</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span><strong>Unlock achievements:</strong> Complete milestones for bonus coins</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span><strong>Refer friends:</strong> Get 700+ coins per successful referral</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Card>
          </>
        ) : (
          /* My Vouchers Tab */
          <div>
            <div className="mb-8">
              <h2 className="mb-2" style={{ fontSize: '2rem', fontWeight: 900 }}>
                My Vouchers
              </h2>
              <p className="text-black/60">View and manage your redeemed vouchers</p>
            </div>

            {myVouchers.length === 0 ? (
              <Card className="p-12 text-center">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Gift className="h-10 w-10 text-gray-400" />
                </div>
                <h3 className="mb-2" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
                  No Vouchers Yet
                </h3>
                <p className="text-black/60 mb-6 max-w-md mx-auto">
                  You haven't redeemed any rewards yet. Browse available rewards and start redeeming!
                </p>
                <Button
                  onClick={() => setActiveTab('rewards')}
                  className="bg-[#3B9EFF] hover:bg-[#3B9EFF]/90"
                >
                  <Gift className="mr-2 h-4 w-4" />
                  Browse Rewards
                </Button>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {myVouchers.map((voucher) => {
                  const reward = rewards.find(r => r.id === voucher.rewardId);
                  if (!reward) return null;

                  const Icon = reward.icon;
                  const expiryDate = new Date(voucher.expiresAt);
                  const daysUntilExpiry = Math.ceil((expiryDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24));

                  return (
                    <Card key={voucher.id} className="overflow-hidden border-2 border-black/10">
                      <div className={`h-2 bg-gradient-to-r ${reward.color}`} />
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${reward.color} flex items-center justify-center`}>
                              <Icon className="h-6 w-6 text-white" />
                            </div>
                            <div>
                              <h4 className="text-black mb-1" style={{ fontWeight: 700 }}>
                                {voucher.rewardName}
                              </h4>
                              <p className="text-sm text-black/60">{voucher.rewardValue}</p>
                            </div>
                          </div>
                          <Badge className="bg-emerald-500 text-white border-0">
                            {voucher.status}
                          </Badge>
                        </div>

                        {/* Voucher Code */}
                        <div className="bg-gray-50 rounded-xl p-4 mb-4">
                          <p className="text-xs text-black/50 mb-2 uppercase tracking-wider" style={{ fontWeight: 600 }}>
                            Voucher Code
                          </p>
                          <div className="flex items-center justify-between gap-3">
                            <code className="text-black tracking-wider" style={{ fontSize: '1.125rem', fontWeight: 800 }}>
                              {voucher.code}
                            </code>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => copyVoucherCode(voucher.code)}
                            >
                              <Copy className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>

                        {/* Expiry */}
                        <div className="flex items-center gap-2 text-sm mb-4">
                          <Clock className="h-4 w-4 text-amber-500" />
                          <span className="text-black/60">
                            Expires in <strong>{daysUntilExpiry} days</strong> ({expiryDate.toLocaleDateString('id-ID')})
                          </span>
                        </div>

                        <Button
                          variant="outline"
                          className="w-full"
                          onClick={() => {
                            setVoucherData(voucher);
                            setShowVoucherDialog(true);
                          }}
                        >
                          View Details
                        </Button>
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle style={{ fontSize: '1.5rem', fontWeight: 800 }}>
              Confirm Redemption
            </DialogTitle>
            <DialogDescription>
              Review your redemption details before confirming
            </DialogDescription>
          </DialogHeader>

          {selectedReward && (
            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${selectedReward.color} flex items-center justify-center`}>
                  {React.createElement(selectedReward.icon, { className: 'h-7 w-7 text-white' })}
                </div>
                <div>
                  <h4 className="text-black mb-1" style={{ fontWeight: 700 }}>
                    {selectedReward.name}
                  </h4>
                  <p className="text-sm text-black/60">{selectedReward.value}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-black/5">
                  <span className="text-black/60">Current Balance</span>
                  <span className="text-black" style={{ fontWeight: 700 }}>
                    {balance} coins
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-black/5">
                  <span className="text-black/60">Cost</span>
                  <span className="text-red-500" style={{ fontWeight: 700 }}>
                    -{selectedReward.coinsCost} coins
                  </span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-black" style={{ fontWeight: 700 }}>Remaining Balance</span>
                  <span className="text-emerald-600" style={{ fontWeight: 800, fontSize: '1.125rem' }}>
                    {balance - selectedReward.coinsCost} coins
                  </span>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <div className="flex gap-3">
                  <Mail className="h-5 w-5 text-[#3B9EFF] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-black/70">
                      Voucher code will be displayed immediately and sent to your email for safekeeping.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowConfirmDialog(false)}
                  disabled={isRedeeming}
                >
                  Cancel
                </Button>
                <Button
                  className="flex-1 bg-[#3B9EFF] hover:bg-[#3B9EFF]/90"
                  onClick={handleConfirmRedemption}
                  disabled={isRedeeming}
                >
                  {isRedeeming ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                      Redeeming...
                    </>
                  ) : (
                    <>
                      <Check className="mr-2 h-4 w-4" />
                      Confirm Redemption
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Voucher Details Dialog */}
      <Dialog open={showVoucherDialog} onOpenChange={setShowVoucherDialog}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle style={{ fontSize: '1.5rem', fontWeight: 800 }}>
              🎉 Voucher Ready!
            </DialogTitle>
            <DialogDescription>
              Your voucher has been generated successfully
            </DialogDescription>
          </DialogHeader>

          {voucherData && (
            <div className="space-y-6">
              {/* Voucher Code - Prominent */}
              <div className="bg-gradient-to-br from-gray-900 to-black text-white rounded-2xl p-6 text-center">
                <p className="text-white/70 text-xs uppercase tracking-wider mb-3" style={{ fontWeight: 600 }}>
                  Your Voucher Code
                </p>
                <code className="text-white tracking-widest block mb-4" style={{ fontSize: '1.75rem', fontWeight: 900 }}>
                  {voucherData.code}
                </code>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => copyVoucherCode(voucherData.code)}
                  className="border-white/30 text-white hover:bg-white/10"
                >
                  <Copy className="mr-2 h-4 w-4" />
                  Copy Code
                </Button>
              </div>

              {/* Reward Details */}
              <div>
                <h4 className="text-black mb-3" style={{ fontWeight: 700 }}>
                  {voucherData.rewardName}
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-black/60">Value</span>
                    <span className="text-black" style={{ fontWeight: 700 }}>{voucherData.rewardValue}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-black/60">Valid Until</span>
                    <span className="text-black" style={{ fontWeight: 700 }}>
                      {voucherData.usageInstructions.validUntil}
                    </span>
                  </div>
                </div>
              </div>

              {/* Usage Instructions */}
              <div>
                <h5 className="text-black mb-3" style={{ fontWeight: 700 }}>How to Use:</h5>
                <ol className="space-y-2">
                  {voucherData.usageInstructions.steps.map((step, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="w-6 h-6 bg-[#3B9EFF] text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm" style={{ fontWeight: 700 }}>
                        {idx + 1}
                      </span>
                      <span className="text-black/70 text-sm">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Terms */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                <h5 className="text-black mb-2 text-sm" style={{ fontWeight: 700 }}>Terms & Conditions:</h5>
                <ul className="space-y-1">
                  {voucherData.usageInstructions.termsAndConditions.map((term, idx) => (
                    <li key={idx} className="text-xs text-black/60 flex gap-2">
                      <span>•</span>
                      <span>{term}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                className="w-full bg-black hover:bg-black/90"
                onClick={() => setShowVoucherDialog(false)}
              >
                Done
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
