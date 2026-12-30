export type CategoryId =
  | 'shirts'
  | 'polo-shirts'
  | 'tracksuits'
  | 't-shirts'
  | 'jackets'
  | 'jeans'
  | 'trousers'
  | 'caps';

export type NavTab = 'home' | 'shop' | 'categories' | 'about' | 'offers' | 'contact';

export type GarmentKind =
  | 'shirt'
  | 'polo'
  | 'tracksuit'
  | 'tshirt'
  | 'jacket'
  | 'jeans'
  | 'trouser'
  | 'cap';

export interface Category {
  id: CategoryId;
  name: string;
  garment: GarmentKind;
  color: string;
  image: string;
  imageObjectPosition?: string;
  description: string;
}

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  price: number;
  originalPrice: number;
  discountPercent: number;
  image?: string;
  garment?: GarmentKind;
  garmentColor?: string;
  featured: boolean;
  offerTag?: string;
  fabric: string;
  fit: string;
  description: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
  colorTags?: string[];
  inStock: boolean;
}

export interface CartItem {
  productId: string;
  size: string;
  color: string;
  quantity: number;
  unitPrice?: number;
}

export interface Order {
  id: string;
  date: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  items: {
    name: string;
    size: string;
    color: string;
    quantity: number;
    price: number;
  }[];
  total: number;
  status: string;
}

export interface HeroSlide {
  id: string;
  image: string;
  objectPosition: string;
  scriptTop: string;
  headline: string;
  subheadline: string;
  tagline: string;
  ctaLabel: string;
  ctaAction: 'shop' | 'offers' | CategoryId;
  showRightScript: boolean;
}

export type InfoModalType =
  | 'about'
  | 'contact'
  | 'account'
  | 'privacy'
  | 'terms'
  | null;

export interface UserAccount {
  name: string;
  email: string;
  phone: string;
  city: string;
  address: string;
  marketingOptIn: boolean;
  signedInAt: string;
}

