import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import { Star, Upload, X, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

interface ReviewDialogProps {
  isOpen: boolean;
  onClose: () => void;
  productId: string;
  productName: string;
  productImage: string;
  orderId: string;
  size?: string;
  onSubmit: (reviewData: {
    productId: string;
    orderId: string;
    rating: number;
    title: string;
    comment: string;
    images?: string[];
    size?: string;
  }) => void;
}

export function ReviewDialog({
  isOpen,
  onClose,
  productId,
  productName,
  productImage,
  orderId,
  size,
  onSubmit
}: ReviewDialogProps) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (rating === 0) {
      toast.error('Please select a rating');
      return;
    }

    if (!title.trim()) {
      toast.error('Please enter a review title');
      return;
    }

    if (!comment.trim()) {
      toast.error('Please write your review');
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    onSubmit({
      productId,
      orderId,
      rating,
      title: title.trim(),
      comment: comment.trim(),
      images: images.length > 0 ? images : undefined,
      size
    });

    setIsSubmitting(false);
    toast.success('Review submitted successfully!');
    handleClose();
  };

  const handleClose = () => {
    setRating(0);
    setHoverRating(0);
    setTitle('');
    setComment('');
    setImages([]);
    setIsSubmitting(false);
    onClose();
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      // In a real app, you would upload these files to a server
      // For demo, we'll use placeholder images
      const newImages = Array.from(files).slice(0, 3 - images.length).map((_, index) => 
        `https://images.unsplash.com/photo-${1600000000000 + index}?w=400&h=400&fit=crop`
      );
      setImages([...images, ...newImages]);
    }
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const getRatingText = (rating: number) => {
    switch (rating) {
      case 1: return 'Poor';
      case 2: return 'Fair';
      case 3: return 'Good';
      case 4: return 'Very Good';
      case 5: return 'Excellent';
      default: return 'Select Rating';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle style={{ fontWeight: 800, fontSize: '1.5rem' }}>
            Write a Review
          </DialogTitle>
          <DialogDescription>
            Share your experience with this product
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Product Info */}
          <div className="flex gap-4 p-4 bg-gray-50 rounded-xl">
            <div className="w-20 h-20 rounded-lg overflow-hidden bg-white flex-shrink-0">
              <img src={productImage} alt={productName} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <p style={{ fontWeight: 700 }} className="truncate mb-1">{productName}</p>
              {size && (
                <p className="text-sm text-black/60">Size: {size}</p>
              )}
              <p className="text-xs text-black/50">Order: {orderId}</p>
            </div>
          </div>

          {/* Rating */}
          <div>
            <Label className="mb-3 block" style={{ fontWeight: 700 }}>
              Rating *
            </Label>
            <div className="flex flex-col items-center gap-3 p-6 bg-gradient-to-br from-[#E6F4FF] to-white rounded-xl border border-[#3B9EFF]/20">
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="transition-transform hover:scale-110 focus:outline-none"
                  >
                    <Star
                      className={`h-10 w-10 transition-colors ${
                        star <= (hoverRating || rating)
                          ? 'fill-[#BFFF00] text-[#BFFF00]'
                          : 'text-gray-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <p style={{ fontWeight: 700 }} className="text-lg">
                {getRatingText(hoverRating || rating)}
              </p>
            </div>
          </div>

          {/* Title */}
          <div>
            <Label htmlFor="title" className="mb-2 block" style={{ fontWeight: 700 }}>
              Review Title *
            </Label>
            <Input
              id="title"
              placeholder="Sum up your experience in one line"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={100}
              className="border-gray-300 focus:border-[#3B9EFF]"
            />
            <p className="text-xs text-black/50 mt-1">{title.length}/100 characters</p>
          </div>

          {/* Comment */}
          <div>
            <Label htmlFor="comment" className="mb-2 block" style={{ fontWeight: 700 }}>
              Your Review *
            </Label>
            <Textarea
              id="comment"
              placeholder="Tell us what you liked or didn't like about this product..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={6}
              maxLength={1000}
              className="border-gray-300 focus:border-[#3B9EFF] resize-none"
            />
            <p className="text-xs text-black/50 mt-1">{comment.length}/1000 characters</p>
          </div>

          {/* Image Upload */}
          <div>
            <Label className="mb-2 block" style={{ fontWeight: 700 }}>
              Add Photos (Optional)
            </Label>
            <p className="text-sm text-black/60 mb-3">
              Help other shoppers by showing how the product looks
            </p>
            
            <div className="grid grid-cols-4 gap-3">
              {images.map((image, index) => (
                <div key={index} className="relative aspect-square rounded-lg overflow-hidden bg-gray-100">
                  <img src={image} alt={`Review ${index + 1}`} className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
              
              {images.length < 3 && (
                <label className="aspect-square border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-[#3B9EFF] hover:bg-[#E6F4FF] transition-colors">
                  <Upload className="h-6 w-6 text-black/40 mb-1" />
                  <span className="text-xs text-black/60">Add Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              )}
            </div>
            <p className="text-xs text-black/50 mt-2">
              You can upload up to 3 photos
            </p>
          </div>

          {/* Guidelines */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex gap-2">
              <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="space-y-1 text-sm text-blue-900">
                <p style={{ fontWeight: 600 }}>Review Guidelines:</p>
                <ul className="list-disc list-inside space-y-1 text-xs">
                  <li>Be honest and specific about your experience</li>
                  <li>Focus on the product quality and features</li>
                  <li>Avoid inappropriate language or personal information</li>
                  <li>Only review products you've actually purchased</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-4 border-t border-gray-200">
          <Button
            variant="outline"
            onClick={handleClose}
            disabled={isSubmitting}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={isSubmitting || rating === 0 || !title.trim() || !comment.trim()}
            className="flex-1 bg-[#3B9EFF] hover:bg-[#3B9EFF]/90 text-white"
          >
            {isSubmitting ? (
              <>
                <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                Submitting...
              </>
            ) : (
              <>
                <Star className="h-4 w-4 mr-2" />
                Submit Review
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
