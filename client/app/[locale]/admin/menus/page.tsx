'use client';

import { useState, useMemo, use, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Plus,
  Edit2,
  Trash2,
  UtensilsCrossed,
  DollarSign,
  Eye,
  EyeOff,
  Leaf,
  Wheat,
  Store,
  Coffee,
} from 'lucide-react';
import {
  useMenuItems,
  useCreateMenuItem,
  useUpdateMenuItem,
  useDeleteMenuItem,
} from '@/hooks/useMenu';
import { useFacilities } from '@/hooks/useFacilities';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { ImageUpload } from '@/components/ui/ImageUpload';
import { AdminLayout, AdminPageWrapper, AdminStatCard, AdminCard } from '@/components/admin';
import type { MenuItem, MenuItemFormData, Facility } from '@/types';
import { toast } from 'sonner';
import Image from 'next/image';
import { getImageUrl } from '@/lib/cloudinary';

// Menu Item Form Modal
interface ItemFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: MenuItem | null;
  facilityId: string;
  locale: string;
  onSuccess: () => void;
}

function ItemFormModal({ isOpen, onClose, item, facilityId, locale, onSuccess }: ItemFormModalProps) {
  const [formData, setFormData] = useState<MenuItemFormData>({
    name: { en: '', ar: '' },
    description: { en: '', ar: '' },
    facility: facilityId,
    price: { usd: 0, syp: 0 },
    allergens: { en: [], ar: [] },
    ingredients: { en: [], ar: [] },
    dietaryInfo: [],
    isAvailable: true,
    order: 0,
  });

  const createMutation = useCreateMenuItem();
  const updateMutation = useUpdateMenuItem();

  // Update form data when item or facilityId changes
  useEffect(() => {
    if (item) {
      setFormData({
        name: item.name,
        description: item.description || { en: '', ar: '' },
        facility: typeof item.facility === 'string' ? item.facility : item.facility._id,
        price: item.price,
        allergens: item.allergens || { en: [], ar: [] },
        ingredients: item.ingredients || { en: [], ar: [] },
        dietaryInfo: item.dietaryInfo || [],
        isAvailable: item.isAvailable,
        order: item.order,
        image: item.image || '',
      });
    } else {
      // Reset for new item
      setFormData({
        name: { en: '', ar: '' },
        description: { en: '', ar: '' },
        facility: facilityId,
        price: { usd: 0, syp: 0 },
        allergens: { en: [], ar: [] },
        ingredients: { en: [], ar: [] },
        dietaryInfo: [],
        isAvailable: true,
        order: 0,
      });
    }
  }, [item, facilityId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (item) {
        await updateMutation.mutateAsync({ id: item._id, data: formData });
        toast.success(locale === 'ar' ? 'تم تحديث الصنف بنجاح' : 'Item updated successfully');
      } else {
        await createMutation.mutateAsync(formData);
        toast.success(locale === 'ar' ? 'تم إضافة الصنف بنجاح' : 'Item added successfully');
      }
      onSuccess();
      onClose();
    } catch (error) {
      toast.error(locale === 'ar' ? 'فشلت العملية' : 'Operation failed');
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
      />
      <div className="fixed inset-0 flex items-center justify-center z-50 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="glass-dark rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
        >
          <div className="p-6 border-b border-cream-200/10">
            <h3 className="font-display text-2xl font-bold text-cream-50">
              {item
                ? locale === 'ar'
                  ? 'تعديل الصنف'
                  : 'Edit Menu Item'
                : locale === 'ar'
                ? 'إضافة صنف جديد'
                : 'Add New Menu Item'}
            </h3>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Names */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-cream-50 mb-2">
                  {locale === 'ar' ? 'الاسم (إنجليزي)' : 'Name (English)'}
                </label>
                <input
                  type="text"
                  value={formData.name.en}
                  onChange={(e) => setFormData({ ...formData, name: { ...formData.name, en: e.target.value } })}
                  className="w-full px-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 placeholder:text-cream-200/40 focus:border-sage-500/50 focus:outline-none transition-colors"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-cream-50 mb-2">
                  {locale === 'ar' ? 'الاسم (عربي)' : 'Name (Arabic)'}
                </label>
                <input
                  type="text"
                  value={formData.name.ar}
                  onChange={(e) => setFormData({ ...formData, name: { ...formData.name, ar: e.target.value } })}
                  dir="rtl"
                  className="w-full px-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 placeholder:text-cream-200/40 focus:border-sage-500/50 focus:outline-none transition-colors"
                  required
                />
              </div>
            </div>

            {/* Descriptions */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-cream-50 mb-2">
                  {locale === 'ar' ? 'الوصف (إنجليزي)' : 'Description (English)'}
                </label>
                <textarea
                  value={formData.description?.en || ''}
                  onChange={(e) => setFormData({ ...formData, description: { ...formData.description!, en: e.target.value } })}
                  rows={3}
                  className="w-full px-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 placeholder:text-cream-200/40 focus:border-sage-500/50 focus:outline-none transition-colors resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-cream-50 mb-2">
                  {locale === 'ar' ? 'الوصف (عربي)' : 'Description (Arabic)'}
                </label>
                <textarea
                  value={formData.description?.ar || ''}
                  onChange={(e) => setFormData({ ...formData, description: { ...formData.description!, ar: e.target.value } })}
                  dir="rtl"
                  rows={3}
                  className="w-full px-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 placeholder:text-cream-200/40 focus:border-sage-500/50 focus:outline-none transition-colors resize-none"
                />
              </div>
            </div>

            {/* Image Upload */}
            <ImageUpload
              value={formData.image || ''}
              onChange={(value) => setFormData({ ...formData, image: typeof value === 'string' ? value : value[0] })}
              multiple={false}
              folder="menu-items"
              label={locale === 'ar' ? 'صورة الصنف' : 'Item Image'}
              description={locale === 'ar' ? 'قم بتحميل صورة الصنف' : 'Upload item image'}
            />

            {/* Prices */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-cream-50 mb-2">
                  {locale === 'ar' ? 'السعر (دولار)' : 'Price (USD)'}
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.price.usd}
                  onChange={(e) => setFormData({ ...formData, price: { ...formData.price, usd: parseFloat(e.target.value) || 0 } })}
                  className="w-full px-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 placeholder:text-cream-200/40 focus:border-sage-500/50 focus:outline-none transition-colors"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-cream-50 mb-2">
                  {locale === 'ar' ? 'السعر (ليرة سورية)' : 'Price (SYP)'}
                </label>
                <input
                  type="number"
                  step="1"
                  value={formData.price.syp}
                  onChange={(e) => setFormData({ ...formData, price: { ...formData.price, syp: parseFloat(e.target.value) || 0 } })}
                  className="w-full px-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 placeholder:text-cream-200/40 focus:border-sage-500/50 focus:outline-none transition-colors"
                  required
                />
              </div>
            </div>

            {/* Order */}
            <div>
              <label className="block text-sm font-semibold text-cream-50 mb-2">
                {locale === 'ar' ? 'ترتيب العرض' : 'Display Order'}
              </label>
              <input
                type="number"
                value={formData.order || 0}
                onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })}
                className="w-full px-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 placeholder:text-cream-200/40 focus:border-sage-500/50 focus:outline-none transition-colors"
              />
            </div>

            {/* Dietary Flags */}
            <div className="space-y-3">
              <p className="text-sm font-semibold text-cream-50">
                {locale === 'ar' ? 'الخصائص الغذائية' : 'Dietary Properties'}
              </p>
              <div className="flex flex-wrap gap-4">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.dietaryInfo?.includes('vegetarian') || false}
                    onChange={(e) => {
                      const current = formData.dietaryInfo || [];
                      const updated: ('vegetarian' | 'vegan' | 'gluten-free' | 'halal')[] = e.target.checked
                        ? [...current, 'vegetarian']
                        : current.filter((d) => d !== 'vegetarian') as ('vegetarian' | 'vegan' | 'gluten-free' | 'halal')[];
                      setFormData({ ...formData, dietaryInfo: updated });
                    }}
                    className="w-5 h-5 rounded border-cream-200/20 bg-forest-800/50 text-sage-600 focus:ring-sage-500"
                  />
                  <span className="text-cream-50">{locale === 'ar' ? 'نباتي' : 'Vegetarian'}</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.dietaryInfo?.includes('vegan') || false}
                    onChange={(e) => {
                      const current = formData.dietaryInfo || [];
                      const updated: ('vegetarian' | 'vegan' | 'gluten-free' | 'halal')[] = e.target.checked
                        ? [...current, 'vegan']
                        : current.filter((d) => d !== 'vegan') as ('vegetarian' | 'vegan' | 'gluten-free' | 'halal')[];
                      setFormData({ ...formData, dietaryInfo: updated });
                    }}
                    className="w-5 h-5 rounded border-cream-200/20 bg-forest-800/50 text-sage-600 focus:ring-sage-500"
                  />
                  <span className="text-cream-50">{locale === 'ar' ? 'نباتي صرف' : 'Vegan'}</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.dietaryInfo?.includes('gluten-free') || false}
                    onChange={(e) => {
                      const current = formData.dietaryInfo || [];
                      const updated: ('vegetarian' | 'vegan' | 'gluten-free' | 'halal')[] = e.target.checked
                        ? [...current, 'gluten-free']
                        : current.filter((d) => d !== 'gluten-free') as ('vegetarian' | 'vegan' | 'gluten-free' | 'halal')[];
                      setFormData({ ...formData, dietaryInfo: updated });
                    }}
                    className="w-5 h-5 rounded border-cream-200/20 bg-forest-800/50 text-sage-600 focus:ring-sage-500"
                  />
                  <span className="text-cream-50">{locale === 'ar' ? 'خالي من الجلوتين' : 'Gluten Free'}</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.isAvailable}
                    onChange={(e) => setFormData({ ...formData, isAvailable: e.target.checked })}
                    className="w-5 h-5 rounded border-cream-200/20 bg-forest-800/50 text-sage-600 focus:ring-sage-500"
                  />
                  <span className="text-cream-50 font-semibold">{locale === 'ar' ? 'متاح' : 'Available'}</span>
                </label>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-4">
              <button
                type="submit"
                disabled={createMutation.isPending || updateMutation.isPending}
                className="flex-1 px-6 py-3 rounded-2xl bg-gradient-to-r from-sage-600 to-sage-500 text-white font-semibold hover:shadow-lg hover:shadow-sage-500/20 transition-all disabled:opacity-50"
              >
                {item ? (locale === 'ar' ? 'حفظ التغييرات' : 'Save Changes') : (locale === 'ar' ? 'إضافة صنف' : 'Add Item')}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 rounded-2xl bg-forest-700/50 text-cream-200 font-semibold hover:bg-forest-700/70 transition-all"
              >
                {locale === 'ar' ? 'إلغاء' : 'Cancel'}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </>
  );
}

