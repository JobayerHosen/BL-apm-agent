import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { 
  Clock, 
  Truck, 
  Building, 
  Package, 
  CheckCircle2,
  ArrowLeft,
  Sparkles
} from 'lucide-react';
import { useDropRequests } from '../lib/drop-context';

interface TrackingPageProps {
  onNavigate: (page: string) => void;
}

const statusConfig = {
  waiting: {
    icon: Clock,
    color: 'text-gray-600',
    bgColor: 'bg-gray-100',
    borderColor: 'border-gray-300',
    label: 'Waiting for Drop',
    description: 'Please drop off your items at the selected location'
  },
  'in-transit': {
    icon: Truck,
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
    borderColor: 'border-blue-300',
    label: 'In Transit',
    description: 'Your items are being transported to our sorting center'
  },
  received: {
    icon: Building,
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
    borderColor: 'border-purple-300',
    label: 'Received',
    description: 'Items arrived at BaruLagi sorting center'
  },
  sorting: {
    icon: Package,
    color: 'text-amber-600',
    bgColor: 'bg-amber-100',
    borderColor: 'border-amber-300',
    label: 'Sorting in Progress',
    description: 'Our team is evaluating and categorizing your items'
  },
  completed: {
    icon: CheckCircle2,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-100',
    borderColor: 'border-emerald-300',
    label: 'Completed',
    description: 'Processing complete! Coins have been added to your account'
  }
};

