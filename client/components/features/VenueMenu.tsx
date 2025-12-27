'use client';

import { useState } from 'react';
import { MenuItem, BilingualText } from '@/types';
import { MenuItemCard } from './MenuItemCard';
import { motion } from 'framer-motion';
import { Utensils, Coffee, Dessert, Salad } from 'lucide-react';

/**
 * TODO: Backend Integration Needed
 *
 * This component currently uses mock data because the backend MenuItem model
 * doesn't have a venueId field. To properly integrate with the backend, we need to:
 *
 * 1. Add a venueId field to the MenuItem model in the backend
 * 2. Update the API to support filtering menu items by venue
 * 3. Replace mock data with useMenuItems(venueId) hook
 *
 * Alternative approach: Restructure to show MenuCategory -> MenuItem
 * instead of Venue -> MenuItem
 */

// Extended type for mock data (includes category for easier development)
interface MockMenuItem extends Omit<MenuItem, 'dietary' | 'available' | 'featured'> {
  category: BilingualText;
  dietaryInfo?: ('vegetarian' | 'vegan' | 'gluten-free' | 'halal')[];
  isAvailable: boolean;
  isFeatured?: boolean;
}

// Mock menu items for development (until backend supports venue-based filtering)
const mockMenuItems: MockMenuItem[] = [
  {
    _id: '1',
    venueId: '1', // Heritage Restaurant
    categoryId: '1',
    name: { en: 'Grilled Lamb Chops', ar: 'ريش لحم مشوي' },
    description: {
      en: 'Tender lamb chops marinated in traditional Syrian spices, served with roasted vegetables',
      ar: 'ريش لحم طرية متبلة بالبهارات السورية التقليدية، تقدم مع خضار مشوية',
    },
    price: 28,
    currency: 'USD',
    image: '/images/image-2.webp',
    category: { en: 'Main Courses', ar: 'الأطباق الرئيسية' },
    dietaryInfo: ['gluten-free'],
    isAvailable: true,
    isFeatured: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '2',
    venueId: '1', // Heritage Restaurant
    categoryId: '2',
    name: { en: 'Mezze Platter', ar: 'صحن المقبلات' },
    description: {
      en: 'Selection of traditional mezze including hummus, baba ganoush, tabbouleh, and muhammara',
      ar: 'تشكيلة من المقبلات التقليدية تشمل الحمص، بابا غنوج، تبولة، ومحمرة',
    },
    price: 15,
    currency: 'USD',
    image: '/images/image-1.webp',
    category: { en: 'Appetizers', ar: 'المقبلات' },
    dietaryInfo: ['vegetarian', 'vegan'],
    isAvailable: true,
    isFeatured: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '3',
    venueId: '2', // Members Lounge
    categoryId: '3',
    name: { en: 'Specialty Cappuccino', ar: 'كابتشينو مميز' },
    description: {
      en: 'Premium coffee beans from Ethiopia, expertly crafted with steamed milk',
      ar: 'حبوب قهوة فاخرة من إثيوبيا، محضرة بخبرة مع الحليب المبخر',
    },
    price: 5,
    currency: 'USD',
    image: '/images/image-3.webp',
    category: { en: 'Hot Beverages', ar: 'المشروبات الساخنة' },
    dietaryInfo: ['vegetarian'],
    isAvailable: true,
    isFeatured: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '4',
    venueId: '2', // Members Lounge
    categoryId: '4',
    name: { en: 'Pistachio Croissant', ar: 'كرواسون بالفستق' },
    description: {
      en: 'Buttery croissant filled with premium pistachio cream',
      ar: 'كرواسون بالزبدة محشو بكريمة الفستق الفاخرة',
    },
    price: 6,
    currency: 'USD',
    image: '/images/image-4.webp',
    category: { en: 'Pastries', ar: 'المعجنات' },
    dietaryInfo: ['vegetarian'],
    isAvailable: true,
    isFeatured: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '5',
    venueId: '3', // AFC Pizzeria
    categoryId: '5',
    name: { en: 'Margherita Pizza', ar: 'بيتزا مارغريتا' },
    description: {
      en: 'Classic Italian pizza with San Marzano tomatoes, fresh mozzarella, and basil',
      ar: 'بيتزا إيطالية كلاسيكية مع طماطم سان مارزانو، موتزاريلا طازجة، وريحان',
    },
    price: 12,
    currency: 'USD',
    image: '/images/image-1.webp',
    category: { en: 'Pizza', ar: 'بيتزا' },
    dietaryInfo: ['vegetarian'],
    isAvailable: true,
    isFeatured: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '6',
    venueId: '4', // Club Burger House
    categoryId: '6',
    name: { en: 'Classic Club Burger', ar: 'برجر النادي الكلاسيكي' },
    description: {
      en: 'Premium beef patty with cheddar, lettuce, tomato, and our signature sauce',
      ar: 'لحم بقري فاخر مع شيدر، خس، طماطم، وصلصتنا المميزة',
    },
    price: 14,
    currency: 'USD',
    image: '/images/image-2.webp',
    category: { en: 'Burgers', ar: 'برجر' },
    dietaryInfo: [],
    isAvailable: true,
    isFeatured: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '7',
    venueId: '5', // Morning Bakery
    categoryId: '7',
    name: { en: 'Baklava Assortment', ar: 'تشكيلة بقلاوة' },
    description: {
      en: 'Traditional Syrian baklava with pistachios, walnuts, and honey syrup',
      ar: 'بقلاوة سورية تقليدية مع الفستق، الجوز، وشراب العسل',
    },
    price: 8,
    currency: 'USD',
    image: '/images/image-3.webp',
    category: { en: 'Sweets', ar: 'حلويات' },
    dietaryInfo: ['vegetarian'],
    isAvailable: true,
    isFeatured: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '8',
    venueId: '6', // Fresh Juice Bar
    categoryId: '8',
    name: { en: 'Green Detox Smoothie', ar: 'سموذي ديتوكس الأخضر' },
    description: {
      en: 'Spinach, kale, banana, pineapple, and coconut water blend',
      ar: 'مزيج من السبانخ، الكرنب، الموز، الأناناس، وماء جوز الهند',
    },
    price: 7,
    currency: 'USD',
    image: '/images/image-4.webp',
    category: { en: 'Smoothies', ar: 'سموذي' },
    dietaryInfo: ['vegan', 'gluten-free'],
    isAvailable: true,
    isFeatured: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

interface VenueMenuProps {
  venueId: string;
  locale: string;
}

export function VenueMenu({ venueId, locale }: VenueMenuProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Filter menu items by venue
  const venueItems = mockMenuItems.filter((item) => item.venueId === venueId);

  // Get unique categories for this venue
  const categories = Array.from(
    new Set(venueItems.map((item) => item.category[locale as 'en' | 'ar']))
  );

  // Filter by category
  const filteredItems =
    selectedCategory === 'all'
      ? venueItems
      : venueItems.filter(
          (item) => item.category[locale as 'en' | 'ar'] === selectedCategory
        );

  const categoryIcons: Record<string, any> = {
    'Main Courses': Utensils,
    'الأطباق الرئيسية': Utensils,
    Appetizers: Salad,
    المقبلات: Salad,
    'Hot Beverages': Coffee,
    'المشروبات الساخنة': Coffee,
    Pastries: Dessert,
    المعجنات: Dessert,
    Pizza: Utensils,
    بيتزا: Utensils,
    Burgers: Utensils,
    برجر: Utensils,
    Sweets: Dessert,
    حلويات: Dessert,
    Smoothies: Coffee,
    سموذي: Coffee,
  };

  if (venueItems.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-forest-100 rounded-full mb-6">
          <span className="text-4xl">🍽️</span>
        </div>
        <h3 className="text-2xl font-bold text-forest-900 mb-2">
          {locale === 'ar' ? 'لا توجد عناصر في القائمة' : 'No Menu Items'}
        </h3>
        <p className="text-forest-600">
          {locale === 'ar'
            ? 'القائمة قيد التحديث حالياً'
            : 'Menu is currently being updated'}
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Category Filters */}
      {categories.length > 1 && (
        <div className="flex flex-wrap gap-3 mb-12">
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedCategory('all')}
            className={`px-6 py-3 rounded-2xl font-semibold transition-all duration-300 ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-forest-700 to-forest-600 text-cream-50 shadow-xl shadow-forest-500/30'
                : 'bg-white text-forest-700 hover:bg-forest-50 shadow-md hover:shadow-lg border border-forest-100'
            }`}
          >
            {locale === 'ar' ? 'الكل' : 'All'}
          </motion.button>
          {categories.map((category) => {
            const Icon = categoryIcons[category] || Utensils;
            const isActive = selectedCategory === category;

            return (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedCategory(category)}
                className={`group relative px-6 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-forest-700 to-forest-600 text-cream-50 shadow-xl shadow-forest-500/30'
                    : 'bg-white text-forest-700 hover:bg-forest-50 shadow-md hover:shadow-lg border border-forest-100'
                }`}
              >
                {isActive && (
                  <div className="absolute inset-0 bg-gradient-to-r from-sage-400 to-forest-400 rounded-2xl opacity-20 blur-xl" />
                )}
                <span className="relative flex items-center gap-2">
                  <Icon
                    className={`w-5 h-5 transition-transform group-hover:scale-110 ${
                      isActive ? 'text-sage-300' : 'text-forest-600'
                    }`}
                  />
                  {category}
                </span>
              </motion.button>
            );
          })}
        </div>
      )}

      {/* Menu Items Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredItems.map((item) => (
            <MenuItemCard key={item._id} item={item} locale={locale} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-forest-100 rounded-full mb-6">
            <span className="text-4xl">🔍</span>
          </div>
          <h3 className="text-2xl font-bold text-forest-900 mb-2">
            {locale === 'ar' ? 'لا توجد عناصر' : 'No Items Found'}
          </h3>
          <p className="text-forest-600">
            {locale === 'ar'
              ? 'حاول تحديد فئة أخرى'
              : 'Try selecting a different category'}
          </p>
        </div>
      )}
    </div>
  );
}
