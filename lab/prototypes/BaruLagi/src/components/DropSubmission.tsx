import { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { 
  ArrowRight, 
  ArrowLeft, 
  Upload, 
  X, 
  CheckCircle2,
  Sparkles,
  MapPin,
  Package,
  Home,
  ImageIcon,
  Info,
  Coins,
  TrendingUp,
  Shirt,
  Watch,
  ShoppingBag,
  Footprints,
  Backpack,
  Baby,
  Heart,
  Dumbbell,
  Plus,
  Minus,
  Store,
  Calendar,
  Clock,
  Phone,
  User,
  MessageSquare
} from 'lucide-react';
import { useDropRequests } from '../lib/drop-context';
import { useCoins } from '../lib/coin-context';
import { useLanguage } from '../lib/language-context';
import { toast } from 'sonner@2.0.3';
import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface DropSubmissionProps {
  onComplete: () => void;
  onCancel: () => void;
}

const getCategoryName = (id: string, t: (key: string) => string) => {
  return t(`category.${id}`);
};

const categories = [
  { id: 'tops', icon: Shirt, color: 'from-blue-500 to-blue-600' },
  { id: 'jeans', icon: Footprints, color: 'from-indigo-500 to-indigo-600' },
  { id: 'dresses', icon: Heart, color: 'from-pink-500 to-pink-600' },
  { id: 'kidswear', icon: Baby, color: 'from-yellow-500 to-yellow-600' },
  { id: 'bags', icon: ShoppingBag, color: 'from-purple-500 to-purple-600' },
  { id: 'shoes', icon: Footprints, color: 'from-green-500 to-green-600' },
  { id: 'accessories', icon: Watch, color: 'from-orange-500 to-orange-600' },
  { id: 'sportswear', icon: Dumbbell, color: 'from-red-500 to-red-600' }
];

const getDropMethods = (t: (key: string) => string) => [
  {
    id: 'store',
    icon: Store,
    name: t('drop.method.store.name'),
    shortName: t('drop.method.store.short'),
    description: t('drop.method.store.desc'),
    details: t('drop.method.store.details'),
    fee: t('drop.free'),
    feeAmount: 0,
    estimatedTime: t('drop.method.store.time'),
    availability: t('drop.method.store.availability'),
    recommended: true
  },
  {
    id: 'jnt',
    icon: Package,
    name: t('drop.method.jnt.name'),
    shortName: t('drop.method.jnt.short'),
    description: t('drop.method.jnt.desc'),
    details: t('drop.method.jnt.details'),
    fee: t('drop.free'),
    feeAmount: 0,
    estimatedTime: t('drop.method.jnt.time'),
    availability: t('drop.method.jnt.availability'),
    recommended: false
  },
  {
    id: 'pickup',
    icon: Home,
    name: t('drop.method.pickup.name'),
    shortName: t('drop.method.pickup.short'),
    description: t('drop.method.pickup.desc'),
    details: t('drop.method.pickup.details'),
    fee: 'Rp 15.000',
    feeAmount: 15000,
    estimatedTime: t('drop.method.pickup.time'),
    availability: t('drop.method.pickup.availability'),
    recommended: false
  }
];

export function DropSubmission({ onComplete, onCancel }: DropSubmissionProps) {
  const [step, setStep] = useState(1);
  const [itemCount, setItemCount] = useState(1);
  const [photos, setPhotos] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedMethod, setSelectedMethod] = useState<string>('');
  const [itemDescription, setItemDescription] = useState('');
  const [pickupName, setPickupName] = useState('');
  const [pickupPhone, setPickupPhone] = useState('');
  const [pickupAddress, setPickupAddress] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [pickupNotes, setPickupNotes] = useState('');
  
  const { addDropRequest } = useDropRequests();
  const { addCoins, unlockAchievement, achievements } = useCoins();
  const { t } = useLanguage();
  
  const dropMethods = getDropMethods(t);

  const calculateCoins = (count: number) => {
    const baseMin = 150;
    const baseMax = 400;
    const bonus = 200;
    const min = count * baseMin + bonus;
    const max = count * baseMax + bonus;
    return { min, max, bonus };
  };

  const estimatedCoins = calculateCoins(itemCount);
  const selectedMethodData = dropMethods.find(m => m.id === selectedMethod);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newPhotos = Array.from(files).slice(0, 5 - photos.length).map(file => URL.createObjectURL(file));
      setPhotos([...photos, ...newPhotos]);
      toast.success(`${newPhotos.length} ${t('toast.photoAdded')}`);
    }
  };

  const removePhoto = (index: number) => {
    setPhotos(photos.filter((_, i) => i !== index));
    toast.info(t('toast.photoRemoved'));
  };

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(c => c !== categoryId)
        : [...prev, categoryId]
    );
  };

  const incrementCount = () => setItemCount(prev => Math.min(prev + 1, 50));
  const decrementCount = () => setItemCount(prev => Math.max(prev - 1, 1));

  const canProceedStep1 = itemCount > 0;
  const canProceedStep2 = selectedCategories.length > 0;
  const canProceedStep3 = selectedMethod !== '';
  const canSubmit = selectedMethod && (
    selectedMethod !== 'pickup' || 
    (pickupName && pickupPhone && pickupAddress && pickupDate)
  );

  const handleSubmit = () => {
    if (!canSubmit) {
      toast.error(t('toast.fillRequired'));
      return;
    }

    const method = dropMethods.find(m => m.id === selectedMethod);
    if (!method) return;

    const dropId = `DROP-${Date.now().toString().slice(-6)}`;

    // Add drop request
    addDropRequest({
      itemCount: itemCount,
      photos,
      categories: selectedCategories.map(id => getCategoryName(id, t)),
      estimatedCoins: { min: estimatedCoins.min - estimatedCoins.bonus, max: estimatedCoins.max - estimatedCoins.bonus },
      dropMethod: method.name,
      method: selectedMethod as 'store' | 'jnt' | 'pickup',
    });

    // Award instant submission bonus
    addCoins(estimatedCoins.bonus, 'Drop-off submission bonus', 'bonus', dropId);

    // Check for first drop achievement
    const firstDropAchievement = achievements.find(a => a.id === 'first-drop');
    if (firstDropAchievement && !firstDropAchievement.unlocked) {
      setTimeout(() => {
        unlockAchievement('first-drop');
        toast.success('Achievement Unlocked! 🏆', {
          description: 'First Drop - Earned 500 bonus coins!'
        });
      }, 1500);
    }

    toast.success(`${t('toast.success')} +${estimatedCoins.bonus} ${t('toast.bonusCoins')} 🎉`, {
      description: t('toast.finalCoinsNote')
    });

    onComplete();
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#3B9EFF] to-[#3B9EFF]/90 py-12">
        <div className="container mx-auto px-4 max-w-5xl">
          <button
            onClick={onCancel}
            className="flex items-center gap-2 text-white/90 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span style={{ fontWeight: 600 }}>{t('drop.back')}</span>
          </button>
          
          <div className="flex items-start justify-between mb-8">
            <div>
              <h1 className="text-white mb-3" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900 }}>
                {t('drop.title')}
              </h1>
              <p className="text-white/80 text-lg max-w-2xl">
                {t('drop.subtitle')}
              </p>
            </div>
            
            {/* Coin Preview */}
            <div className="hidden md:block bg-white/10 backdrop-blur-sm border-2 border-white/30 rounded-2xl p-6 min-w-[200px]">
              <div className="flex items-center gap-2 mb-2">
                <Coins className="h-5 w-5 text-[#BFFF00]" />
                <span className="text-white/70 text-sm">{t('drop.estimated')}</span>
              </div>
              <div className="text-[#BFFF00]" style={{ fontSize: '2rem', fontWeight: 900, lineHeight: 1 }}>
                {estimatedCoins.min.toLocaleString()}
              </div>
              <div className="text-white/70 text-sm">
                - {estimatedCoins.max.toLocaleString()} {t('drop.coins')}
              </div>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center gap-2 max-w-2xl">
            {[
              { num: 1, label: t('drop.step1'), active: step === 1, completed: step > 1 },
              { num: 2, label: t('drop.step2'), active: step === 2, completed: step > 2 },
              { num: 3, label: t('drop.step3'), active: step === 3, completed: step > 3 }
            ].map((s, idx) => (
              <div key={s.num} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all mb-2 ${
                      s.completed
                        ? 'bg-[#BFFF00] text-black'
                        : s.active
                        ? 'bg-white text-[#3B9EFF] scale-110 shadow-lg'
                        : 'bg-white/20 text-white/60'
                    }`}
                    style={{ fontWeight: 700 }}
                  >
                    {s.completed ? <CheckCircle2 className="h-6 w-6" /> : s.num}
                  </div>
                  <span className={`text-xs text-center ${s.active ? 'text-white' : 'text-white/60'}`} style={{ fontWeight: s.active ? 600 : 400 }}>
                    {s.label}
                  </span>
                </div>
                {idx < 2 && (
                  <div className={`h-1 flex-1 mx-2 mb-8 transition-all ${s.completed ? 'bg-[#BFFF00]' : 'bg-white/20'}`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <AnimatePresence mode="wait">
          {/* Step 1: Item Details */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Hero Image Card */}
              <Card className="overflow-hidden border-2 border-black/5">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="relative aspect-[4/3] md:aspect-auto">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1523199455310-87b16c0eed11?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG90aGluZyUyMGRvbmF0aW9uJTIwaXRlbXN8ZW58MXx8fHwxNzYyNzU1NDA3fDA&ixlib=rb-4.1.0&q=80&w=1080"
                      alt="Drop off items"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <p style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                        💚 Setiap barang membuat dampak
                      </p>
                    </div>
                  </div>
                  
                  <div className="p-8">
                    <Badge className="mb-4 bg-[#3B9EFF]/10 text-[#3B9EFF] border-0">
                      <Info className="h-3 w-3 mr-1" />
                      {t('drop.guidelines')}
                    </Badge>
                    <h3 className="mb-4" style={{ fontSize: '1.5rem', fontWeight: 800 }}>
                      {t('drop.whatCanDrop')}
                    </h3>
                    <ul className="space-y-3">
                      {[
                        t('drop.guideline1'),
                        t('drop.guideline2'),
                        t('drop.guideline3'),
                        t('drop.guideline4'),
                        t('drop.guideline5')
                      ].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <CheckCircle2 className="h-3 w-3 text-green-600" />
                          </div>
                          <span className="text-black/70">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>

              {/* Item Count */}
              <Card className="p-8 border-2 border-[#3B9EFF]/20">
                <Label className="mb-4 block" style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                  {t('drop.howManyItems')}
                </Label>
                <p className="text-black/60 mb-6">
                  {t('drop.minMaxItems')}
                </p>

                <div className="flex items-center gap-6 mb-6">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={decrementCount}
                    disabled={itemCount <= 1}
                    className="w-14 h-14 rounded-xl border-2"
                  >
                    <Minus className="h-6 w-6" />
                  </Button>
                  
                  <div className="flex-1 max-w-xs">
                    <Input
                      type="number"
                      min="1"
                      max="50"
                      value={itemCount}
                      onChange={(e) => {
                        const val = parseInt(e.target.value) || 1;
                        setItemCount(Math.min(Math.max(val, 1), 50));
                      }}
                      className="text-center border-2 border-[#3B9EFF]/30 focus:border-[#3B9EFF] h-14 text-2xl"
                      style={{ fontWeight: 700 }}
                    />
                  </div>
                  
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={incrementCount}
                    disabled={itemCount >= 50}
                    className="w-14 h-14 rounded-xl border-2"
                  >
                    <Plus className="h-6 w-6" />
                  </Button>
                </div>

                {/* Coin Estimation */}
                <div className="p-6 bg-gradient-to-br from-[#3B9EFF]/5 via-[#BFFF00]/5 to-[#3B9EFF]/5 rounded-2xl border-2 border-[#3B9EFF]/20">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-black/60 mb-2 flex items-center gap-2">
                        <TrendingUp className="h-4 w-4" />
                        {t('drop.estimatedEarnings')}
                      </p>
                      <div className="flex items-baseline gap-3">
                        <span className="text-[#3B9EFF]" style={{ fontSize: '2.5rem', fontWeight: 900, lineHeight: 1 }}>
                          {estimatedCoins.min.toLocaleString()}
                        </span>
                        <span className="text-black/40">-</span>
                        <span className="text-[#3B9EFF]" style={{ fontSize: '2.5rem', fontWeight: 900, lineHeight: 1 }}>
                          {estimatedCoins.max.toLocaleString()}
                        </span>
                      </div>
                      <p className="text-black/50 text-sm mt-1">{t('drop.coins')}</p>
                    </div>
                    
                    <div className="bg-[#BFFF00] px-5 py-3 rounded-xl shadow-lg">
                      <div className="flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-black" />
                        <div>
                          <p className="text-black text-xs">{t('drop.instantBonus')}</p>
                          <p className="text-black" style={{ fontWeight: 900 }}>+{estimatedCoins.bonus}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-black/10">
                    <p className="text-xs text-black/60 flex items-start gap-2">
                      <Info className="h-4 w-4 flex-shrink-0 mt-0.5" />
                      {t('drop.finalAmountNote')}
                    </p>
                  </div>
                </div>
              </Card>

              {/* Photo Upload */}
              <Card className="p-8 border-2 border-black/5">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <Label className="mb-2 block" style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                      {t('drop.uploadPhotos')}
                    </Label>
                    <p className="text-sm text-black/60">
                      {t('drop.photoDesc')}
                    </p>
                  </div>
                  <Badge variant="outline" className="border-[#3B9EFF]/30">
                    {photos.length}/5
                  </Badge>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  {photos.map((photo, idx) => (
                    <div key={idx} className="relative aspect-square rounded-xl overflow-hidden group border-2 border-black/5">
                      <img src={photo} alt={`Upload ${idx + 1}`} className="w-full h-full object-cover" />
                      <button
                        onClick={() => removePhoto(idx)}
                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                      >
                        <X className="h-4 w-4" />
                      </button>
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                    </div>
                  ))}
                  
                  {photos.length < 5 && (
                    <label className="aspect-square border-2 border-dashed border-[#3B9EFF]/30 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-[#3B9EFF] hover:bg-[#3B9EFF]/5 transition-all group">
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handlePhotoUpload}
                        className="hidden"
                      />
                      <Upload className="h-8 w-8 text-[#3B9EFF]/50 group-hover:text-[#3B9EFF] mb-2 transition-colors" />
                      <span className="text-sm text-black/50 group-hover:text-[#3B9EFF] transition-colors" style={{ fontWeight: 600 }}>
                        {t('drop.addPhoto')}
                      </span>
                    </label>
                  )}
                </div>
              </Card>

              {/* Optional Description */}
              <Card className="p-8 border-2 border-black/5">
                <Label className="mb-2 block" style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                  {t('drop.itemDescription')}
                </Label>
                <p className="text-sm text-black/60 mb-4">
                  {t('drop.descriptionHelper')}
                </p>
                <Textarea
                  value={itemDescription}
                  onChange={(e) => setItemDescription(e.target.value)}
                  placeholder={t('drop.descriptionPlaceholder')}
                  className="min-h-[120px] border-2 border-black/10 focus:border-[#3B9EFF]"
                />
              </Card>

              <div className="flex justify-end pt-4">
                <Button
                  size="lg"
                  onClick={() => setStep(2)}
                  disabled={!canProceedStep1}
                  className="bg-[#3B9EFF] text-white hover:bg-[#3B9EFF]/90 px-8"
                >
                  {t('drop.continueToCategories')}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </motion.div>
          )}

          {/* Step 2: Categories */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <Card className="p-8 border-2 border-black/5">
                <div className="mb-6">
                  <Label className="mb-2 block" style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                    {t('drop.selectCategories')}
                  </Label>
                  <p className="text-black/60">
                    {t('drop.categoriesHelper')}
                  </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {categories.map((category) => {
                    const Icon = category.icon;
                    const isSelected = selectedCategories.includes(category.id);
                    
                    return (
                      <button
                        key={category.id}
                        onClick={() => toggleCategory(category.id)}
                        className={`p-6 rounded-2xl border-2 transition-all relative overflow-hidden group ${
                          isSelected
                            ? 'border-[#3B9EFF] bg-[#3B9EFF]/5 shadow-lg scale-105'
                            : 'border-black/10 hover:border-[#3B9EFF]/50 hover:bg-gray-50'
                        }`}
                      >
                        <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-5 transition-opacity`} />
                        
                        <div className="relative flex flex-col items-center gap-3">
                          <div className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all ${
                            isSelected
                              ? `bg-gradient-to-br ${category.color}`
                              : 'bg-black/5'
                          }`}>
                            <Icon className={`h-7 w-7 ${isSelected ? 'text-white' : 'text-black/40'}`} />
                          </div>
                          
                          <span className="text-center" style={{ fontWeight: isSelected ? 700 : 600, fontSize: '0.95rem' }}>
                            {getCategoryName(category.id, t)}
                          </span>
                          
                          {isSelected && (
                            <div className="absolute -top-2 -right-2 bg-[#3B9EFF] rounded-full p-1 shadow-lg">
                              <CheckCircle2 className="h-4 w-4 text-white" />
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {selectedCategories.length > 0 && (
                  <div className="mt-8 p-6 bg-gradient-to-br from-[#E6F4FF] to-[#BFFF00]/10 rounded-2xl border-2 border-[#3B9EFF]/20">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-black/70" style={{ fontWeight: 600 }}>
                        {t('drop.categoriesSelected')}
                      </p>
                      <Badge className="bg-[#3B9EFF] text-white">
                        {selectedCategories.length} {t('drop.categories')}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedCategories.map((catId) => {
                        const cat = categories.find(c => c.id === catId);
                        if (!cat) return null;
                        const Icon = cat.icon;
                        
                        return (
                          <div key={catId} className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-[#3B9EFF]/20">
                            <Icon className="h-4 w-4 text-[#3B9EFF]" />
                            <span style={{ fontWeight: 600 }} className="text-sm">{getCategoryName(catId, t)}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </Card>

              {/* Category Tips */}
              <Card className="p-6 bg-gradient-to-br from-amber-50 to-white border-2 border-amber-200/50">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Info className="h-6 w-6 text-amber-600" />
                  </div>
                  <div>
                    <p className="mb-2" style={{ fontWeight: 700 }}>{t('drop.categoryTipsTitle')}</p>
                    <p className="text-sm text-black/70 leading-relaxed">
                      {t('drop.categoryTips')}
                    </p>
                  </div>
                </div>
              </Card>

              <div className="flex justify-between pt-4">
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => setStep(1)}
                  className="border-2"
                >
                  <ArrowLeft className="mr-2 h-5 w-5" />
                  {t('button.back')}
                </Button>
                <Button
                  size="lg"
                  onClick={() => setStep(3)}
                  disabled={!canProceedStep2}
                  className="bg-[#3B9EFF] text-white hover:bg-[#3B9EFF]/90 px-8"
                >
                  {t('drop.selectDropMethod')}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Drop Method */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <Card className="p-8 border-2 border-black/5">
                <Label className="mb-6 block" style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                  {t('drop.chooseMethod')}
                </Label>

                <div className="space-y-4">
                  {dropMethods.map((method) => {
                    const Icon = method.icon;
                    const isSelected = selectedMethod === method.id;
                    
                    return (
                      <button
                        key={method.id}
                        onClick={() => setSelectedMethod(method.id)}
                        className={`w-full p-6 rounded-2xl border-2 transition-all text-left relative overflow-hidden group ${
                          isSelected
                            ? 'border-[#3B9EFF] bg-[#3B9EFF]/5 shadow-xl scale-[1.02]'
                            : 'border-black/10 hover:border-[#3B9EFF]/50 hover:shadow-lg'
                        }`}
                      >
                        {method.recommended && (
                          <div className="absolute top-4 right-4">
                            <Badge className="bg-[#BFFF00] text-black border-0">
                              <Sparkles className="h-3 w-3 mr-1" />
                              {t('drop.recommended')}
                            </Badge>
                          </div>
                        )}

                        <div className="flex items-start gap-6">
                          <div
                            className={`w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all ${
                              isSelected
                                ? 'bg-[#3B9EFF] shadow-lg'
                                : 'bg-black/5'
                            }`}
                          >
                            <Icon className={`h-8 w-8 ${isSelected ? 'text-white' : 'text-black/40'}`} />
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-4 mb-2">
                              <h3 style={{ fontWeight: 700, fontSize: '1.25rem' }}>
                                {method.name}
                              </h3>
                            </div>
                            
                            <p className="text-black/60 mb-4">{method.description}</p>
                            
                            <div className="grid md:grid-cols-3 gap-4">
                              <div className="flex items-start gap-2">
                                <MapPin className="h-4 w-4 text-[#3B9EFF] flex-shrink-0 mt-1" />
                                <div>
                                  <p className="text-xs text-black/50 mb-1">{t('drop.location')}</p>
                                  <p className="text-sm" style={{ fontWeight: 600 }}>{method.details}</p>
                                </div>
                              </div>
                              
                              <div className="flex items-start gap-2">
                                <Clock className="h-4 w-4 text-[#3B9EFF] flex-shrink-0 mt-1" />
                                <div>
                                  <p className="text-xs text-black/50 mb-1">{t('drop.verificationTime')}</p>
                                  <p className="text-sm" style={{ fontWeight: 600 }}>{method.estimatedTime}</p>
                                </div>
                              </div>
                              
                              <div className="flex items-start gap-2">
                                <Calendar className="h-4 w-4 text-[#3B9EFF] flex-shrink-0 mt-1" />
                                <div>
                                  <p className="text-xs text-black/50 mb-1">{t('drop.availability')}</p>
                                  <p className="text-sm" style={{ fontWeight: 600 }}>{method.availability}</p>
                                </div>
                              </div>
                            </div>
                            
                            <div className="mt-4 pt-4 border-t border-black/10">
                              <div className="flex items-center justify-between">
                                <span className="text-black/60 text-sm">{t('drop.serviceFee')}</span>
                                <Badge className={method.feeAmount === 0 ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}>
                                  {method.fee}
                                </Badge>
                              </div>
                            </div>
                          </div>
                          
                          {isSelected && (
                            <div className="flex-shrink-0">
                              <div className="w-8 h-8 bg-[#3B9EFF] rounded-full flex items-center justify-center shadow-lg">
                                <CheckCircle2 className="h-5 w-5 text-white" />
                              </div>
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </Card>

              {/* Pickup Details Form (if Home Pickup selected) */}
              {selectedMethod === 'pickup' && (
                <Card className="p-8 border-2 border-[#3B9EFF]/20 bg-gradient-to-br from-[#E6F4FF] to-white">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 bg-[#3B9EFF] rounded-xl flex items-center justify-center">
                      <Home className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="mb-2" style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                        {t('drop.pickup.title')}
                      </h3>
                      <p className="text-black/60">
                        {t('drop.pickup.subtitle')}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label className="mb-2 flex items-center gap-2">
                          <User className="h-4 w-4" />
                          Nama Lengkap *
                        </Label>
                        <Input
                          value={pickupName}
                          onChange={(e) => setPickupName(e.target.value)}
                          placeholder="Nama Anda"
                          className="border-2 border-black/10 focus:border-[#3B9EFF]"
                        />
                      </div>
                      
                      <div>
                        <Label className="mb-2 flex items-center gap-2">
                          <Phone className="h-4 w-4" />
                          Nomor WhatsApp *
                        </Label>
                        <Input
                          value={pickupPhone}
                          onChange={(e) => setPickupPhone(e.target.value)}
                          placeholder="+62 812 3456 7890"
                          className="border-2 border-black/10 focus:border-[#3B9EFF]"
                        />
                      </div>
                    </div>

                    <div>
                      <Label className="mb-2 flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        Alamat Lengkap *
                      </Label>
                      <Textarea
                        value={pickupAddress}
                        onChange={(e) => setPickupAddress(e.target.value)}
                        placeholder="Jalan, Nomor Rumah, RT/RW, Kelurahan, Kecamatan, Kota"
                        className="border-2 border-black/10 focus:border-[#3B9EFF] min-h-[100px]"
                      />
                    </div>

                    <div>
                      <Label className="mb-2 flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        Tanggal Pickup yang Diinginkan *
                      </Label>
                      <Input
                        type="date"
                        value={pickupDate}
                        onChange={(e) => setPickupDate(e.target.value)}
                        min={new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}
                        className="border-2 border-black/10 focus:border-[#3B9EFF]"
                      />
                      <p className="text-xs text-black/50 mt-2">
                        Minimum H+2 dari hari ini
                      </p>
                    </div>

                    <div>
                      <Label className="mb-2 flex items-center gap-2">
                        <MessageSquare className="h-4 w-4" />
                        Catatan untuk Kurir (Opsional)
                      </Label>
                      <Textarea
                        value={pickupNotes}
                        onChange={(e) => setPickupNotes(e.target.value)}
                        placeholder="Contoh: Patokan rumah cat hijau, dekat alfamart"
                        className="border-2 border-black/10 focus:border-[#3B9EFF]"
                      />
                    </div>
                  </div>
                </Card>
              )}

              {/* Summary */}
              <Card className="p-8 bg-gradient-to-br from-[#3B9EFF]/5 via-white to-[#BFFF00]/5 border-2 border-[#3B9EFF]/20">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-[#3B9EFF] rounded-xl flex items-center justify-center">
                    <CheckCircle2 className="h-6 w-6 text-white" />
                  </div>
                  <h3 style={{ fontWeight: 800, fontSize: '1.5rem' }}>Ringkasan Drop-Off</h3>
                </div>

                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div className="flex justify-between items-start">
                        <span className="text-black/60">Jumlah Barang:</span>
                        <span style={{ fontWeight: 700 }}>{itemCount} items</span>
                      </div>
                      
                      <div className="flex justify-between items-start">
                        <span className="text-black/60">Kategori:</span>
                        <div className="text-right max-w-[200px]">
                          <span style={{ fontWeight: 700 }}>
                            {selectedCategories.map(id => 
                              categories.find(c => c.id === id)?.name
                            ).join(', ')}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-start">
                        <span className="text-black/60">Foto:</span>
                        <span style={{ fontWeight: 700 }}>
                          {photos.length > 0 ? `${photos.length} foto` : 'Tidak ada'}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between items-start">
                        <span className="text-black/60">Metode Drop:</span>
                        <span style={{ fontWeight: 700 }}>
                          {selectedMethodData?.shortName || '-'}
                        </span>
                      </div>
                      
                      <div className="flex justify-between items-start">
                        <span className="text-black/60">Biaya Layanan:</span>
                        <Badge className={selectedMethodData?.feeAmount === 0 ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}>
                          {selectedMethodData?.fee || '-'}
                        </Badge>
                      </div>
                      
                      <div className="flex justify-between items-start">
                        <span className="text-black/60">Waktu Verifikasi:</span>
                        <span style={{ fontWeight: 600 }} className="text-sm text-right max-w-[200px]">
                          {selectedMethodData?.estimatedTime || '-'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t-2 border-[#3B9EFF]/20">
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center gap-2">
                        <Coins className="h-5 w-5 text-[#3B9EFF]" />
                        <span className="text-black/60">Estimasi Total Penghasilan:</span>
                      </div>
                    </div>
                    <div className="flex items-baseline gap-3 justify-end">
                      <span className="text-[#3B9EFF]" style={{ fontSize: '2.5rem', fontWeight: 900, lineHeight: 1 }}>
                        {estimatedCoins.min.toLocaleString()}
                      </span>
                      <span className="text-black/40">-</span>
                      <span className="text-[#3B9EFF]" style={{ fontSize: '2.5rem', fontWeight: 900, lineHeight: 1 }}>
                        {estimatedCoins.max.toLocaleString()}
                      </span>
                      <span className="text-black/50">Koin</span>
                    </div>
                    <p className="text-xs text-black/50 text-right mt-2">
                      Termasuk +{estimatedCoins.bonus} bonus instant
                    </p>
                  </div>
                </div>
              </Card>

              <div className="flex justify-between pt-4">
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => setStep(2)}
                  className="border-2"
                >
                  <ArrowLeft className="mr-2 h-5 w-5" />
                  Kembali
                </Button>
                <Button
                  size="lg"
                  onClick={handleSubmit}
                  disabled={!canSubmit}
                  className="bg-gradient-to-r from-[#3B9EFF] to-[#3B9EFF]/90 text-white hover:from-[#3B9EFF]/90 hover:to-[#3B9EFF]/80 shadow-xl px-8"
                >
                  <CheckCircle2 className="mr-2 h-5 w-5" />
                  Kirim Drop Request
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
