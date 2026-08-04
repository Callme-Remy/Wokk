export interface MenuItem {
  id: string;
  name: string;
  category: 'popular' | 'sizzlers' | 'chicken' | 'beef_lamb' | 'seafood' | 'rice_noodles' | 'vegetarian' | 'soups_starters' | 'drinks';
  price: number; // in Ksh
  description: string;
  spiciness?: 'none' | 'mild' | 'medium' | 'spicy';
  isPopular?: boolean;
  isHalal: boolean;
  image: string;
  tags?: string[];
  portionSize?: string;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  spicinessChoice: 'mild' | 'medium' | 'hot' | 'extra_hot';
  specialInstructions?: string;
  selectedOptionPrice?: number;
}

export type OrderType = 'delivery' | 'pickup' | 'dine_in';

export interface CustomerDetails {
  name: string;
  phone: string;
  email: string;
  deliveryAddress?: string;
  neighborhood?: string;
  specialNotes?: string;
  paymentMethod: 'mpesa' | 'card' | 'cash';
  mpesaNumber?: string;
}

export interface ReservationDetails {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  seatingPreference: 'outdoor_garden' | 'family_bouncing_castle' | 'indoor_dining' | 'sizzler_vip';
  specialOccasion?: string;
  specialRequests?: string;
}

export interface Review {
  id: string;
  authorName: string;
  authorSubtitle: string;
  rating: number;
  timeAgo: string;
  content: string;
  photos?: string[];
  likesCount: number;
  tags?: string[];
  ownerResponse?: {
    timeAgo: string;
    content: string;
  };
}

export interface OperatingHours {
  day: string;
  open: string;
  close: string;
  isToday?: boolean;
}
