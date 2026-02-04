import { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
  Coins,
  TrendingUp,
  TrendingDown,
  Award,
  Package,
  ShoppingBag,
  Gift,
  Sparkles,
  ArrowLeft,
  Calendar,
  Clock,
  Trophy,
  Target,
  Flame,
  Leaf,
  Heart,
  Star,
  ChevronRight,
  Download,
  Filter
} from 'lucide-react';
import { useCoins, CoinTransaction, Achievement } from '../lib/coin-context';
import { useDropRequests } from '../lib/drop-context';

interface MemberDashboardProps {
  onNavigate: (page: string) => void;
}

export function MemberDashboard({ onNavigate }: MemberDashboardProps) {
  const { balance, totalEarned, totalSpent, transactions, achievements } = useCoins();
  const { dropRequests } = useDropRequests();
  const [transactionFilter, setTransactionFilter] = useState<'all' | 'earn' | 'spend'>('all');

  const unlockedAchievements = achievements.filter(a => a.unlocked);
  const lockedAchievements = achievements.filter(a => !a.unlocked);
  const totalItemsDropped = dropRequests.reduce((sum, req) => sum + req.itemCount, 0);
  const pendingDrops = dropRequests.filter(req => req.status !== 'completed').length;

  const filteredTransactions = transactions.filter(tx => {
    if (transactionFilter === 'all') return true;
    return tx.type === transactionFilter;
  });

  const recentTransactions = filteredTransactions.slice(0, 10);

  const categoryIcons: Record<string, any> = {
    drop: Package,
    bonus: Sparkles,
    achievement: Award,
    referral: Heart,
    redemption: Gift,
    purchase: ShoppingBag,
    shopping: ShoppingBag
  };

  const achievementIcons: Record<string, any> = {
    Package,
    Leaf,
    Award,
    Trophy,
    Coins,
    Sparkles,
    ShoppingBag,
    TrendingUp,
    Gift
  };

  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Header */}
      <div className="bg-white border-b border-black/5">
        <div className="container mx-auto px-4 py-6">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 text-black/70 hover:text-black transition-colors group"
          >
            <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
            <span style={{ fontWeight: 700 }}>Back to Home</span>
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="mb-2" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 900 }}>
            Member Dashboard
          </h1>
          <p className="text-black/60 text-lg">Track your eco coins, achievements, and impact</p>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {/* Current Balance */}
          <Card className="bg-gradient-to-br from-amber-500 to-amber-600 text-white border-0 shadow-xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
            <div className="relative p-6">
              <div className="flex items-center justify-between mb-3">
                <Coins className="h-8 w-8 text-white/80" />
                <TrendingUp className="h-5 w-5 text-white/60" />
              </div>
              <p className="text-white/80 text-sm mb-1" style={{ fontWeight: 600 }}>Current Balance</p>
              <p className="text-white" style={{ fontSize: '2.25rem', fontWeight: 900, lineHeight: 1 }}>
                {balance.toLocaleString()}
              </p>
              <p className="text-white/70 text-sm mt-2">≈ Rp {(balance * 1000).toLocaleString()}</p>
            </div>
          </Card>

          {/* Total Earned */}
          <Card className="p-6 border-2 border-emerald-200 bg-gradient-to-br from-emerald-50 to-white">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-white" />
              </div>
              <Badge className="bg-emerald-500 text-white border-0">Lifetime</Badge>
            </div>
            <p className="text-black/60 text-sm mb-1" style={{ fontWeight: 600 }}>Total Earned</p>
            <p className="text-black" style={{ fontSize: '2.25rem', fontWeight: 900, lineHeight: 1 }}>
              {totalEarned.toLocaleString()}
            </p>
          </Card>

          {/* Total Spent */}
          <Card className="p-6 border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-white">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-[#3B9EFF] rounded-xl flex items-center justify-center">
                <TrendingDown className="h-5 w-5 text-white" />
              </div>
              <Badge className="bg-[#3B9EFF] text-white border-0">Redeemed</Badge>
            </div>
            <p className="text-black/60 text-sm mb-1" style={{ fontWeight: 600 }}>Total Spent</p>
            <p className="text-black" style={{ fontSize: '2.25rem', fontWeight: 900, lineHeight: 1 }}>
              {totalSpent.toLocaleString()}
            </p>
          </Card>

          {/* Achievements */}
          <Card className="p-6 border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-white">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-purple-500 rounded-xl flex items-center justify-center">
                <Trophy className="h-5 w-5 text-white" />
              </div>
              <Badge className="bg-purple-500 text-white border-0">Unlocked</Badge>
            </div>
            <p className="text-black/60 text-sm mb-1" style={{ fontWeight: 600 }}>Achievements</p>
            <p className="text-black" style={{ fontSize: '2.25rem', fontWeight: 900, lineHeight: 1 }}>
              {unlockedAchievements.length}/{achievements.length}
            </p>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-4 mb-12">
          <Button
            size="lg"
            onClick={() => onNavigate('rewards')}
            className="bg-gradient-to-r from-[#3B9EFF] to-blue-500 hover:from-[#3B9EFF]/90 hover:to-blue-500/90 text-white h-16 justify-between"
          >
            <span className="flex items-center gap-3">
              <Gift className="h-5 w-5" />
              <span style={{ fontWeight: 700 }}>Redeem Rewards</span>
            </span>
            <ChevronRight className="h-5 w-5" />
          </Button>
          
          <Button
            size="lg"
            onClick={() => onNavigate('drop-off')}
            className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-500/90 hover:to-emerald-600/90 text-white h-16 justify-between"
          >
            <span className="flex items-center gap-3">
              <Package className="h-5 w-5" />
              <span style={{ fontWeight: 700 }}>Drop Off Items</span>
            </span>
            <ChevronRight className="h-5 w-5" />
          </Button>
          
          <Button
            size="lg"
            onClick={() => onNavigate('shop-women')}
            className="bg-gradient-to-r from-black to-gray-800 hover:from-black/90 hover:to-gray-800/90 text-white h-16 justify-between"
          >
            <span className="flex items-center gap-3">
              <ShoppingBag className="h-5 w-5" />
              <span style={{ fontWeight: 700 }}>Shop with Coins</span>
            </span>
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="transactions" className="w-full">
          <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent gap-8 mb-8">
            <TabsTrigger
              value="transactions"
              className="rounded-none border-b-4 border-transparent data-[state=active]:border-black data-[state=active]:bg-transparent pb-4 px-0 text-lg"
              style={{ fontWeight: 700 }}
            >
              <Clock className="mr-2 h-5 w-5" />
              Transactions
            </TabsTrigger>
            <TabsTrigger
              value="achievements"
              className="rounded-none border-b-4 border-transparent data-[state=active]:border-black data-[state=active]:bg-transparent pb-4 px-0 text-lg"
              style={{ fontWeight: 700 }}
            >
              <Trophy className="mr-2 h-5 w-5" />
              Achievements
            </TabsTrigger>
            <TabsTrigger
              value="activity"
              className="rounded-none border-b-4 border-transparent data-[state=active]:border-black data-[state=active]:bg-transparent pb-4 px-0 text-lg"
              style={{ fontWeight: 700 }}
            >
              <Flame className="mr-2 h-5 w-5" />
              Activity
            </TabsTrigger>
          </TabsList>

          {/* Transactions Tab */}
          <TabsContent value="transactions" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="mb-1" style={{ fontSize: '1.5rem', fontWeight: 800 }}>
                  Transaction History
                </h3>
                <p className="text-black/60">All your coin earnings and spending</p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant={transactionFilter === 'all' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setTransactionFilter('all')}
                  className={transactionFilter === 'all' ? 'bg-black' : ''}
                >
                  All
                </Button>
                <Button
                  variant={transactionFilter === 'earn' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setTransactionFilter('earn')}
                  className={transactionFilter === 'earn' ? 'bg-emerald-500 hover:bg-emerald-600' : ''}
                >
                  <TrendingUp className="mr-2 h-4 w-4" />
                  Earned
                </Button>
                <Button
                  variant={transactionFilter === 'spend' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setTransactionFilter('spend')}
                  className={transactionFilter === 'spend' ? 'bg-red-500 hover:bg-red-600' : ''}
                >
                  <TrendingDown className="mr-2 h-4 w-4" />
                  Spent
                </Button>
              </div>
            </div>

            {recentTransactions.length === 0 ? (
              <Card className="p-12 text-center">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Clock className="h-10 w-10 text-gray-400" />
                </div>
                <h4 className="mb-2" style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                  No Transactions Yet
                </h4>
                <p className="text-black/60 mb-6">
                  Start earning coins by dropping off items or making purchases
                </p>
                <Button onClick={() => onNavigate('drop-off')} className="bg-[#3B9EFF]">
                  <Package className="mr-2 h-4 w-4" />
                  Drop Off Items
                </Button>
              </Card>
            ) : (
              <div className="space-y-3">
                {recentTransactions.map((tx) => {
                  const Icon = categoryIcons[tx.category] || Coins;
                  const isEarn = tx.type === 'earn';

                  return (
                    <Card key={tx.id} className="p-5 border-2 border-black/5 hover:border-black/10 transition-all">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 flex-1">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                            isEarn ? 'bg-emerald-100' : 'bg-red-100'
                          }`}>
                            <Icon className={`h-6 w-6 ${isEarn ? 'text-emerald-600' : 'text-red-600'}`} />
                          </div>
                          <div className="flex-1">
                            <p className="text-black mb-1" style={{ fontWeight: 700 }}>
                              {tx.description}
                            </p>
                            <div className="flex items-center gap-3">
                              <Badge variant="outline" className="capitalize text-xs">
                                {tx.category}
                              </Badge>
                              <span className="text-xs text-black/50 flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {formatDate(tx.timestamp)}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`mb-1 ${isEarn ? 'text-emerald-600' : 'text-red-600'}`} style={{ fontSize: '1.5rem', fontWeight: 900, lineHeight: 1 }}>
                            {isEarn ? '+' : ''}{tx.amount.toLocaleString()}
                          </p>
                          <p className="text-xs text-black/50">
                            Balance: {tx.balance.toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}

            {filteredTransactions.length > 10 && (
              <div className="text-center pt-6">
                <Button variant="outline" size="lg">
                  <Download className="mr-2 h-4 w-4" />
                  Export Full History (CSV)
                </Button>
              </div>
            )}
          </TabsContent>

          {/* Achievements Tab */}
          <TabsContent value="achievements" className="space-y-8">
            {/* Unlocked Achievements */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center">
                  <Trophy className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="text-black" style={{ fontSize: '1.5rem', fontWeight: 800 }}>
                    Unlocked Achievements
                  </h3>
                  <p className="text-black/60">{unlockedAchievements.length} achievements completed</p>
                </div>
              </div>

              {unlockedAchievements.length === 0 ? (
                <Card className="p-8 text-center border-2 border-dashed border-black/10">
                  <p className="text-black/60">Complete activities to unlock your first achievement!</p>
                </Card>
              ) : (
                <div className="grid md:grid-cols-2 gap-4">
                  {unlockedAchievements.map((achievement) => {
                    const Icon = achievementIcons[achievement.icon] || Award;
                    return (
                      <Card key={achievement.id} className="p-6 border-2 border-amber-200 bg-gradient-to-br from-amber-50 to-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-amber-300/20 rounded-full blur-2xl" />
                        <div className="relative">
                          <div className="flex items-start justify-between mb-4">
                            <div className="w-14 h-14 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center shadow-lg">
                              <Icon className="h-7 w-7 text-white" />
                            </div>
                            <Badge className="bg-emerald-500 text-white border-0">
                              <Check className="h-3 w-3 mr-1" />
                              Unlocked
                            </Badge>
                          </div>
                          <h4 className="text-black mb-2" style={{ fontWeight: 800, fontSize: '1.125rem' }}>
                            {achievement.name}
                          </h4>
                          <p className="text-black/60 text-sm mb-4">{achievement.description}</p>
                          <div className="flex items-center justify-between pt-4 border-t border-black/5">
                            <div className="flex items-center gap-2">
                              <Coins className="h-5 w-5 text-amber-500" />
                              <span className="text-black" style={{ fontWeight: 700 }}>
                                +{achievement.reward} coins
                              </span>
                            </div>
                            {achievement.unlockedAt && (
                              <span className="text-xs text-black/50">
                                {formatDate(achievement.unlockedAt)}
                              </span>
                            )}
                          </div>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Locked Achievements */}
            {lockedAchievements.length > 0 && (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gray-200 rounded-xl flex items-center justify-center">
                    <Target className="h-5 w-5 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="text-black" style={{ fontSize: '1.5rem', fontWeight: 800 }}>
                      Available Achievements
                    </h3>
                    <p className="text-black/60">Keep going to unlock these rewards</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {lockedAchievements.map((achievement) => {
                    const Icon = achievementIcons[achievement.icon] || Award;
                    return (
                      <Card key={achievement.id} className="p-6 border-2 border-dashed border-black/10 opacity-60 hover:opacity-80 transition-opacity">
                        <div className="flex items-start justify-between mb-4">
                          <div className="w-14 h-14 bg-gray-200 rounded-2xl flex items-center justify-center">
                            <Icon className="h-7 w-7 text-gray-400" />
                          </div>
                          <Badge variant="outline" className="border-black/20 text-black/40">
                            Locked
                          </Badge>
                        </div>
                        <h4 className="text-black mb-2" style={{ fontWeight: 800, fontSize: '1.125rem' }}>
                          {achievement.name}
                        </h4>
                        <p className="text-black/60 text-sm mb-4">{achievement.description}</p>
                        <div className="flex items-center gap-2 pt-4 border-t border-black/5">
                          <Coins className="h-5 w-5 text-gray-400" />
                          <span className="text-black/60" style={{ fontWeight: 700 }}>
                            Reward: +{achievement.reward} coins
                          </span>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </div>
            )}
          </TabsContent>

          {/* Activity Tab */}
          <TabsContent value="activity" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              {/* Drop Stats */}
              <Card className="p-6 border-2 border-emerald-200 bg-gradient-to-br from-emerald-50 to-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center">
                    <Package className="h-6 w-6 text-white" />
                  </div>
                  <Leaf className="h-8 w-8 text-emerald-500/30" />
                </div>
                <h4 className="text-black mb-1" style={{ fontWeight: 800, fontSize: '1.125rem' }}>
                  Items Dropped
                </h4>
                <p className="text-black" style={{ fontSize: '2.5rem', fontWeight: 900, lineHeight: 1 }}>
                  {totalItemsDropped}
                </p>
                <p className="text-emerald-600 text-sm mt-2" style={{ fontWeight: 600 }}>
                  {pendingDrops} pending drops
                </p>
              </Card>

              {/* Shopping Stats */}
              <Card className="p-6 border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-[#3B9EFF] rounded-xl flex items-center justify-center">
                    <ShoppingBag className="h-6 w-6 text-white" />
                  </div>
                  <Star className="h-8 w-8 text-[#3B9EFF]/30" />
                </div>
                <h4 className="text-black mb-1" style={{ fontWeight: 800, fontSize: '1.125rem' }}>
                  Shop Purchases
                </h4>
                <p className="text-black" style={{ fontSize: '2.5rem', fontWeight: 900, lineHeight: 1 }}>
                  {transactions.filter(t => t.category === 'shopping').length}
                </p>
                <p className="text-[#3B9EFF] text-sm mt-2" style={{ fontWeight: 600 }}>
                  Supporting circular fashion
                </p>
              </Card>

              {/* Redemption Stats */}
              <Card className="p-6 border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center">
                    <Gift className="h-6 w-6 text-white" />
                  </div>
                  <Sparkles className="h-8 w-8 text-purple-500/30" />
                </div>
                <h4 className="text-black mb-1" style={{ fontWeight: 800, fontSize: '1.125rem' }}>
                  Rewards Redeemed
                </h4>
                <p className="text-black" style={{ fontSize: '2.5rem', fontWeight: 900, lineHeight: 1 }}>
                  {transactions.filter(t => t.category === 'redemption').length}
                </p>
                <p className="text-purple-600 text-sm mt-2" style={{ fontWeight: 600 }}>
                  Making coins count
                </p>
              </Card>
            </div>

            {/* Impact Summary */}
            <Card className="p-8 bg-gradient-to-br from-black via-gray-900 to-black border-0 text-white">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#BFFF00] rounded-xl flex items-center justify-center">
                  <Leaf className="h-6 w-6 text-black" />
                </div>
                <div>
                  <h3 className="text-white mb-1" style={{ fontSize: '1.5rem', fontWeight: 800 }}>
                    Your Environmental Impact
                  </h3>
                  <p className="text-white/60">Making a difference through circular fashion</p>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
                  <p className="text-[#BFFF00] mb-2" style={{ fontWeight: 700 }}>Items Circulated</p>
                  <p className="text-white" style={{ fontSize: '2.5rem', fontWeight: 900, lineHeight: 1 }}>
                    {totalItemsDropped}
                  </p>
                  <p className="text-white/60 text-sm mt-2">Kept from landfills</p>
                </div>
                <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
                  <p className="text-[#BFFF00] mb-2" style={{ fontWeight: 700 }}>CO₂ Saved</p>
                  <p className="text-white" style={{ fontSize: '2.5rem', fontWeight: 900, lineHeight: 1 }}>
                    {(totalItemsDropped * 2.8).toFixed(1)}kg
                  </p>
                  <p className="text-white/60 text-sm mt-2">Carbon emissions reduced</p>
                </div>
                <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
                  <p className="text-[#BFFF00] mb-2" style={{ fontWeight: 700 }}>Water Saved</p>
                  <p className="text-white" style={{ fontSize: '2.5rem', fontWeight: 900, lineHeight: 1 }}>
                    {(totalItemsDropped * 1200).toLocaleString()}L
                  </p>
                  <p className="text-white/60 text-sm mt-2">Liters conserved</p>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

const Check = Award; // Reuse Award icon for checkmark