export default function MenusPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFacility, setSelectedFacility] = useState<string>('');

  const [isItemFormOpen, setIsItemFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [deleteItemConfirm, setDeleteItemConfirm] = useState<MenuItem | null>(null);

  // Get facilities (filtered to restaurant/cafe)
  const { data: allFacilities = [], isLoading: facilitiesLoading } = useFacilities();
  const menuFacilities = useMemo(() => {
    return allFacilities.filter((f) => ['restaurant', 'cafe'].includes(f.type));
  }, [allFacilities]);

  // Set default facility on load
  useEffect(() => {
    if (menuFacilities.length > 0 && !selectedFacility) {
      setSelectedFacility(menuFacilities[0]._id);
    }
  }, [menuFacilities, selectedFacility]);

  // Get menu items for selected facility
  const { data: items = [], isLoading: itemsLoading, refetch: refetchItems } = useMenuItems(
    selectedFacility || undefined
  );

  const deleteItemMutation = useDeleteMenuItem();

  // Filter items by search
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          item.name.en.toLowerCase().includes(query) ||
          item.name.ar.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [items, searchQuery]);

  // Stats
  const stats = useMemo(() => {
    return {
      totalFacilities: menuFacilities.length,
      totalItems: items.length,
      availableItems: items.filter((i) => i.isAvailable).length,
      unavailableItems: items.filter((i) => !i.isAvailable).length,
    };
  }, [menuFacilities, items]);

  const handleDeleteItem = async (item: MenuItem) => {
    try {
      await deleteItemMutation.mutateAsync(item._id);
      toast.success(locale === 'ar' ? 'تم حذف الصنف بنجاح' : 'Item deleted successfully');
      setDeleteItemConfirm(null);
      refetchItems();
    } catch (error) {
      toast.error(locale === 'ar' ? 'فشل حذف الصنف' : 'Failed to delete item');
    }
  };

  const handleEditItem = (item: MenuItem) => {
    setEditingItem(item);
    setIsItemFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsItemFormOpen(false);
    setEditingItem(null);
  };

  const selectedFacilityData = menuFacilities.find((f) => f._id === selectedFacility);

  return (
    <AdminLayout>
      <AdminPageWrapper
        title={locale === 'ar' ? 'إدارة القوائم' : 'Menu Management'}
        description={locale === 'ar' ? 'إدارة أصناف قوائم الطعام' : 'Manage restaurant and cafe menu items'}
        icon={<UtensilsCrossed className="w-7 h-7 text-white" />}
      >
        <div className="max-w-7xl mx-auto">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <AdminStatCard
              title={locale === 'ar' ? 'المطاعم والمقاهي' : 'Restaurants & Cafes'}
              value={stats.totalFacilities}
              icon={Store}
              gradient="blue"
              delay={0.1}
            />

            <AdminStatCard
              title={locale === 'ar' ? 'إجمالي الأصناف' : 'Total Items'}
              value={stats.totalItems}
              icon={UtensilsCrossed}
              gradient="orange"
              delay={0.2}
            />

            <AdminStatCard
              title={locale === 'ar' ? 'أصناف متاحة' : 'Available Items'}
              value={stats.availableItems}
              icon={Eye}
              gradient="green"
              delay={0.3}
            />

            <AdminStatCard
              title={locale === 'ar' ? 'أصناف غير متاحة' : 'Unavailable Items'}
              value={stats.unavailableItems}
              icon={EyeOff}
              gradient="purple"
              delay={0.4}
            />
          </div>

          {/* Facility Selector */}
          <AdminCard delay={0.5}>
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between mb-6">
              {/* Facility Tabs */}
              <div className="flex flex-wrap gap-2">
                {facilitiesLoading ? (
                  <div className="px-6 py-3 rounded-2xl bg-forest-700/50 text-cream-200">
                    {locale === 'ar' ? 'جاري التحميل...' : 'Loading...'}
                  </div>
                ) : menuFacilities.length === 0 ? (
                  <div className="px-6 py-3 rounded-2xl bg-forest-700/50 text-cream-200">
                    {locale === 'ar' ? 'لا توجد مطاعم أو مقاهي' : 'No restaurants or cafes found'}
                  </div>
                ) : (
                  menuFacilities.map((facility) => (
                    <button
                      key={facility._id}
                      onClick={() => setSelectedFacility(facility._id)}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-semibold transition-all ${
                        selectedFacility === facility._id
                          ? 'bg-gradient-to-r from-sage-600 to-sage-500 text-white shadow-lg shadow-sage-500/20'
                          : 'bg-forest-700/50 text-cream-200 hover:bg-forest-700/70'
                      }`}
                    >
                      {facility.type === 'restaurant' ? (
                        <Store className="w-4 h-4" />
                      ) : (
                        <Coffee className="w-4 h-4" />
                      )}
                      {locale === 'ar' ? facility.name.ar : facility.name.en}
                    </button>
                  ))
                )}
              </div>

              {/* Add Button */}
              {selectedFacility && (
                <button
                  onClick={() => setIsItemFormOpen(true)}
                  className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-sage-600 to-sage-500 text-white font-semibold hover:shadow-lg hover:shadow-sage-500/20 transition-all"
                >
                  <Plus className="w-5 h-5" />
                  {locale === 'ar' ? 'إضافة صنف' : 'Add Item'}
                </button>
              )}
            </div>

            {/* Search */}
            {selectedFacility && (
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cream-200/50" />
                <input
                  type="text"
                  placeholder={locale === 'ar' ? 'البحث عن أصناف...' : 'Search items...'}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 placeholder:text-cream-200/40 focus:border-sage-500/50 focus:outline-none transition-colors"
                  dir={locale === 'ar' ? 'rtl' : 'ltr'}
                />
              </div>
            )}
          </AdminCard>

          {/* Menu Items Grid */}
          {selectedFacility && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {itemsLoading ? (
                <div className="col-span-full flex items-center justify-center p-12">
                  <div className="w-12 h-12 border-4 border-sage-500 border-t-transparent rounded-full animate-spin" />
                </div>
              ) : filteredItems.length === 0 ? (
                <div className="col-span-full text-center p-12">
                  <UtensilsCrossed className="w-16 h-16 text-cream-200/50 mx-auto mb-4" />
                  <p className="text-cream-200 text-lg mb-4">
                    {searchQuery
                      ? locale === 'ar'
                        ? 'لا توجد نتائج للبحث'
                        : 'No items match your search'
                      : locale === 'ar'
                      ? 'لا توجد أصناف بعد'
                      : 'No menu items yet'}
                  </p>
                  {!searchQuery && (
                    <button
                      onClick={() => setIsItemFormOpen(true)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-sage-600 to-sage-500 text-white font-semibold hover:shadow-lg hover:shadow-sage-500/20 transition-all"
                    >
                      <Plus className="w-5 h-5" />
                      {locale === 'ar' ? 'إضافة أول صنف' : 'Add First Item'}
                    </button>
                  )}
                </div>
              ) : (
                filteredItems.map((item, index) => (
                  <AdminCard key={item._id} delay={0.6 + index * 0.05}>
                    {/* Image */}
                    {item.image && (
                      <div className="relative h-40 -mx-6 -mt-6 mb-4 rounded-t-3xl overflow-hidden">
                        <Image
                          src={getImageUrl(item.image, { width: 400, height: 300, crop: 'fill' })}
                          alt={item.name.en}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      </div>
                    )}

                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-display text-lg font-bold text-cream-50 mb-1">
                          {locale === 'ar' ? item.name.ar : item.name.en}
                        </h3>
                        {item.description && (
                          <p className="text-sm text-cream-200 line-clamp-2">
                            {locale === 'ar' ? item.description.ar : item.description.en}
                          </p>
                        )}
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          item.isAvailable
                            ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                            : 'bg-red-500/20 text-red-400 border border-red-500/30'
                        }`}
                      >
                        {item.isAvailable
                          ? locale === 'ar'
                            ? 'متاح'
                            : 'Available'
                          : locale === 'ar'
                          ? 'غير متاح'
                          : 'Unavailable'}
                      </span>
                    </div>

                    <div className="flex flex-col gap-2 mb-3">
                      <div className="flex items-center gap-2 text-sm text-cream-200">
                        <DollarSign className="w-4 h-4" />
                        {item.price && typeof item.price === 'object' && item.price.usd !== undefined ? (
                          <>
                            <span className="font-bold text-cream-50">${item.price.usd.toFixed(2)}</span>
                            <span className="mx-1">•</span>
                            <span className="font-bold text-cream-50">{item.price.syp.toLocaleString()} ل.س</span>
                          </>
                        ) : (
                          <span className="font-bold text-cream-50">N/A</span>
                        )}
                      </div>
                    </div>

                    {/* Dietary Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {item.dietaryInfo?.includes('vegetarian') && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-500/20 text-green-400 border border-green-500/30 rounded-lg text-xs">
                          <Leaf className="w-3 h-3" />
                          {locale === 'ar' ? 'نباتي' : 'Veg'}
                        </span>
                      )}
                      {item.dietaryInfo?.includes('vegan') && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-lg text-xs">
                          <Leaf className="w-3 h-3" />
                          {locale === 'ar' ? 'نباتي صرف' : 'Vegan'}
                        </span>
                      )}
                      {item.dietaryInfo?.includes('gluten-free') && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded-lg text-xs">
                          <Wheat className="w-3 h-3" />
                          {locale === 'ar' ? 'خالي من الجلوتين' : 'GF'}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 pt-4 border-t border-cream-200/10">
                      <button
                        onClick={() => handleEditItem(item)}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-sage-600 to-sage-500 text-white rounded-xl hover:shadow-lg hover:shadow-sage-500/20 transition-all"
                      >
                        <Edit2 className="w-4 h-4" />
                        {locale === 'ar' ? 'تعديل' : 'Edit'}
                      </button>
                      <button
                        onClick={() => setDeleteItemConfirm(item)}
                        className="flex items-center justify-center px-4 py-2 bg-forest-700/50 text-cream-200 rounded-xl hover:bg-forest-700/70 transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </AdminCard>
                ))
              )}
            </motion.div>
          )}
        </div>

        {/* Modals */}
        <ItemFormModal
          isOpen={isItemFormOpen}
          onClose={handleCloseForm}
          item={editingItem}
          facilityId={selectedFacility}
          locale={locale}
          onSuccess={() => {
            refetchItems();
          }}
        />

        {/* Delete Confirmation */}
        <ConfirmDialog
          isOpen={!!deleteItemConfirm}
          onClose={() => setDeleteItemConfirm(null)}
          onConfirm={() => deleteItemConfirm && handleDeleteItem(deleteItemConfirm)}
          title={locale === 'ar' ? 'تأكيد الحذف' : 'Confirm Delete'}
          message={
            locale === 'ar'
              ? `هل أنت متأكد من حذف الصنف "${deleteItemConfirm?.name.ar}"؟`
              : `Are you sure you want to delete the item "${deleteItemConfirm?.name.en}"?`
          }
          confirmText={locale === 'ar' ? 'حذف' : 'Delete'}
          cancelText={locale === 'ar' ? 'إلغاء' : 'Cancel'}
          isLoading={deleteItemMutation.isPending}
          variant="danger"
        />
      </AdminPageWrapper>
    </AdminLayout>
  );
}
