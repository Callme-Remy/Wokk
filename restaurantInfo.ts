import { OperatingHours, Review } from '../types';

export const RESTAURANT_INFO = {
  name: 'Mister Wok Parklands',
  subtitle: 'Mister Wok Since 2004',
  tagline: 'Halal-Assured Wok Cuisine - 22 years of authentic, wok-fired Chinese cuisine in Nairobi.',
  establishedYear: 2004,
  yearsInBusiness: 22,
  halalCertified: true,
  rating: 4.3,
  reviewCount: 1217,
  priceRange: 'Ksh 1,000–3,500',
  cuisineType: 'Chinese & Wok Cuisine',
  
  // Contact & Location
  phone: '0724 100100',
  formattedPhone: '+254 724 100 100',
  whatsappNumber: '254724100100',
  email: 'info@misterwok.net',
  website: 'misterwok.net',
  
  address: 'Kolobot Road, KenGen RBS Apartments',
  locatedIn: 'KenGen RBS Gardens - Furnished & Serviced Apartments, Parklands, Nairobi',
  plusCode: 'PRH8+WG Nairobi',
  neighborhood: 'Parklands',
  city: 'Nairobi',
  country: 'Kenya',

  // Operating Hours
  openingTime: '11:00 AM',
  closingTime: '10:30 PM',
  statusText: 'Open · Closes 10:30 PM',

  // Delivery & Service Options
  services: [
    { title: 'Dine-In', desc: 'Spacious outdoor garden dining & indoor cozy seating', icon: 'Utensils' },
    { title: 'Kerbside Pickup', desc: 'Drive in & pick up hot wok meals effortlessly', icon: 'Car' },
    { title: 'No-Contact Delivery', desc: 'Fast delivery across Parklands, Westlands, Kilimani & CBD', icon: 'Truck' },
    { title: 'Kids Bouncing Castle', desc: 'Fun outdoor bouncy castle area for family visits', icon: 'Smile' },
  ],

  // Popular Times Data for Tuesday/Daily
  popularTimes: [
    { time: '11 AM', busyLevel: 20 },
    { time: '12 PM', busyLevel: 55 },
    { time: '1 PM', busyLevel: 80, isPeak: true },
    { time: '2 PM', busyLevel: 65 },
    { time: '3 PM', busyLevel: 30 },
    { time: '4 PM', busyLevel: 25 },
    { time: '5 PM', busyLevel: 45 },
    { time: '6 PM', busyLevel: 75 },
    { time: '7 PM', busyLevel: 95, isPeak: true },
    { time: '8 PM', busyLevel: 88, isPeak: true },
    { time: '9 PM', busyLevel: 60 },
    { time: '10 PM', busyLevel: 30 },
  ],

  // FAQ
  faqs: [
    {
      q: 'Is Mister Wok 100% Halal Assured?',
      a: 'Yes, Mister Wok Parklands strictly adheres to 100% Halal sourcing and preparation standards. All poultry, beef, and lamb ingredients are Halal-certified with zero pork or alcohol used in our kitchen sauces.'
    },
    {
      q: 'Where are you located in Parklands?',
      a: 'We are situated along Kolobot Road inside KenGen RBS Gardens (Furnished & Serviced Apartments), Parklands, Nairobi. Plus Code: PRH8+WG Nairobi.'
    },
    {
      q: 'Do you have facilities for kids and families?',
      a: 'Absolutely! We feature a spacious, tranquil outdoor garden seating area equipped with a popular Bouncing Castle for children to play safely while parents enjoy fresh wok meals.'
    },
    {
      q: 'How fast is the meal preparation?',
      a: 'Every single meal is cooked fresh to order over high-temperature wok flames. Our specialized wok technique allows us to serve hot, fragrant dishes with minimal waiting time.'
    },
    {
      q: 'What are your delivery areas and charges?',
      a: 'We deliver across Parklands, Westlands, Highridge, Gigiri, Muthaiga, Lavington, Kilimani, Upper Hill, and Nairobi CBD. Delivery fees start from Ksh 150 - 300 depending on distance.'
    }
  ]
};

