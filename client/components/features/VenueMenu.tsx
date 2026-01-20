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

// Mock menu items for development (until backend supports venue-based filtering)
const mockMenuItems: MenuItem[] = [
  {
    _id: '1',
    venue: '1', // Heritage Restaurant
    category: '1',
    name: { en: 'Grilled Lamb Chops', ar: 'ريش لحم مشوي' },
    description: {
      en: 'Tender lamb chops marinated in traditional Syrian spices, served with roasted vegetables',
      ar: 'ريش لحم طرية متبلة بالبهارات السورية التقليدية، تقدم مع خضار مشوية',
    },
    price: { usd: 28, syp: 280000 },
    image: '/images/image-2.webp',
    dietaryInfo: ['gluten-free'],
    allergens: { en: [], ar: [] },
    ingredients: { en: ['Lamb'], ar: ['لحم'] },
    isAvailable: true,
    isPopular: false,
    isFeatured: true,
    order: 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '2',
    venue: '1', // Heritage Restaurant
    category: { _id: '2', name: { en: 'Appetizers', ar: 'المقبلات' }, venue: '1', order: 2, isActive: true, createdAt: '', updatedAt: '' },
    name: { en: 'Mezze Platter', ar: 'صحن المقبلات' },
    description: {
      en: 'Selection of traditional mezze including hummus, baba ganoush, tabbouleh, and muhammara',
      ar: 'تشكيلة من المقبلات التقليدية تشمل الحمص، بابا غنوج، تبولة، ومحمرة',
    },
    price: { usd: 15, syp: 150000 },
    image: '/images/image-1.webp',
    dietaryInfo: ['vegetarian', 'vegan'],
    allergens: { en: [], ar: [] },
    ingredients: { en: ['Hummus', 'Baba Ganoush'], ar: ['حمص', 'بابا غنوج'] },
    isAvailable: true,
    isPopular: false,
    isFeatured: false,
    order: 2,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '3',
    venue: '2', // Members Lounge
    category: { _id: '3', name: { en: 'Hot Beverages', ar: 'المشروبات الساخنة' }, venue: '2', order: 3, isActive: true, createdAt: '', updatedAt: '' },
    name: { en: 'Specialty Cappuccino', ar: 'كابتشينو مميز' },
    description: {
      en: 'Premium coffee beans from Ethiopia, expertly crafted with steamed milk',
      ar: 'حبوب قهوة فاخرة من إثيوبيا، محضرة بخبرة مع الحليب المبخر',
    },
    price: { usd: 5, syp: 50000 },
    image: '/images/image-3.webp',
    dietaryInfo: ['vegetarian'],
    allergens: { en: ['Dairy'], ar: ['ألبان'] },
    ingredients: { en: ['Coffee', 'Milk'], ar: ['قهوة', 'حليب'] },
    isAvailable: true,
    isPopular: true,
    isFeatured: true,
    order: 3,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '4',
    venue: '2', // Members Lounge
    category: { _id: '4', name: { en: 'Pastries', ar: 'المعجنات' }, venue: '2', order: 4, isActive: true, createdAt: '', updatedAt: '' },
    name: { en: 'Pistachio Croissant', ar: 'كرواسون بالفستق' },
    description: {
      en: 'Buttery croissant filled with premium pistachio cream',
      ar: 'كرواسون بالزبدة محشو بكريمة الفستق الفاخرة',
    },
    price: { usd: 6, syp: 60000 },
    image: '/images/image-4.webp',
    dietaryInfo: ['vegetarian'],
    allergens: { en: ['Gluten', 'Dairy'], ar: ['غلوتين', 'ألبان'] },
    ingredients: { en: ['Pistachio', 'Butter'], ar: ['فستق', 'زبدة'] },
    isAvailable: true,
    isPopular: false,
    isFeatured: false,
    order: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '5',
    venue: '3', // AFC Pizzeria
    category: { _id: '5', name: { en: 'Pizza', ar: 'بيتزا' }, venue: '3', order: 5, isActive: true, createdAt: '', updatedAt: '' },
    name: { en: 'Margherita Pizza', ar: 'بيتزا مارغريتا' },
    description: {
      en: 'Classic Italian pizza with San Marzano tomatoes, fresh mozzarella, and basil',
      ar: 'بيتزا إيطالية كلاسيكية مع طماطم سان مارزانو، موتزاريلا طازجة، وريحان',
    },
    price: { usd: 12, syp: 120000 },
    image: '/images/image-1.webp',
    dietaryInfo: ['vegetarian'],
    allergens: { en: ['Gluten', 'Dairy'], ar: ['غلوتين', 'ألبان'] },
    ingredients: { en: ['Tomato', 'Mozzarella', 'Basil'], ar: ['طماطم', 'موتزاريلا', 'ريحان'] },
    isAvailable: true,
    isPopular: true,
    isFeatured: true,
    order: 5,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '6',
    venue: '4', // Club Burger House
    category: { _id: '6', name: { en: 'Burgers', ar: 'برجر' }, venue: '4', order: 6, isActive: true, createdAt: '', updatedAt: '' },
    name: { en: 'Classic Club Burger', ar: 'برجر النادي الكلاسيكي' },
    description: {
      en: 'Premium beef patty with cheddar, lettuce, tomato, and our signature sauce',
      ar: 'لحم بقري فاخر مع شيدر، خس، طماطم، وصلصتنا المميزة',
    },
    price: { usd: 14, syp: 140000 },
    image: '/images/image-2.webp',
    dietaryInfo: [],
    allergens: { en: ['Gluten'], ar: ['غلوتين'] },
    ingredients: { en: ['Beef', 'Cheddar'], ar: ['لحم بقري', 'شيدر'] },
    isAvailable: true,
    isPopular: true,
    isFeatured: true,
    order: 6,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '7',
    venue: '5', // Morning Bakery
    category: { _id: '7', name: { en: 'Sweets', ar: 'حلويات' }, venue: '5', order: 7, isActive: true, createdAt: '', updatedAt: '' },
    name: { en: 'Baklava Assortment', ar: 'تشكيلة بقلاوة' },
    description: {
      en: 'Traditional Syrian baklava with pistachios, walnuts, and honey syrup',
      ar: 'بقلاوة سورية تقليدية مع الفستق، الجوز، وشراب العسل',
    },
    price: { usd: 8, syp: 80000 },
    image: '/images/image-3.webp',
    dietaryInfo: ['vegetarian'],
    allergens: { en: ['Nuts'], ar: ['مكسرات'] },
    ingredients: { en: ['Pistachio', 'Walnut', 'Honey'], ar: ['فستق', 'جوز', 'عسل'] },
    isAvailable: true,
    isPopular: true,
    isFeatured: true,
    order: 7,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '8',
    venue: '6', // Fresh Juice Bar
    category: { _id: '8', name: { en: 'Smoothies', ar: 'سموذي' }, venue: '6', order: 8, isActive: true, createdAt: '', updatedAt: '' },
    name: { en: 'Green Detox Smoothie', ar: 'سموذي ديتوكس الأخضر' },
    description: {
      en: 'Spinach, kale, banana, pineapple, and coconut water blend',
      ar: 'مزيج من السبانخ، الكرنب، الموز، الأناناس، وماء جوز الهند',
    },
    price: { usd: 7, syp: 70000 },
    image: '/images/image-4.webp',
    dietaryInfo: ['vegan', 'gluten-free'],
    allergens: { en: [], ar: [] },
    ingredients: { en: ['Spinach', 'Kale', 'Banana'], ar: ['سبانخ', 'كرنب', 'موز'] },
    isAvailable: true,
    isPopular: false,
    isFeatured: false,
    order: 8,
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
  const venueItems = mockMenuItems.filter((item) => {
    const itemVenue = typeof item.venue === 'string' ? item.venue : item.venue._id;
    return itemVenue === venueId;
  });

  // Get unique categories for this venue
  const categories = Array.from(
    new Set(venueItems.map((item) => {
      if (typeof item.category === 'string') return item.category;
      return item.category.name[locale as 'en' | 'ar'];
    }))
  );

  // Filter by category
  const filteredItems =
    selectedCategory === 'all'
      ? venueItems
      : venueItems.filter((item) => {
          const itemCategory = typeof item.category === 'string' ? item.category : item.category.name[locale as 'en' | 'ar'];
          return itemCategory === selectedCategory;
        });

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
