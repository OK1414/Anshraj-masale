export interface PackSizeOption {
  size: string; // e.g. "50g", "100g", "250g", "500g", "1kg"
  price: number; // in INR
  originalPrice?: number;
  inStock: boolean;
}

export interface ReviewItem {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  comment: string;
  verifiedPurchase: boolean;
}

export interface Product {
  id: string;
  name: string;
  marathiName?: string;
  tagline: string;
  category: string;
  categorySlug: string;
  description: string;
  longDescription: string;
  image: string;
  galleryImages: string[];
  spiceLevel: 'Mild' | 'Medium' | 'Spicy' | 'Fiery' | 'Aromatic';
  origin: string;
  packSizes: PackSizeOption[];
  rating: number;
  reviewCount: number;
  isBestseller?: boolean;
  isFeatured?: boolean;
  ingredients: string[];
  allergenInfo?: string;
  storageInstructions: string;
  fssaiNumber: string;
  bestUsedFor: string[];
  shelfLife: string;
}

export interface CategoryInfo {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  itemCount: number;
}

export interface CartItem {
  productId: string;
  productName: string;
  image: string;
  selectedSize: string;
  price: number;
  quantity: number;
  maxStock?: number;
}

export interface CouponCode {
  code: string;
  discountType: 'percentage' | 'flat' | 'free_shipping';
  discountValue: number;
  minOrderValue: number;
  description: string;
}

export interface OrderDetails {
  orderId: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  couponCode?: string;
  shippingAddress: {
    fullName: string;
    phone: string;
    email: string;
    addressLine: string;
    city: string;
    state: string;
    pincode: string;
  };
  paymentMethod: 'UPI' | 'Card' | 'COD' | 'NetBanking';
  paymentStatus: 'Paid' | 'Pending COD';
  trackingStep: number; // 1: Confirmed, 2: Packed, 3: Shipped, 4: Out for Delivery, 5: Delivered
  estimatedDelivery: string;
}

export interface Recipe {
  id: string;
  title: string;
  marathiTitle?: string;
  excerpt: string;
  image: string;
  prepTime: string;
  cookTime: string;
  servings: string;
  difficulty: 'Easy' | 'Medium' | 'Advanced';
  featuredProductIds: string[];
  ingredients: string[];
  instructions: string[];
  chefTip: string;
}