export function TrackingPage({ onNavigate }: TrackingPageProps) {
  const { dropRequests } = useDropRequests();

  const getStatusProgress = (status: string) => {
    const order = ['waiting', 'in-transit', 'received', 'sorting', 'completed'];
    return order.indexOf(status) + 1;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-gray-100 py-8">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 text-black/60 hover:text-black mb-4 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>
          <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 border border-black/5">
            <h1 className="mb-2" style={{ fontSize: '2.5rem', fontWeight: 800 }}>Track Your Drops</h1>
            <p className="text-black/70 text-lg">Monitor the journey of your submitted items</p>
          </div>
        </div>

        {/* Drop Requests List */}
        {dropRequests.length === 0 ? (
          <Card className="p-12 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Package className="h-10 w-10 text-gray-400" />
            </div>
            <h2 className="mb-3" style={{ fontSize: '1.5rem', fontWeight: 700 }}>No Drop Requests Yet</h2>
            <p className="text-black/60 mb-6 max-w-md mx-auto">
              Start your circular fashion journey by submitting items you no longer need
            </p>
            <Button
              size="lg"
              className="bg-emerald-500 text-white hover:bg-emerald-600"
              onClick={() => onNavigate('drop-submission')}
            >
              <Sparkles className="mr-2 h-5 w-5" />
              Submit Your First Drop
            </Button>
          </Card>
        ) : (
          <div className="space-y-6">
            {dropRequests.map((request, idx) => {
              const config = statusConfig[request.status];
              const Icon = config.icon;
              const progress = getStatusProgress(request.status);

              return (
                <Card
                  key={request.id}
                  className="overflow-hidden border-2 hover:shadow-xl transition-all duration-300"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  {/* Header */}
                  <div className={`${config.bgColor} p-6 border-b-2 ${config.borderColor}`}>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-14 h-14 ${config.bgColor} rounded-2xl flex items-center justify-center border-2 ${config.borderColor}`}>
                          <Icon className={`h-7 w-7 ${config.color}`} />
                        </div>
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <h3 style={{ fontWeight: 800, fontSize: '1.25rem' }}>{request.id}</h3>
                            <Badge className={`${config.bgColor} ${config.color} border-0`}>
                              {config.label}
                            </Badge>
                          </div>
                          <p className={`text-sm ${config.color}`}>{config.description}</p>
                        </div>
                      </div>
                      
                      {request.status === 'completed' && request.finalCoins && (
                        <div className="text-right">
                          <p className="text-sm text-black/60 mb-1">Coins Earned</p>
                          <div className="text-emerald-600" style={{ fontSize: '2rem', fontWeight: 900 }}>
                            +{request.finalCoins.toLocaleString()}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 bg-white">
                    {/* Progress Timeline */}
                    <div className="mb-6">
                      <div className="flex items-center justify-between mb-4">
                        {Object.entries(statusConfig).map(([key, value], index) => {
                          const StepIcon = value.icon;
                          const isActive = progress > index;
                          const isCurrent = progress === index + 1;

                          return (
                            <div key={key} className="flex items-center flex-1">
                              <div className="flex flex-col items-center">
                                <div
                                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                                    isActive
                                      ? `${value.bgColor} ${value.color}`
                                      : isCurrent
                                      ? `${value.bgColor} ${value.color} ring-4 ring-offset-2 ${value.borderColor.replace('border', 'ring')}`
                                      : 'bg-gray-100 text-gray-400'
                                  }`}
                                >
                                  <StepIcon className="h-5 w-5" />
                                </div>
                                <span className="text-[10px] mt-1 text-center text-black/60 max-w-[60px]">
                                  {value.label.split(' ')[0]}
                                </span>
                              </div>
                              {index < 4 && (
                                <div
                                  className={`h-1 flex-1 mx-1 transition-all ${
                                    progress > index + 1 ? value.bgColor : 'bg-gray-200'
                                  }`}
                                />
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Details Grid */}
                    <div className="grid md:grid-cols-3 gap-6">
                      <div>
                        <p className="text-xs text-black/50 mb-1 uppercase tracking-wide">Items</p>
                        <p style={{ fontWeight: 700, fontSize: '1.125rem' }}>{request.itemCount} items</p>
                      </div>
                      <div>
                        <p className="text-xs text-black/50 mb-1 uppercase tracking-wide">Drop Method</p>
                        <p style={{ fontWeight: 700, fontSize: '1.125rem' }}>{request.dropMethod}</p>
                      </div>
                      <div>
                        <p className="text-xs text-black/50 mb-1 uppercase tracking-wide">Submitted</p>
                        <p style={{ fontWeight: 700, fontSize: '1.125rem' }}>
                          {new Date(request.createdAt).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </p>
                      </div>
                    </div>

                    {/* Categories */}
                    <div className="mt-4">
                      <p className="text-xs text-black/50 mb-2 uppercase tracking-wide">Categories</p>
                      <div className="flex flex-wrap gap-2">
                        {request.categories.map((cat) => (
                          <Badge key={cat} variant="outline" className="border-[#3B9EFF] text-[#3B9EFF]">
                            {cat}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Estimated Coins */}
                    {request.status !== 'completed' && (
                      <div className="mt-4 p-4 bg-gradient-to-r from-[#E6F4FF] to-[#BFFF00]/20 rounded-xl">
                        <p className="text-sm text-black/70 mb-1">Estimated Earnings</p>
                        <div className="flex items-baseline gap-2">
                          <span className="text-[#3B9EFF]" style={{ fontSize: '1.5rem', fontWeight: 800 }}>
                            {request.estimatedCoins.min.toLocaleString()}
                          </span>
                          <span className="text-black/60">-</span>
                          <span className="text-[#3B9EFF]" style={{ fontSize: '1.5rem', fontWeight: 800 }}>
                            {request.estimatedCoins.max.toLocaleString()}
                          </span>
                          <span className="text-black/60">Coins</span>
                        </div>
                      </div>
                    )}

                    {/* Photos */}
                    {request.photos.length > 0 && (
                      <div className="mt-4">
                        <p className="text-xs text-black/50 mb-2 uppercase tracking-wide">Photos</p>
                        <div className="flex gap-2">
                          {request.photos.slice(0, 4).map((photo, idx) => (
                            <div key={idx} className="w-16 h-16 rounded-lg overflow-hidden border border-black/10">
                              <img src={photo} alt={`Item ${idx + 1}`} className="w-full h-full object-cover" />
                            </div>
                          ))}
                          {request.photos.length > 4 && (
                            <div className="w-16 h-16 rounded-lg bg-gray-100 flex items-center justify-center text-sm text-black/60">
                              +{request.photos.length - 4}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        )}

        {/* CTA */}
        {dropRequests.length > 0 && (
          <div className="mt-8 text-center">
            <Button
              size="lg"
              variant="outline"
              onClick={() => onNavigate('drop-submission')}
              className="border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-50"
            >
              <Sparkles className="mr-2 h-5 w-5" />
              Submit Another Drop
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