export const OPERATING_HOURS: OperatingHours[] = [
  { day: 'Monday', open: '11:00 AM', close: '10:30 PM' },
  { day: 'Tuesday', open: '11:00 AM', close: '10:30 PM', isToday: true },
  { day: 'Wednesday', open: '11:00 AM', close: '10:30 PM' },
  { day: 'Thursday', open: '11:00 AM', close: '10:30 PM' },
  { day: 'Friday', open: '11:00 AM', close: '10:30 PM' },
  { day: 'Saturday', open: '11:00 AM', close: '10:30 PM' },
  { day: 'Sunday', open: '11:00 AM', close: '10:30 PM' },
];

export const REVIEW_TAGS = [
  { name: 'portions', count: 22 },
  { name: 'chicken wings', count: 7 },
  { name: 'outdoor seating', count: 4 },
  { name: 'chicken lollipops', count: 2 },
  { name: 'tree tomato juice', count: 5 },
  { name: 'family friendly', count: 9 },
  { name: 'sizzlers', count: 12 },
  { name: 'fast service', count: 8 },
];

export const REVIEWS_LIST: Review[] = [
  {
    id: 'rev-1',
    authorName: 'Gillian Muiruri',
    authorSubtitle: 'Local Guide · 36 reviews · 156 photos',
    rating: 5,
    timeAgo: '3 months ago',
    content: 'Good Thailand and Chinese food with big portions. The staff are responsive. Nice place to have a quiet dinner.',
    photos: [
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=600&q=80'
    ],
    likesCount: 9,
    tags: ['portions', 'outdoor seating', 'sizzlers', 'tree tomato juice'],
    ownerResponse: {
      timeAgo: '2 months ago',
      content: 'Thank you Gillian for the five star and detailed review. Thank you for highlighting images of the various outdoor seating especially at night. We note from your images you had a Sizzler and the tree tomato juice with rice and noodles. Thank you for your support and favourable rating in the food service and atmosphere!'
    }
  },
  {
    id: 'rev-2',
    authorName: 'Emmah Ndiritu',
    authorSubtitle: 'Local Guide · 54 reviews · 31 photos',
    rating: 5,
    timeAgo: '3 months ago',
    content: 'We enjoyed ourselves. The food portions were large enough for a whole family and even takeaways. The service was efficient with meals taking a short time to come to table. It was also good to have the bouncing castle for the kids. We were happy clients!',
    likesCount: 14,
    tags: ['portions', 'family friendly', 'fast service'],
    ownerResponse: {
      timeAgo: 'a month ago',
      content: 'Dear Emmah, we are so happy to hear that it was a treat for the family! Indeed even though every meal is cooked fresh to order, our technique allows for fast service. We look forward to welcoming you back soon!'
    }
  },
  {
    id: 'rev-3',
    authorName: 'rimea gok3',
    authorSubtitle: '1 review · 4 photos',
    rating: 5,
    timeAgo: 'a year ago',
    content: 'The Experience was just the Best and I would really recommend it to anyone visiting on a budget and wants the best tasty food in Nairobi. Their portions are big.',
    likesCount: 6,
    tags: ['portions', 'budget friendly'],
    ownerResponse: {
      timeAgo: 'a year ago',
      content: 'Thank you so much rimea gok3 for your wonderful feedback and recommendation! Providing authentic wok-fired flavor and generous value is our top commitment.'
    }
  },
  {
    id: 'rev-4',
    authorName: 'David K. Maina',
    authorSubtitle: 'Local Guide · 112 reviews',
    rating: 5,
    timeAgo: '1 month ago',
    content: 'Mister Wok Parklands never disappoints! The Sizzling Black Pepper Beef paired with Vegetable Fried Rice and fresh tree tomato juice is a combination made in heaven. Fast service and clean Halal environment.',
    likesCount: 4,
    tags: ['sizzlers', 'tree tomato juice', 'portions']
  }
];
