import { Button } from './ui/button';
import { Card } from './ui/card';
import { CheckCircle2, Package, Leaf, ArrowRight, Download, Mail } from 'lucide-react';

interface OrderConfirmationPageProps {
  orderNumber: string;
  ecoPoints: number;
  onNavigate: (page: string) => void;
}

export function OrderConfirmationPage({ orderNumber, ecoPoints, onNavigate }: OrderConfirmationPageProps) {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          {/* Success Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
              <CheckCircle2 className="h-8 w-8 text-green-600" />
            </div>
            <h1 className="mb-2" style={{ fontSize: '2rem', fontWeight: 700 }}>
              Order Confirmed! 🎉
            </h1>
            <p className="text-black/70 text-lg">
              Thank you for choosing sustainable fashion
            </p>
          </div>

          {/* Order Details Card */}
          <Card className="p-6 mb-6">
            <div className="text-center pb-6 border-b border-black/10">
              <p className="text-sm text-black/60 mb-2">Order Number</p>
              <p className="text-2xl text-black mb-4" style={{ fontWeight: 700 }}>
                {orderNumber}
              </p>
              <p className="text-sm text-black/70">
                A confirmation email has been sent to your email address
              </p>
            </div>

            {/* Eco Points Earned */}
            <div className="py-6 border-b border-black/10">
              <div className="bg-[#BFFF00] rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center">
                      <Leaf className="h-6 w-6 text-[#BFFF00]" />
                    </div>
                    <div>
                      <p className="text-sm text-black/80">Eco Points Earned</p>
                      <p className="text-xl text-black" style={{ fontWeight: 700 }}>
                        {ecoPoints} points
                      </p>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-black/70 mt-3">
                  Use these points for discounts on your next purchase!
                </p>
              </div>
            </div>

            {/* Next Steps */}
            <div className="pt-6">
              <h3 className="mb-4" style={{ fontWeight: 600 }}>
                What's Next?
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center flex-shrink-0 text-xs" style={{ fontWeight: 600 }}>
                    1
                  </div>
                  <div className="flex-1">
                    <p className="text-sm" style={{ fontWeight: 500 }}>
                      Order Processing
                    </p>
                    <p className="text-xs text-black/60">
                      We're preparing your items for shipment
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center flex-shrink-0 text-xs" style={{ fontWeight: 600 }}>
                    2
                  </div>
                  <div className="flex-1">
                    <p className="text-sm" style={{ fontWeight: 500 }}>
                      Quality Check
                    </p>
                    <p className="text-xs text-black/60">
                      All items are verified for quality and authenticity
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center flex-shrink-0 text-xs" style={{ fontWeight: 600 }}>
                    3
                  </div>
                  <div className="flex-1">
                    <p className="text-sm" style={{ fontWeight: 500 }}>
                      Shipped to You
                    </p>
                    <p className="text-xs text-black/60">
                      You'll receive tracking information via email
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button
              onClick={() => onNavigate('shop-women')}
              className="w-full bg-black text-white hover:bg-black/90"
              size="lg"
            >
              Continue Shopping
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                className="border-black/20"
              >
                <Download className="mr-2 h-4 w-4" />
                Download Invoice
              </Button>
              <Button
                variant="outline"
                className="border-black/20"
              >
                <Mail className="mr-2 h-4 w-4" />
                Email Receipt
              </Button>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-8 text-center">
            <p className="text-sm text-black/60 mb-2">
              Questions about your order?
            </p>
            <Button
              variant="link"
              className="text-black"
            >
              Contact Support
            </Button>
          </div>

          {/* Impact Message */}
          <Card className="p-6 mt-6 bg-gradient-to-br from-[#BFFF00]/20 to-white border-[#BFFF00]/30">
            <div className="text-center">
              <Package className="h-8 w-8 text-black mx-auto mb-3" />
              <h3 className="mb-2" style={{ fontWeight: 700 }}>
                Thank You for Choosing Circular Fashion
              </h3>
              <p className="text-sm text-black/70">
                Your purchase supports sustainable practices and helps reduce fashion waste in Indonesia. 
                Together, we're building a more circular future! 🌍
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
