import { useState } from 'react';
import { useCart } from '../lib/cart-context';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Card } from './ui/card';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { 
  Truck, 
  CreditCard, 
  Wallet, 
  Building2, 
  Leaf, 
  MapPin, 
  Phone, 
  Mail,
  ChevronRight,
  CheckCircle2,
  Package,
  Sparkles,
  ArrowRight,
  Edit2,
  Check
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface CheckoutPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export function CheckoutPage({ onNavigate }: CheckoutPageProps) {
  const { items, totalPrice, totalEcoPoints, clearCart } = useCart();
  const [currentStep, setCurrentStep] = useState<'shipping' | 'delivery' | 'payment' | 'review'>('shipping');
  
  // Form states
  const [shippingInfo, setShippingInfo] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    province: '',
    postalCode: '',
    notes: ''
  });

  const [selectedDelivery, setSelectedDelivery] = useState('');
  const [selectedPayment, setSelectedPayment] = useState('');

  // Indonesian delivery options
  const deliveryOptions = [
    { 
      id: 'jne-reg', 
      courier: 'JNE', 
      service: 'REG (Regular)', 
      estimatedDays: '2-3 days', 
      price: 15000,
      icon: Package,
      badge: 'Popular'
    },
    { 
      id: 'jne-yes', 
      courier: 'JNE', 
      service: 'YES (One Day Service)', 
      estimatedDays: '1 day', 
      price: 25000,
      icon: Package,
      badge: 'Fastest'
    },
    { 
      id: 'jt-express', 
      courier: 'J&T Express', 
      service: 'Regular', 
      estimatedDays: '2-4 days', 
      price: 12000,
      icon: Truck,
      badge: 'Cheapest'
    },
    { 
      id: 'sicepat', 
      courier: 'SiCepat', 
      service: 'REG', 
      estimatedDays: '2-3 days', 
      price: 14000,
      icon: Truck 
    },
    { 
      id: 'anteraja', 
      courier: 'AnterAja', 
      service: 'Regular', 
      estimatedDays: '2-5 days', 
      price: 11000,
      icon: Truck 
    }
  ];

  // Indonesian payment options
  const paymentOptions = [
    { 
      id: 'bank-transfer', 
      name: 'Bank Transfer', 
      description: 'BCA, BNI, Mandiri, BRI',
      icon: Building2,
      fee: 0,
      badge: 'Popular'
    },
    { 
      id: 'gopay', 
      name: 'GoPay', 
      description: 'Pay with GoPay e-wallet',
      icon: Wallet,
      fee: 0
    },
    { 
      id: 'ovo', 
      name: 'OVO', 
      description: 'Pay with OVO e-wallet',
      icon: Wallet,
      fee: 0
    },
    { 
      id: 'dana', 
      name: 'DANA', 
      description: 'Pay with DANA e-wallet',
      icon: Wallet,
      fee: 0
    },
    { 
      id: 'qris', 
      name: 'QRIS', 
      description: 'Scan QR code to pay',
      icon: CreditCard,
      fee: 0
    },
    { 
      id: 'cod', 
      name: 'Cash on Delivery', 
      description: 'Pay when you receive',
      icon: CreditCard,
      fee: 5000
    }
  ];

  const selectedDeliveryOption = deliveryOptions.find(d => d.id === selectedDelivery);
  const selectedPaymentOption = paymentOptions.find(p => p.id === selectedPayment);
  const deliveryFee = selectedDeliveryOption?.price || 0;
  const paymentFee = selectedPaymentOption?.fee || 0;
  const finalTotal = totalPrice + deliveryFee + paymentFee;

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentStep('delivery');
  };

  const handleDeliverySubmit = () => {
    if (!selectedDelivery) {
      toast.error('Please select a delivery option');
      return;
    }
    setCurrentStep('payment');
  };

  const handlePaymentSubmit = () => {
    if (!selectedPayment) {
      toast.error('Please select a payment method');
      return;
    }
    setCurrentStep('review');
  };

  const handlePlaceOrder = () => {
    // Here you would normally process the order
    toast.success('Order placed successfully!', {
      description: `Order #UL${Date.now()} - You earned ${totalEcoPoints} eco points!`
    });
    clearCart();
    onNavigate('order-confirmation', { 
      orderNumber: `UL${Date.now()}`,
      ecoPoints: totalEcoPoints 
    });
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto text-center">
            <div className="w-24 h-24 bg-black/5 rounded-full flex items-center justify-center mx-auto mb-6">
              <Package className="h-12 w-12 text-black/20" />
            </div>
            <h2 className="mb-3" style={{ fontSize: '2rem', fontWeight: 900, letterSpacing: '-0.01em' }}>
              YOUR CART IS EMPTY
            </h2>
            <p className="text-black/60 mb-8 leading-relaxed" style={{ fontSize: '1rem', fontWeight: 500 }}>
              Add items to your cart to checkout
            </p>
            <Button 
              onClick={() => onNavigate('shop-women')}
              className="bg-[#3B9EFF] text-white hover:bg-[#3B9EFF]/90 h-12 px-8 rounded-xl shadow-lg"
              style={{ fontWeight: 800 }}
            >
              CONTINUE SHOPPING
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const steps = [
    { id: 'shipping', label: 'Shipping Info', icon: MapPin },
    { id: 'delivery', label: 'Delivery', icon: Truck },
    { id: 'payment', label: 'Payment', icon: CreditCard },
    { id: 'review', label: 'Review', icon: CheckCircle2 }
  ];

  const currentStepIndex = steps.findIndex(s => s.id === currentStep);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-6xl mx-auto mb-8">
          <h1 className="mb-2" style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 900, letterSpacing: '-0.02em' }}>
            CHECKOUT
          </h1>
          <p className="text-black/60" style={{ fontSize: '1rem', fontWeight: 600 }}>
            Complete your purchase in {4 - currentStepIndex} simple steps
          </p>
        </div>

        {/* Progress Steps - Enhanced */}
        <div className="max-w-6xl mx-auto mb-12">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const StepIcon = step.icon;
              const isActive = currentStepIndex >= index;
              const isCurrent = currentStep === step.id;
              const isCompleted = currentStepIndex > index;
              
              return (
                <div key={step.id} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div 
                      className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all shadow-lg mb-3 ${
                        isCompleted
                          ? 'bg-emerald-500 text-white'
                          : isActive 
                          ? 'bg-black text-white' 
                          : 'bg-white border-4 border-black/10 text-black/30'
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="h-8 w-8" />
                      ) : (
                        <StepIcon className="h-8 w-8" />
                      )}
                    </div>
                    <span 
                      className={`uppercase tracking-wide text-center ${
                        isCurrent ? 'text-black' : 'text-black/40'
                      }`}
                      style={{ fontSize: '0.8125rem', fontWeight: isCurrent ? 800 : 600 }}
                    >
                      {step.label}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div 
                      className={`h-1 flex-1 mx-3 mb-10 transition-all rounded-full ${
                        currentStepIndex > index ? 'bg-emerald-500' : 'bg-black/10'
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Shipping Information */}
            {currentStep === 'shipping' && (
              <Card className="p-8 border-2 border-black/10 shadow-lg rounded-2xl">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-14 h-14 bg-black rounded-xl flex items-center justify-center">
                    <MapPin className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h2 style={{ fontSize: '1.75rem', fontWeight: 900, letterSpacing: '-0.01em', lineHeight: 1 }}>
                      SHIPPING INFORMATION
                    </h2>
                    <p className="text-black/60 mt-1" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                      Where should we deliver your order?
                    </p>
                  </div>
                </div>

                <form onSubmit={handleShippingSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="fullName" className="mb-2 block" style={{ fontWeight: 800, fontSize: '0.9375rem' }}>
                        FULL NAME *
                      </Label>
                      <Input
                        id="fullName"
                        value={shippingInfo.fullName}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, fullName: e.target.value })}
                        required
                        className="border-2 border-black/20 focus:border-[#3B9EFF] h-12 rounded-xl"
                        placeholder="John Doe"
                        style={{ fontWeight: 600 }}
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone" className="mb-2 block" style={{ fontWeight: 800, fontSize: '0.9375rem' }}>
                        PHONE NUMBER *
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="08xx-xxxx-xxxx"
                        value={shippingInfo.phone}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, phone: e.target.value })}
                        required
                        className="border-2 border-black/20 focus:border-[#3B9EFF] h-12 rounded-xl"
                        style={{ fontWeight: 600 }}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email" className="mb-2 block" style={{ fontWeight: 800, fontSize: '0.9375rem' }}>
                      EMAIL ADDRESS *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={shippingInfo.email}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, email: e.target.value })}
                      required
                      className="border-2 border-black/20 focus:border-[#3B9EFF] h-12 rounded-xl"
                      placeholder="john.doe@example.com"
                      style={{ fontWeight: 600 }}
                    />
                  </div>

                  <div>
                    <Label htmlFor="address" className="mb-2 block" style={{ fontWeight: 800, fontSize: '0.9375rem' }}>
                      STREET ADDRESS *
                    </Label>
                    <Input
                      id="address"
                      value={shippingInfo.address}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                      required
                      className="border-2 border-black/20 focus:border-[#3B9EFF] h-12 rounded-xl"
                      placeholder="Jl. Sudirman No. 123"
                      style={{ fontWeight: 600 }}
                    />
                  </div>

                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <Label htmlFor="city" className="mb-2 block" style={{ fontWeight: 800, fontSize: '0.9375rem' }}>
                        CITY *
                      </Label>
                      <Input
                        id="city"
                        value={shippingInfo.city}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                        required
                        className="border-2 border-black/20 focus:border-[#3B9EFF] h-12 rounded-xl"
                        placeholder="Jakarta"
                        style={{ fontWeight: 600 }}
                      />
                    </div>
                    <div>
                      <Label htmlFor="province" className="mb-2 block" style={{ fontWeight: 800, fontSize: '0.9375rem' }}>
                        PROVINCE *
                      </Label>
                      <Input
                        id="province"
                        value={shippingInfo.province}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, province: e.target.value })}
                        required
                        className="border-2 border-black/20 focus:border-[#3B9EFF] h-12 rounded-xl"
                        placeholder="DKI Jakarta"
                        style={{ fontWeight: 600 }}
                      />
                    </div>
                    <div>
                      <Label htmlFor="postalCode" className="mb-2 block" style={{ fontWeight: 800, fontSize: '0.9375rem' }}>
                        POSTAL CODE *
                      </Label>
                      <Input
                        id="postalCode"
                        value={shippingInfo.postalCode}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, postalCode: e.target.value })}
                        required
                        className="border-2 border-black/20 focus:border-[#3B9EFF] h-12 rounded-xl"
                        placeholder="12190"
                        style={{ fontWeight: 600 }}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="notes" className="mb-2 block" style={{ fontWeight: 800, fontSize: '0.9375rem' }}>
                      DELIVERY NOTES (OPTIONAL)
                    </Label>
                    <Input
                      id="notes"
                      value={shippingInfo.notes}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, notes: e.target.value })}
                      className="border-2 border-black/20 focus:border-[#3B9EFF] h-12 rounded-xl"
                      placeholder="e.g., Leave at security desk"
                      style={{ fontWeight: 600 }}
                    />
                  </div>

                  <Button 
                    type="submit"
                    className="w-full bg-black text-white hover:bg-black/90 h-14 rounded-xl shadow-lg mt-8"
                    style={{ fontWeight: 900, fontSize: '1rem' }}
                  >
                    CONTINUE TO DELIVERY
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </form>
              </Card>
            )}

            {/* Delivery Selection */}
            {currentStep === 'delivery' && (
              <Card className="p-8 border-2 border-black/10 shadow-lg rounded-2xl">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 bg-black rounded-xl flex items-center justify-center">
                      <Truck className="h-7 w-7 text-white" />
                    </div>
                    <div>
                      <h2 style={{ fontSize: '1.75rem', fontWeight: 900, letterSpacing: '-0.01em', lineHeight: 1 }}>
                        SELECT DELIVERY
                      </h2>
                      <p className="text-black/60 mt-1" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                        Choose your preferred courier
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentStep('shipping')}
                    className="border-2 border-black/20 rounded-lg"
                    style={{ fontWeight: 700 }}
                  >
                    <Edit2 className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                </div>

                <RadioGroup value={selectedDelivery} onValueChange={setSelectedDelivery}>
                  <div className="space-y-4">
                    {deliveryOptions.map((option) => {
                      const Icon = option.icon;
                      const isSelected = selectedDelivery === option.id;
                      return (
                        <label
                          key={option.id}
                          className={`flex items-center gap-4 p-5 border-2 rounded-2xl cursor-pointer transition-all ${
                            isSelected
                              ? 'border-black bg-black/5 shadow-md'
                              : 'border-black/10 hover:border-black/30 hover:shadow-sm'
                          }`}
                        >
                          <RadioGroupItem value={option.id} id={option.id} className="w-5 h-5" />
                          <div className="w-12 h-12 bg-black/5 rounded-xl flex items-center justify-center flex-shrink-0">
                            <Icon className="h-6 w-6 text-black/70" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span style={{ fontWeight: 800, fontSize: '1.0625rem' }}>{option.courier}</span>
                              <span className="text-black/60" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                                {option.service}
                              </span>
                              {option.badge && (
                                <Badge className="bg-[#BFFF00] text-black border-0 rounded-md" style={{ fontSize: '0.6875rem', fontWeight: 800 }}>
                                  {option.badge}
                                </Badge>
                              )}
                            </div>
                            <p className="text-black/60" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                              {option.estimatedDays}
                            </p>
                          </div>
                          <span className="text-black" style={{ fontWeight: 800, fontSize: '1.125rem', letterSpacing: '-0.01em' }}>
                            Rp{option.price.toLocaleString()}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </RadioGroup>

                <div className="flex gap-4 mt-8">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentStep('shipping')}
                    className="flex-1 border-2 border-black/20 h-14 rounded-xl"
                    style={{ fontWeight: 800 }}
                  >
                    BACK
                  </Button>
                  <Button 
                    onClick={handleDeliverySubmit}
                    className="flex-1 bg-black text-white hover:bg-black/90 h-14 rounded-xl shadow-lg"
                    style={{ fontWeight: 900, fontSize: '1rem' }}
                  >
                    CONTINUE TO PAYMENT
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
              </Card>
            )}

            {/* Payment Selection */}
            {currentStep === 'payment' && (
              <Card className="p-8 border-2 border-black/10 shadow-lg rounded-2xl">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 bg-black rounded-xl flex items-center justify-center">
                      <CreditCard className="h-7 w-7 text-white" />
                    </div>
                    <div>
                      <h2 style={{ fontSize: '1.75rem', fontWeight: 900, letterSpacing: '-0.01em', lineHeight: 1 }}>
                        SELECT PAYMENT
                      </h2>
                      <p className="text-black/60 mt-1" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                        Choose how you want to pay
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentStep('delivery')}
                    className="border-2 border-black/20 rounded-lg"
                    style={{ fontWeight: 700 }}
                  >
                    <Edit2 className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                </div>

                <RadioGroup value={selectedPayment} onValueChange={setSelectedPayment}>
                  <div className="space-y-4">
                    {paymentOptions.map((option) => {
                      const Icon = option.icon;
                      const isSelected = selectedPayment === option.id;
                      return (
                        <label
                          key={option.id}
                          className={`flex items-center gap-4 p-5 border-2 rounded-2xl cursor-pointer transition-all ${
                            isSelected
                              ? 'border-black bg-black/5 shadow-md'
                              : 'border-black/10 hover:border-black/30 hover:shadow-sm'
                          }`}
                        >
                          <RadioGroupItem value={option.id} id={option.id} className="w-5 h-5" />
                          <div className="w-12 h-12 bg-black/5 rounded-xl flex items-center justify-center flex-shrink-0">
                            <Icon className="h-6 w-6 text-black/70" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span style={{ fontWeight: 800, fontSize: '1.0625rem' }}>{option.name}</span>
                              {option.fee > 0 && (
                                <Badge variant="outline" className="border-black/30 rounded-md" style={{ fontSize: '0.75rem', fontWeight: 700 }}>
                                  +Rp{option.fee.toLocaleString()}
                                </Badge>
                              )}
                              {option.badge && (
                                <Badge className="bg-[#BFFF00] text-black border-0 rounded-md" style={{ fontSize: '0.6875rem', fontWeight: 800 }}>
                                  {option.badge}
                                </Badge>
                              )}
                            </div>
                            <p className="text-black/60" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                              {option.description}
                            </p>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </RadioGroup>

                <div className="flex gap-4 mt-8">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentStep('delivery')}
                    className="flex-1 border-2 border-black/20 h-14 rounded-xl"
                    style={{ fontWeight: 800 }}
                  >
                    BACK
                  </Button>
                  <Button 
                    onClick={handlePaymentSubmit}
                    className="flex-1 bg-black text-white hover:bg-black/90 h-14 rounded-xl shadow-lg"
                    style={{ fontWeight: 900, fontSize: '1rem' }}
                  >
                    REVIEW ORDER
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
              </Card>
            )}

            {/* Order Review */}
            {currentStep === 'review' && (
              <Card className="p-8 border-2 border-black/10 shadow-lg rounded-2xl">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-14 h-14 bg-black rounded-xl flex items-center justify-center">
                    <CheckCircle2 className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h2 style={{ fontSize: '1.75rem', fontWeight: 900, letterSpacing: '-0.01em', lineHeight: 1 }}>
                      REVIEW YOUR ORDER
                    </h2>
                    <p className="text-black/60 mt-1" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                      Check everything before placing order
                    </p>
                  </div>
                </div>

                {/* Shipping Info Review */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="uppercase tracking-wide" style={{ fontWeight: 800, fontSize: '0.9375rem' }}>
                      SHIPPING INFORMATION
                    </h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setCurrentStep('shipping')}
                      className="hover:bg-black/5"
                      style={{ fontWeight: 700 }}
                    >
                      <Edit2 className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                  </div>
                  <div className="bg-gray-50 border-2 border-black/5 rounded-xl p-5 space-y-2">
                    <p style={{ fontWeight: 800, fontSize: '1.0625rem' }}>{shippingInfo.fullName}</p>
                    <p className="text-black/70" style={{ fontWeight: 600 }}>{shippingInfo.phone}</p>
                    <p className="text-black/70" style={{ fontWeight: 600 }}>{shippingInfo.email}</p>
                    <Separator className="my-3 bg-black/10" />
                    <p className="text-black/70" style={{ fontWeight: 600 }}>{shippingInfo.address}</p>
                    <p className="text-black/70" style={{ fontWeight: 600 }}>
                      {shippingInfo.city}, {shippingInfo.province} {shippingInfo.postalCode}
                    </p>
                    {shippingInfo.notes && (
                      <div className="bg-blue-50 border-2 border-[#3B9EFF]/20 rounded-lg p-3 mt-3">
                        <p className="text-[#3B9EFF]" style={{ fontSize: '0.8125rem', fontWeight: 700 }}>
                          Note: {shippingInfo.notes}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <Separator className="my-6 bg-black/10" />

                {/* Delivery Review */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="uppercase tracking-wide" style={{ fontWeight: 800, fontSize: '0.9375rem' }}>
                      DELIVERY METHOD
                    </h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setCurrentStep('delivery')}
                      className="hover:bg-black/5"
                      style={{ fontWeight: 700 }}
                    >
                      <Edit2 className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                  </div>
                  <div className="bg-gray-50 border-2 border-black/5 rounded-xl p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p style={{ fontWeight: 800, fontSize: '1.0625rem' }}>
                          {selectedDeliveryOption?.courier} - {selectedDeliveryOption?.service}
                        </p>
                        <p className="text-black/60 mt-1" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                          {selectedDeliveryOption?.estimatedDays}
                        </p>
                      </div>
                      <span className="text-black" style={{ fontWeight: 800, fontSize: '1.125rem' }}>
                        Rp{deliveryFee.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                <Separator className="my-6 bg-black/10" />

                {/* Payment Review */}
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="uppercase tracking-wide" style={{ fontWeight: 800, fontSize: '0.9375rem' }}>
                      PAYMENT METHOD
                    </h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setCurrentStep('payment')}
                      className="hover:bg-black/5"
                      style={{ fontWeight: 700 }}
                    >
                      <Edit2 className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                  </div>
                  <div className="bg-gray-50 border-2 border-black/5 rounded-xl p-5">
                    <div className="flex items-center justify-between">
                      <p style={{ fontWeight: 800, fontSize: '1.0625rem' }}>{selectedPaymentOption?.name}</p>
                      {paymentFee > 0 && (
                        <span className="text-black/60" style={{ fontSize: '0.875rem', fontWeight: 700 }}>
                          +Rp{paymentFee.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <Button 
                  onClick={handlePlaceOrder}
                  className="w-full bg-emerald-500 text-white hover:bg-emerald-600 h-16 rounded-xl shadow-lg hover:shadow-xl transition-all"
                  style={{ fontWeight: 900, fontSize: '1.125rem' }}
                >
                  PLACE ORDER · Rp{finalTotal.toLocaleString()}
                  <CheckCircle2 className="ml-2 h-6 w-6" />
                </Button>
              </Card>
            )}
          </div>

          {/* Order Summary Sidebar - Enhanced */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-4 border-2 border-black/10 shadow-lg rounded-2xl">
              <h3 className="mb-6 uppercase tracking-wide" style={{ fontSize: '1.125rem', fontWeight: 900 }}>
                ORDER SUMMARY
              </h3>

              {/* Cart Items */}
              <div className="space-y-4 mb-6 max-h-80 overflow-auto">
                {items.map((item) => (
                  <div key={`${item.id}-${item.selectedSize}`} className="flex gap-3 p-3 bg-gray-50 rounded-xl border-2 border-black/5">
                    <div className="w-16 h-20 bg-white rounded-lg overflow-hidden flex-shrink-0 border-2 border-black/5">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="line-clamp-2 mb-1" style={{ fontSize: '0.875rem', fontWeight: 700 }}>
                        {item.name}
                      </h4>
                      <p className="text-black/60" style={{ fontSize: '0.75rem', fontWeight: 600 }}>
                        {item.brand}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <Badge variant="outline" className="border-black/20 rounded-md" style={{ fontSize: '0.6875rem', fontWeight: 700 }}>
                          Size {item.selectedSize}
                        </Badge>
                        <span className="text-black" style={{ fontSize: '0.875rem', fontWeight: 800 }}>
                          ×{item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Separator className="my-6 bg-black/10" />

              {/* Eco Points Banner */}
              <div className="bg-gradient-to-br from-[#BFFF00] to-[#a3d600] rounded-2xl p-5 mb-6 shadow-md border-2 border-[#BFFF00]/50">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 bg-black/10 rounded-lg flex items-center justify-center">
                    <Sparkles className="h-4 w-4 text-black" />
                  </div>
                  <span className="text-black uppercase tracking-wide" style={{ fontSize: '0.75rem', fontWeight: 800 }}>
                    ECO POINTS EARNED
                  </span>
                </div>
                <p className="text-black" style={{ fontSize: '2rem', fontWeight: 900, lineHeight: 1, letterSpacing: '-0.02em' }}>
                  {totalEcoPoints} <span style={{ fontSize: '1rem' }}>PTS</span>
                </p>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 mb-4">
                <div className="flex justify-between items-center">
                  <span className="text-black/70" style={{ fontSize: '0.9375rem', fontWeight: 600 }}>
                    Subtotal
                  </span>
                  <span className="text-black" style={{ fontSize: '0.9375rem', fontWeight: 700 }}>
                    Rp{totalPrice.toLocaleString()}
                  </span>
                </div>
                {selectedDelivery && (
                  <div className="flex justify-between items-center">
                    <span className="text-black/70" style={{ fontSize: '0.9375rem', fontWeight: 600 }}>
                      Delivery
                    </span>
                    <span className="text-black" style={{ fontSize: '0.9375rem', fontWeight: 700 }}>
                      Rp{deliveryFee.toLocaleString()}
                    </span>
                  </div>
                )}
                {paymentFee > 0 && (
                  <div className="flex justify-between items-center">
                    <span className="text-black/70" style={{ fontSize: '0.9375rem', fontWeight: 600 }}>
                      Payment Fee
                    </span>
                    <span className="text-black" style={{ fontSize: '0.9375rem', fontWeight: 700 }}>
                      Rp{paymentFee.toLocaleString()}
                    </span>
                  </div>
                )}
              </div>

              <Separator className="my-4 bg-black/10" />

              <div className="flex justify-between items-center py-2">
                <span className="text-black uppercase tracking-wide" style={{ fontSize: '1rem', fontWeight: 800 }}>
                  TOTAL
                </span>
                <span className="text-black" style={{ fontSize: '1.75rem', fontWeight: 900, lineHeight: 1, letterSpacing: '-0.02em' }}>
                  Rp{finalTotal.toLocaleString()}
                </span>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
