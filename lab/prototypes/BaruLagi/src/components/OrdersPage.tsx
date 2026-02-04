import { useState } from 'react';
import { useUser } from '../lib/user-context';
import { useLanguage } from '../lib/language-context';
import { ReviewDialog } from './ReviewDialog';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import {
  Package,
  Truck,
  CheckCircle2,
  XCircle,
  MapPin,
  Calendar,
  CreditCard,
  Download,
  RotateCcw,
  ArrowLeft,
  Eye,
  Search,
  Filter,
  ChevronRight,
  MessageCircle,
  Star,
  Clock,
  Box,
  ShoppingBag,
  Mail,
  Phone,
  ExternalLink,
  Copy,
  Share2,
  MoreVertical,
  AlertCircle
} from 'lucide-react';
import { toast } from 'sonner';

interface OrdersPageProps {
  onNavigate: (page: string, params?: any) => void;
  orderId?: string;
}

export function OrdersPage({ onNavigate, orderId }: OrdersPageProps) {
  const { user, orders, cancelOrder, reorder, addReview, hasReviewedProduct } = useUser();
  const { t } = useLanguage();
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(orderId || null);
  const [sortBy, setSortBy] = useState<'date' | 'amount'>('date');
  const [reviewDialogOpen, setReviewDialogOpen] = useState(false);
  const [reviewingItem, setReviewingItem] = useState<{
    productId: string;
    productName: string;
    productImage: string;
    orderId: string;
    size?: string;
  } | null>(null);

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <Card className="max-w-md w-full p-8 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-[#3B9EFF]/20 to-[#BFFF00]/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package className="h-10 w-10 text-[#3B9EFF]" />
          </div>
          <h2 className="text-black mb-2" style={{ fontWeight: 800 }}>Please Log In</h2>
          <p className="text-black/60 mb-6">You need to be logged in to view your orders</p>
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

  const statusCounts = {
    all: orders.length,
    processing: orders.filter(o => o.status === 'processing').length,
    confirmed: orders.filter(o => o.status === 'confirmed').length,
    shipped: orders.filter(o => o.status === 'shipped').length,
    delivered: orders.filter(o => o.status === 'delivered').length,
    cancelled: orders.filter(o => o.status === 'cancelled').length,
  };

  const filteredOrders = orders.filter(order => {
    const matchesStatus = selectedStatus === 'all' || order.status === selectedStatus;
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.items.some(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesStatus && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'date') {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    }
    return b.total - a.total;
  });

  const selectedOrder = selectedOrderId ? orders.find(o => o.id === selectedOrderId) : null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'shipped':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'confirmed':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'processing':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'cancelled':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'returned':
        return 'bg-gray-100 text-gray-700 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered':
        return CheckCircle2;
      case 'shipped':
        return Truck;
      case 'processing':
      case 'confirmed':
        return Package;
      case 'cancelled':
        return XCircle;
      default:
        return Package;
    }
  };

  const getProgressPercentage = (status: string) => {
    switch (status) {
      case 'processing':
        return 25;
      case 'confirmed':
        return 40;
      case 'shipped':
        return 70;
      case 'delivered':
        return 100;
      case 'cancelled':
        return 0;
      default:
        return 0;
    }
  };

  const handleCancelOrder = (id: string) => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      cancelOrder(id);
      toast.success('Order cancelled successfully');
    }
  };

  const handleReorder = (id: string) => {
    reorder(id);
    toast.success('Items added to cart!');
  };

  const handleCopyOrderNumber = (orderNumber: string) => {
    navigator.clipboard.writeText(orderNumber);
    toast.success('Order number copied to clipboard');
  };

  const handleShareOrder = (orderNumber: string) => {
    navigator.clipboard.writeText(`My order: ${orderNumber}`);
    toast.success('Order details copied to share');
  };

  const handleOpenReviewDialog = (item: any, orderId: string) => {
    setReviewingItem({
      productId: item.id,
      productName: item.name,
      productImage: item.image,
      orderId: orderId,
      size: item.size
    });
    setReviewDialogOpen(true);
  };

  const handleSubmitReview = (reviewData: any) => {
    addReview(reviewData);
    setReviewDialogOpen(false);
    setReviewingItem(null);
  };

  // Order Detail View
  if (selectedOrder) {
    const StatusIcon = getStatusIcon(selectedOrder.status);
    const progress = getProgressPercentage(selectedOrder.status);

    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setSelectedOrderId(null)}
                className="flex items-center gap-2 text-black/60 hover:text-black transition-colors"
                style={{ fontWeight: 600 }}
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Orders
              </button>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleShareOrder(selectedOrder.orderNumber)}
                >
                  <Share2 className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => toast.info('Download invoice feature coming soon!')}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Invoice
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <div className="bg-gradient-to-br from-[#3B9EFF] to-[#2563eb] text-white py-8">
          <div className="container mx-auto px-6">
            <div className="flex items-start justify-between mb-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h1 style={{ fontSize: '1.875rem', fontWeight: 900 }}>
                    {selectedOrder.orderNumber}
                  </h1>
                  <button
                    onClick={() => handleCopyOrderNumber(selectedOrder.orderNumber)}
                    className="p-1.5 hover:bg-white/20 rounded-lg transition-colors"
                  >
                    <Copy className="h-4 w-4" />
                  </button>
                </div>
                <p className="text-white/80">
                  Placed on {new Date(selectedOrder.date).toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
              <div className="text-right">
                <p className="text-white/80 text-sm mb-1">Total Amount</p>
                <p style={{ fontSize: '2rem', fontWeight: 900 }}>
                  Rp{selectedOrder.total.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Status Progress */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-xl bg-white/20`}>
                    <StatusIcon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white/80 text-sm">Order Status</p>
                    <p style={{ fontWeight: 800, fontSize: '1.25rem' }}>
                      {selectedOrder.status.charAt(0).toUpperCase() + selectedOrder.status.slice(1)}
                    </p>
                  </div>
                </div>
                {selectedOrder.trackingNumber && (
                  <Button
                    className="bg-[#BFFF00] text-black hover:bg-[#BFFF00]/90"
                    onClick={() => onNavigate('tracking', { trackingNumber: selectedOrder.trackingNumber })}
                  >
                    <Truck className="h-4 w-4 mr-2" />
                    Track Package
                  </Button>
                )}
              </div>
              {selectedOrder.status !== 'cancelled' && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-white/80">
                    <span>Order Progress</span>
                    <span>{progress}%</span>
                  </div>
                  <Progress value={progress} className="bg-white/20" />
                </div>
              )}
              {selectedOrder.status === 'shipped' && selectedOrder.estimatedDelivery && (
                <div className="mt-4 flex items-center gap-2 text-white/90">
                  <Clock className="h-4 w-4" />
                  <span className="text-sm">
                    Estimated delivery: {new Date(selectedOrder.estimatedDelivery).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric' 
                    })}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-6 py-8">
          <div className="grid grid-cols-12 gap-6">
            {/* Main Content */}
            <div className="col-span-8 space-y-6">
              {/* Order Timeline */}
              <Card className="p-6">
                <h3 className="text-black mb-6 flex items-center gap-2" style={{ fontWeight: 800 }}>
                  <Clock className="h-5 w-5 text-[#3B9EFF]" />
                  Order Timeline
                </h3>
                
                <div className="space-y-6">
                  {/* Processing */}
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        ['processing', 'confirmed', 'shipped', 'delivered'].includes(selectedOrder.status)
                          ? 'bg-[#BFFF00]'
                          : 'bg-gray-200'
                      }`}>
                        <CheckCircle2 className={`h-6 w-6 ${
                          ['processing', 'confirmed', 'shipped', 'delivered'].includes(selectedOrder.status)
                            ? 'text-black'
                            : 'text-gray-400'
                        }`} />
                      </div>
                      {selectedOrder.status !== 'cancelled' && (
                        <div className="w-0.5 h-16 bg-gray-200 mt-2"></div>
                      )}
                    </div>
                    <div className="flex-1 pb-4">
                      <p style={{ fontWeight: 700 }} className="mb-1">Order Placed</p>
                      <p className="text-sm text-black/60 mb-2">
                        {new Date(selectedOrder.date).toLocaleString()}
                      </p>
                      <p className="text-sm text-black/50">
                        Your order has been successfully placed and is being processed.
                      </p>
                    </div>
                  </div>

                  {/* Confirmed */}
                  {selectedOrder.status !== 'cancelled' && (
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          ['confirmed', 'shipped', 'delivered'].includes(selectedOrder.status)
                            ? 'bg-[#BFFF00]'
                            : 'bg-gray-200'
                        }`}>
                          <Package className={`h-6 w-6 ${
                            ['confirmed', 'shipped', 'delivered'].includes(selectedOrder.status)
                              ? 'text-black'
                              : 'text-gray-400'
                          }`} />
                        </div>
                        <div className="w-0.5 h-16 bg-gray-200 mt-2"></div>
                      </div>
                      <div className="flex-1 pb-4">
                        <p style={{ fontWeight: 700 }} className="mb-1">Order Confirmed</p>
                        <p className="text-sm text-black/60 mb-2">
                          {['confirmed', 'shipped', 'delivered'].includes(selectedOrder.status)
                            ? 'Confirmed'
                            : 'Pending confirmation'}
                        </p>
                        <p className="text-sm text-black/50">
                          Payment verified and order confirmed by seller.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Shipped */}
                  {selectedOrder.status !== 'cancelled' && (
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          ['shipped', 'delivered'].includes(selectedOrder.status)
                            ? 'bg-[#BFFF00]'
                            : 'bg-gray-200'
                        }`}>
                          <Truck className={`h-6 w-6 ${
                            ['shipped', 'delivered'].includes(selectedOrder.status)
                              ? 'text-black'
                              : 'text-gray-400'
                          }`} />
                        </div>
                        <div className="w-0.5 h-16 bg-gray-200 mt-2"></div>
                      </div>
                      <div className="flex-1 pb-4">
                        <p style={{ fontWeight: 700 }} className="mb-1">Package Shipped</p>
                        <p className="text-sm text-black/60 mb-2">
                          {selectedOrder.trackingNumber && ['shipped', 'delivered'].includes(selectedOrder.status)
                            ? `Tracking: ${selectedOrder.trackingNumber}`
                            : 'Awaiting shipment'}
                        </p>
                        <p className="text-sm text-black/50">
                          Your order is on its way to the delivery address.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Delivered */}
                  {selectedOrder.status !== 'cancelled' && (
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          selectedOrder.status === 'delivered'
                            ? 'bg-[#BFFF00]'
                            : 'bg-gray-200'
                        }`}>
                          <CheckCircle2 className={`h-6 w-6 ${
                            selectedOrder.status === 'delivered'
                              ? 'text-black'
                              : 'text-gray-400'
                          }`} />
                        </div>
                      </div>
                      <div className="flex-1">
                        <p style={{ fontWeight: 700 }} className="mb-1">Delivered</p>
                        <p className="text-sm text-black/60 mb-2">
                          {selectedOrder.status === 'delivered' 
                            ? 'Successfully delivered' 
                            : 'Pending delivery'}
                        </p>
                        <p className="text-sm text-black/50">
                          Package has been delivered to your address.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Cancelled */}
                  {selectedOrder.status === 'cancelled' && (
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-12 h-12 rounded-full flex items-center justify-center bg-red-100">
                          <XCircle className="h-6 w-6 text-red-600" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <p style={{ fontWeight: 700 }} className="mb-1 text-red-600">Order Cancelled</p>
                        <p className="text-sm text-black/60">
                          This order has been cancelled.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </Card>

              {/* Order Items */}
              <Card className="p-6">
                <h3 className="text-black mb-4 flex items-center gap-2" style={{ fontWeight: 800 }}>
                  <ShoppingBag className="h-5 w-5 text-[#3B9EFF]" />
                  Order Items ({selectedOrder.items.length})
                </h3>
                <div className="space-y-4">
                  {selectedOrder.items.map((item) => (
                    <div key={item.id} className="flex gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                      <div className="w-24 h-24 rounded-lg overflow-hidden bg-white flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p style={{ fontWeight: 700 }} className="mb-1 truncate">{item.name}</p>
                        <div className="flex items-center gap-4 text-sm text-black/60 mb-2">
                          <span>Size: {item.size}</span>
                          <span>•</span>
                          <span>Qty: {item.quantity}</span>
                        </div>
                        {selectedOrder.status === 'delivered' && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleOpenReviewDialog(item, selectedOrder.id)}
                            className="mt-2"
                            disabled={item.reviewed || hasReviewedProduct(item.id, selectedOrder.id)}
                          >
                            <Star className="h-3 w-3 mr-1" />
                            {item.reviewed || hasReviewedProduct(item.id, selectedOrder.id) ? 'Reviewed' : 'Write a Review'}
                          </Button>
                        )}
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p style={{ fontWeight: 700 }}>Rp{item.price.toLocaleString()}</p>
                        {item.quantity > 1 && (
                          <p className="text-xs text-black/50 mt-1">
                            Rp{(item.price / item.quantity).toLocaleString()} each
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <Separator className="my-6" />

                <div className="space-y-3">
                  <div className="flex justify-between text-black/60">
                    <span>Subtotal ({selectedOrder.items.length} items)</span>
                    <span>Rp{selectedOrder.subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-black/60">
                    <span>Shipping Fee</span>
                    <span className={selectedOrder.shipping === 0 ? 'text-green-600' : ''}>
                      {selectedOrder.shipping === 0 ? 'FREE' : `Rp${selectedOrder.shipping.toLocaleString()}`}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex justify-between items-center" style={{ fontWeight: 800, fontSize: '1.25rem' }}>
                    <span>Total</span>
                    <span className="text-[#3B9EFF]">Rp{selectedOrder.total.toLocaleString()}</span>
                  </div>
                </div>
              </Card>

              {/* Quick Actions */}
              <Card className="p-6">
                <h3 className="text-black mb-4" style={{ fontWeight: 800 }}>Need Help?</h3>
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant="outline"
                    className="justify-start"
                    onClick={() => toast.info('Contact support feature coming soon!')}
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Contact Seller
                  </Button>
                  <Button
                    variant="outline"
                    className="justify-start"
                    onClick={() => onNavigate('contact')}
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    Customer Service
                  </Button>
                  {selectedOrder.status === 'delivered' && (
                    <>
                      <Button
                        variant="outline"
                        className="justify-start"
                        onClick={() => toast.info('Return feature coming soon!')}
                      >
                        <RotateCcw className="h-4 w-4 mr-2" />
                        Request Return
                      </Button>
                      <Button
                        variant="outline"
                        className="justify-start"
                        onClick={() => {
                          // Open review for the first item as an example
                          if (selectedOrder.items.length > 0) {
                            handleOpenReviewDialog(selectedOrder.items[0], selectedOrder.id);
                          }
                        }}
                      >
                        <Star className="h-4 w-4 mr-2" />
                        Rate Order
                      </Button>
                    </>
                  )}
                </div>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="col-span-4 space-y-6">
              {/* Shipping Address */}
              <Card className="p-6">
                <h3 className="text-black mb-4 flex items-center gap-2" style={{ fontWeight: 800 }}>
                  <MapPin className="h-5 w-5 text-[#3B9EFF]" />
                  Delivery Address
                </h3>
                <div className="space-y-2 text-sm">
                  <p style={{ fontWeight: 700 }}>{selectedOrder.shippingAddress.fullName}</p>
                  <p className="text-black/60">{selectedOrder.shippingAddress.phone}</p>
                  <Separator className="my-3" />
                  <p className="text-black/60">{selectedOrder.shippingAddress.address}</p>
                  <p className="text-black/60">
                    {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.province}
                  </p>
                  <p className="text-black/60">{selectedOrder.shippingAddress.postalCode}</p>
                </div>
              </Card>

              {/* Payment Info */}
              <Card className="p-6">
                <h3 className="text-black mb-4 flex items-center gap-2" style={{ fontWeight: 800 }}>
                  <CreditCard className="h-5 w-5 text-[#3B9EFF]" />
                  Payment Method
                </h3>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                    <CreditCard className="h-5 w-5 text-black/60" />
                  </div>
                  <div>
                    <p style={{ fontWeight: 600 }}>{selectedOrder.paymentMethod}</p>
                    <p className="text-xs text-black/50">Payment completed</p>
                  </div>
                </div>
              </Card>

              {/* Actions */}
              <Card className="p-6">
                <h3 className="text-black mb-4" style={{ fontWeight: 800 }}>Quick Actions</h3>
                <div className="space-y-2">
                  <Button
                    className="w-full bg-[#3B9EFF] hover:bg-[#3B9EFF]/90 text-white"
                    onClick={() => handleReorder(selectedOrder.id)}
                  >
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Reorder Items
                  </Button>
                  {['processing', 'confirmed'].includes(selectedOrder.status) && (
                    <Button
                      variant="outline"
                      className="w-full border-red-200 text-red-600 hover:bg-red-50"
                      onClick={() => handleCancelOrder(selectedOrder.id)}
                    >
                      <XCircle className="h-4 w-4 mr-2" />
                      Cancel Order
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => onNavigate('contact')}
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Get Help
                  </Button>
                </div>
              </Card>

              {/* Order Info */}
              <Card className="p-6 bg-gradient-to-br from-[#E6F4FF] to-white border-[#3B9EFF]/20">
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-black/60">Order ID</span>
                    <span style={{ fontWeight: 600 }}>{selectedOrder.orderNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-black/60">Order Date</span>
                    <span style={{ fontWeight: 600 }}>
                      {new Date(selectedOrder.date).toLocaleDateString()}
                    </span>
                  </div>
                  {selectedOrder.trackingNumber && (
                    <div className="flex justify-between">
                      <span className="text-black/60">Tracking Number</span>
                      <button
                        onClick={() => handleCopyOrderNumber(selectedOrder.trackingNumber!)}
                        className="flex items-center gap-1 hover:text-[#3B9EFF] transition-colors"
                        style={{ fontWeight: 600 }}
                      >
                        {selectedOrder.trackingNumber}
                        <Copy className="h-3 w-3" />
                      </button>
                    </div>
                  )}
                </div>
              </Card>
            </div>
          </div>
        </div>

        {/* Review Dialog */}
        {reviewingItem && (
          <ReviewDialog
            isOpen={reviewDialogOpen}
            onClose={() => {
              setReviewDialogOpen(false);
              setReviewingItem(null);
            }}
            productId={reviewingItem.productId}
            productName={reviewingItem.productName}
            productImage={reviewingItem.productImage}
            orderId={reviewingItem.orderId}
            size={reviewingItem.size}
            onSubmit={handleSubmitReview}
          />
        )}
      </div>
    );
  }

  // Orders List View
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-black mb-2" style={{ fontSize: '2rem', fontWeight: 900 }}>
                My Orders
              </h1>
              <p className="text-black/60">Track and manage all your orders</p>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => onNavigate('profile')}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Profile
              </Button>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'date' | 'amount')}
                className="px-4 py-2 border border-gray-200 rounded-lg text-sm"
                style={{ fontWeight: 600 }}
              >
                <option value="date">Sort by Date</option>
                <option value="amount">Sort by Amount</option>
              </select>
            </div>
          </div>

          {/* Status Tabs */}
          <Tabs value={selectedStatus} onValueChange={setSelectedStatus} className="w-full">
            <TabsList className="bg-gray-100 p-1 w-full justify-start">
              <TabsTrigger value="all" className="flex-1 data-[state=active]:bg-white">
                All Orders
                {statusCounts.all > 0 && (
                  <Badge className="ml-2 bg-black/10 text-black border-0">
                    {statusCounts.all}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="processing" className="flex-1 data-[state=active]:bg-white">
                Processing
                {statusCounts.processing > 0 && (
                  <Badge className="ml-2 bg-yellow-100 text-yellow-700 border-0">
                    {statusCounts.processing}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="shipped" className="flex-1 data-[state=active]:bg-white">
                Shipped
                {statusCounts.shipped > 0 && (
                  <Badge className="ml-2 bg-blue-100 text-blue-700 border-0">
                    {statusCounts.shipped}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="delivered" className="flex-1 data-[state=active]:bg-white">
                Delivered
                {statusCounts.delivered > 0 && (
                  <Badge className="ml-2 bg-green-100 text-green-700 border-0">
                    {statusCounts.delivered}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="cancelled" className="flex-1 data-[state=active]:bg-white">
                Cancelled
                {statusCounts.cancelled > 0 && (
                  <Badge className="ml-2 bg-red-100 text-red-700 border-0">
                    {statusCounts.cancelled}
                  </Badge>
                )}
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Orders List */}
      <div className="container mx-auto px-6 py-8">
        {/* Search */}
        <div className="mb-6">
          <div className="relative max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-black/40" />
            <input
              type="text"
              placeholder="Search by order number or product name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#3B9EFF] focus:ring-2 focus:ring-[#3B9EFF]/20"
              style={{ fontWeight: 500 }}
            />
          </div>
        </div>

        {/* Results Count */}
        {searchQuery && (
          <div className="mb-4 flex items-center gap-2 text-sm text-black/60">
            <Filter className="h-4 w-4" />
            <span>
              Found {filteredOrders.length} order{filteredOrders.length !== 1 ? 's' : ''}
            </span>
          </div>
        )}

        {filteredOrders.length === 0 ? (
          <Card className="p-16 text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-[#3B9EFF]/20 to-[#BFFF00]/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Package className="h-12 w-12 text-[#3B9EFF]" />
            </div>
            <h3 className="text-black mb-2" style={{ fontWeight: 800 }}>
              {searchQuery ? 'No orders found' : 'No orders yet'}
            </h3>
            <p className="text-black/60 mb-8 max-w-md mx-auto">
              {searchQuery 
                ? 'Try adjusting your search or filters' 
                : 'Start shopping to see your orders here'}
            </p>
            <div className="flex gap-3 justify-center">
              {searchQuery && (
                <Button
                  variant="outline"
                  onClick={() => setSearchQuery('')}
                >
                  Clear Search
                </Button>
              )}
              <Button
                className="bg-[#3B9EFF] hover:bg-[#3B9EFF]/90 text-white"
                onClick={() => onNavigate('shop')}
              >
                <ShoppingBag className="h-4 w-4 mr-2" />
                Start Shopping
              </Button>
            </div>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => {
              const StatusIconComponent = getStatusIcon(order.status);
              const progress = getProgressPercentage(order.status);
              
              return (
                <Card
                  key={order.id}
                  className="overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group"
                  onClick={() => setSelectedOrderId(order.id)}
                >
                  <div className="p-6">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <p style={{ fontWeight: 800 }} className="text-lg">{order.orderNumber}</p>
                          <Badge className={`${getStatusColor(order.status)} border flex items-center gap-1`}>
                            <StatusIconComponent className="h-3 w-3" />
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-black/60">
                          <span className="flex items-center gap-1.5">
                            <Calendar className="h-4 w-4" />
                            {new Date(order.date).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1.5">
                            <Box className="h-4 w-4" />
                            {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-black/60 mb-1">Total Amount</p>
                        <p style={{ fontWeight: 800, fontSize: '1.25rem' }} className="text-[#3B9EFF]">
                          Rp{order.total.toLocaleString()}
                        </p>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    {order.status !== 'cancelled' && (
                      <div className="mb-4">
                        <Progress value={progress} className="h-2" />
                      </div>
                    )}

                    {/* Items Preview */}
                    <div className="flex gap-3 mb-4">
                      {order.items.slice(0, 5).map((item) => (
                        <div 
                          key={item.id} 
                          className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0 border-2 border-white shadow-sm"
                        >
                          <img 
                            src={item.image} 
                            alt={item.name} 
                            className="w-full h-full object-cover" 
                          />
                        </div>
                      ))}
                      {order.items.length > 5 && (
                        <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center flex-shrink-0 border-2 border-white shadow-sm">
                          <p style={{ fontWeight: 700 }} className="text-black/60">
                            +{order.items.length - 5}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Alert Messages */}
                    {order.status === 'shipped' && order.estimatedDelivery && (
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                        <div className="flex items-center gap-2 text-sm text-blue-900">
                          <Truck className="h-4 w-4" />
                          <span style={{ fontWeight: 600 }}>
                            Arriving {new Date(order.estimatedDelivery).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric'
                            })}
                          </span>
                        </div>
                      </div>
                    )}

                    {order.status === 'delivered' && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
                        <div className="flex items-center gap-2 text-sm text-green-900">
                          <CheckCircle2 className="h-4 w-4" />
                          <span style={{ fontWeight: 600 }}>
                            Delivered successfully
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex gap-2">
                        {order.trackingNumber && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              onNavigate('tracking', { trackingNumber: order.trackingNumber });
                            }}
                          >
                            <Truck className="h-4 w-4 mr-1.5" />
                            Track
                          </Button>
                        )}
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleReorder(order.id);
                          }}
                        >
                          <RotateCcw className="h-4 w-4 mr-1.5" />
                          Reorder
                        </Button>
                        {['processing', 'confirmed'].includes(order.status) && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCancelOrder(order.id);
                            }}
                            className="border-red-200 text-red-600 hover:bg-red-50"
                          >
                            <XCircle className="h-4 w-4 mr-1.5" />
                            Cancel
                          </Button>
                        )}
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="group-hover:bg-[#3B9EFF]/10 group-hover:text-[#3B9EFF]"
                      >
                        View Details
                        <ChevronRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      {/* Review Dialog */}
      {reviewingItem && (
        <ReviewDialog
          isOpen={reviewDialogOpen}
          onClose={() => {
            setReviewDialogOpen(false);
            setReviewingItem(null);
          }}
          productId={reviewingItem.productId}
          productName={reviewingItem.productName}
          productImage={reviewingItem.productImage}
          orderId={reviewingItem.orderId}
          size={reviewingItem.size}
          onSubmit={handleSubmitReview}
        />
      )}
    </div>
  );
}
