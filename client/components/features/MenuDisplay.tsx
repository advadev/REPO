'use client';

import { useState } from 'react';
import { useLocale } from 'next-intl';
import { VenueCard } from './VenueCard';
import { Grid3x3, Coffee, UtensilsCrossed, Pizza, Sandwich, Cookie, Sparkles } from 'lucide-react';
import { Venue, MenuItem } from '@/types';
import { motion } from 'framer-motion';
import { VenueCardSkeleton } from '@/components/ui/skeletons';
import { useVenues } from '@/hooks';

// Mock venues data for development
const mockVenues: Venue[] = [
  {
    _id: '1',
    slug: 'heritage-restaurant',
    type: 'restaurant',
    name: { en: 'Heritage Restaurant', ar: 'مطعم التراث' },
    description: {
      en: 'Fine dining experience with authentic Syrian and international cuisine in an elegant atmosphere',
      ar: 'تجربة طعام فاخرة مع مأكولات سورية وعالمية أصيلة في أجواء أنيقة'
    },
    image: '/images/image-1.webp',
    cuisine: { en: 'Syrian & International', ar: 'سوري وعالمي' },
    operatingHours: {},
    isActive: true,
    order: 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '2',
    slug: 'members-lounge',
    type: 'cafe',
    name: { en: 'Members Lounge & Café', ar: 'صالة الأعضاء والمقهى' },
    description: {
      en: 'Premium coffee, fresh pastries, and light refreshments in a relaxing environment',
      ar: 'قهوة فاخرة، معجنات طازجة، ومرطبات خفيفة في بيئة مريحة'
    },
    image: '/images/image-2.webp',
    cuisine: { en: 'Coffee & Pastries', ar: 'قهوة ومعجنات' },
    operatingHours: {},
    isActive: true,
    order: 2,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '3',
    slug: 'afc-pizzeria',
    type: 'pizza',
    name: { en: 'AFC Pizzeria', ar: 'بيتزا أي إف سي' },
    description: {
      en: 'Authentic Italian wood-fired pizza with premium ingredients and traditional recipes',
      ar: 'بيتزا إيطالية أصيلة مخبوزة بالفرن الحجري مع مكونات فاخرة ووصفات تقليدية'
    },
    image: '/images/image-3.webp',
    cuisine: { en: 'Italian Pizza', ar: 'بيتزا إيطالية' },
    operatingHours: {},
    isActive: true,
    order: 3,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '4',
    slug: 'club-burger-house',
    type: 'burger',
    name: { en: 'The Club Burger House', ar: 'بيت برجر النادي' },
    description: {
      en: 'Gourmet burgers made with premium beef and fresh ingredients, served with signature sides',
      ar: 'برجر فاخر مصنوع من لحم بقري ممتاز ومكونات طازجة، يقدم مع مرافقات مميزة'
    },
    image: '/images/image-4.webp',
    cuisine: { en: 'American Burgers', ar: 'برجر أمريكي' },
    operatingHours: {},
    isActive: true,
    order: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '5',
    slug: 'morning-bakery',
    type: 'bakery',
    name: { en: 'Morning Bakery', ar: 'مخبز الصباح' },
    description: {
      en: 'Freshly baked bread, pastries, and desserts made daily with traditional methods',
      ar: 'خبز طازج، معجنات، وحلويات مخبوزة يومياً بطرق تقليدية'
    },
    image: '/images/image-1.webp',
    cuisine: { en: 'Bakery & Sweets', ar: 'مخبوزات وحلويات' },
    operatingHours: {},
    isActive: true,
    order: 5,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '6',
    slug: 'fresh-juice-bar',
    type: 'juice-bar',
    name: { en: 'Fresh Juice Bar', ar: 'بار العصائر الطازجة' },
    description: {
      en: 'Fresh fruit juices, smoothies, and healthy beverages made to order',
      ar: 'عصائر فواكه طازجة، سموذي، ومشروبات صحية محضرة حسب الطلب'
    },
    image: '/images/image-2.webp',
    cuisine: { en: 'Fresh Juices', ar: 'عصائر طازجة' },
    operatingHours: {},
    isActive: true,
    order: 6,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// Mock menu items (sample items for different venues)
const mockMenuItems: MenuItem[] = [
  // Restaurant items
  {
    _id: '1',
    category: '1',
    venue: '1',
    name: { en: 'Hummus Deluxe', ar: 'حمص فاخر' },
    description: {
      en: 'Traditional Lebanese hummus topped with pine nuts and olive oil',
      ar: 'حمص لبناني تقليدي مع الصنوبر وزيت الزيتون'
    },
    price: { usd: 8, syp: 80000 },
    image: '/images/image-2.webp',
    isAvailable: true,
    isPopular: false,
    isFeatured: true,
    dietaryInfo: ['vegetarian', 'vegan'],
    allergens: { en: ['Sesame'], ar: ['سمسم'] },
    ingredients: { en: ['Chickpeas', 'Tahini'], ar: ['حمص', 'طحينة'] },
    order: 1,
    createdAt: '',
    updatedAt: ''
  },
  {
    _id: '2',
    category: '2',
    venue: '1',
    name: { en: 'Grilled Lamb Chops', ar: 'ريش غنم مشوية' },
    description: {
      en: 'Tender lamb chops marinated in Middle Eastern spices',
      ar: 'ريش الغنم الطرية متبلة بالتوابل الشرقية'
    },
    price: { usd: 35, syp: 350000 },
    image: '/images/image-1.webp',
    isAvailable: true,
    isPopular: false,
    isFeatured: true,
    dietaryInfo: ['halal'],
    allergens: { en: [], ar: [] },
    ingredients: { en: ['Lamb'], ar: ['لحم غنم'] },
    order: 2,
    createdAt: '',
    updatedAt: ''
  },
  // Cafe items
  {
    _id: '3',
    category: '3',
    venue: '2',
    name: { en: 'Turkish Coffee', ar: 'قهوة تركية' },
    description: {
      en: 'Traditional Turkish coffee served with cardamom',
      ar: 'قهوة تركية تقليدية تقدم مع الهيل'
    },
    price: { usd: 4, syp: 40000 },
    image: '/images/image-3.webp',
    isAvailable: true,
    isPopular: true,
    isFeatured: true,
    dietaryInfo: [],
    allergens: { en: [], ar: [] },
    ingredients: { en: ['Coffee', 'Cardamom'], ar: ['قهوة', 'هيل'] },
    order: 3,
    createdAt: '',
    updatedAt: ''
  },
  // Pizza items
  {
    _id: '4',
    category: '4',
    venue: '3',
    name: { en: 'Margherita Pizza', ar: 'بيتزا مارغريتا' },
    description: {
      en: 'Classic Italian pizza with fresh mozzarella and basil',
      ar: 'بيتزا إيطالية كلاسيكية مع جبنة موتزاريلا طازجة والريحان'
    },
    price: { usd: 15, syp: 150000 },
    image: '/images/image-4.webp',
    isAvailable: true,
    isPopular: true,
    isFeatured: true,
    dietaryInfo: ['vegetarian'],
    allergens: { en: ['Gluten', 'Dairy'], ar: ['غلوتين', 'ألبان'] },
    ingredients: { en: ['Mozzarella', 'Basil', 'Tomato'], ar: ['موتزاريلا', 'ريحان', 'طماطم'] },
    order: 4,
    createdAt: '',
    updatedAt: ''
  },
  // Burger items
  {
    _id: '5',
    category: '5',
    venue: '4',
    name: { en: 'Classic Beef Burger', ar: 'برجر لحم بقري كلاسيكي' },
    description: {
      en: 'Premium beef patty with lettuce, tomato, and special sauce',
      ar: 'شريحة لحم بقري فاخرة مع الخس والطماطم والصلصة الخاصة'
    },
    price: { usd: 12, syp: 120000 },
    image: '/images/image-1.webp',
    isAvailable: true,
    isPopular: false,
    isFeatured: true,
    dietaryInfo: [],
    allergens: { en: ['Gluten', 'Dairy'], ar: ['غلوتين', 'ألبان'] },
    ingredients: { en: ['Beef', 'Lettuce', 'Tomato'], ar: ['لحم بقري', 'خس', 'طماطم'] },
    order: 5,
    createdAt: '',
    updatedAt: ''
  },
];

const venueTypeIcons: Record<string, any> = {
  'restaurant': UtensilsCrossed,
  'cafe': Coffee,
  'pizza': Pizza,
  'burger': Sandwich,
  'bakery': Cookie,
  'juice-bar': Coffee,
};

export function MenuDisplay() {
  const [selectedType, setSelectedType] = useState<string>('all');
  const locale = useLocale();

  // Fetch venues from backend API
  const { data: venues = [], isLoading, error } = useVenues();

  // Filter venues by type
  const filteredVenues = selectedType === 'all'
    ? venues
    : venues.filter((v: Venue) => v.type === selectedType);

  const venueTypes = [
    { key: 'all', icon: Grid3x3 },
    { key: 'restaurant', icon: UtensilsCrossed },
    { key: 'cafe', icon: Coffee },
    { key: 'pizza', icon: Pizza },
    { key: 'burger', icon: Sandwich },
    { key: 'bakery', icon: Cookie },
  ];

  const getTypeLabel = (key: string) => {
    const labels: Record<string, { en: string; ar: string }> = {
      all: { en: 'All Venues', ar: 'جميع المطاعم' },
      restaurant: { en: 'Restaurants', ar: 'مطاعم' },
      cafe: { en: 'Cafés', ar: 'مقاهي' },
      pizza: { en: 'Pizza', ar: 'بيتزا' },
      burger: { en: 'Burgers', ar: 'برجر' },
      bakery: { en: 'Bakery', ar: 'مخبز' },
    };
    return labels[key]?.[locale as 'en' | 'ar'] || key;
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {Array.from({ length: 6 }).map((_, i) => (
          <VenueCardSkeleton key={i} delay={i * 0.1} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="mb-8 p-6 bg-red-50 border border-red-200 rounded-2xl text-center">
        <p className="text-red-700 font-medium">
          {locale === 'ar'
            ? '❌ فشل تحميل المطاعم. يرجى المحاولة مرة أخرى.'
            : '❌ Failed to load venues. Please try again.'}
        </p>
      </div>
    );
  }

  return (
    <>

      {/* Header with Badge */}
      <div className="text-center mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-sage-100 border border-sage-300 rounded-full mb-4"
        >
          <Sparkles className="w-4 h-4 text-sage-600" />
          <span className="text-sm font-semibold text-forest-800 uppercase tracking-widest">
            {locale === 'ar' ? 'مطاعمنا ومقاهينا' : 'Our Dining Venues'}
          </span>
        </motion.div>
      </div>

      {/* Venue Type Filters */}
      <div className="flex flex-wrap gap-3 justify-center mb-16">
        {venueTypes.map((type) => {
          const isActive = selectedType === type.key;
          const Icon = type.icon;

          return (
            <motion.button
              key={type.key}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedType(type.key)}
              className={`group relative px-6 py-3.5 rounded-2xl font-semibold transition-all duration-300 ${
                isActive
                  ? 'bg-gradient-to-r from-forest-700 to-forest-600 text-cream-50 shadow-xl shadow-forest-500/30'
                  : 'bg-white text-forest-700 hover:bg-forest-50 shadow-md hover:shadow-lg border border-forest-100'
              }`}
            >
              {isActive && (
                <div className="absolute inset-0 bg-gradient-to-r from-sage-400 to-forest-400 rounded-2xl opacity-20 blur-xl" />
              )}
              <span className="relative flex items-center gap-2">
                <Icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${
                  isActive ? 'text-sage-300' : 'text-forest-600'
                }`} />
                {getTypeLabel(type.key)}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Venues Grid */}
      {filteredVenues && filteredVenues.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVenues.map((venue: Venue) => (
            <VenueCard
              key={venue._id}
              venue={venue}
              locale={locale}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-forest-100 rounded-full mb-6">
            <span className="text-4xl">🍽️</span>
          </div>
          <h3 className="text-2xl font-bold text-forest-900 mb-2">
            {locale === 'ar' ? 'لا توجد مطاعم متاحة' : 'No Venues Found'}
          </h3>
          <p className="text-forest-600">
            {locale === 'ar' ? 'حاول تحديد فئة أخرى' : 'Try selecting a different category'}
          </p>
        </div>
      )}
    </>
  );
}
