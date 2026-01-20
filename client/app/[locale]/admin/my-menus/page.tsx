'use client';

import { use, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  UtensilsCrossed,
  Plus,
  Edit,
  Trash2,
  Save,
  X,
  DollarSign,
  Image as ImageIcon,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { AdminLayout, AdminPageWrapper, AdminCard } from '@/components/admin';
import { useAuth } from '@/lib/contexts/AuthContext';
import { useFacilities } from '@/hooks/useFacilities';
import { useVenues } from '@/hooks/useVenues';
import { useMenuCategories, useMenuItems, useUpdateMenuItem, useDeleteMenuItem, useCreateMenuItem } from '@/hooks/useMenu';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import type { MenuItem, Venue, MenuItemFormData } from '@/types';

export default function MyMenusPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  const { user } = useAuth();

  const { data: allFacilities = [] } = useFacilities();
  const { data: allVenues = [] } = useVenues();
  const { data: categories = [] } = useMenuCategories();
  const { data: menuItems = [] } = useMenuItems();

  const updateMenuItem = useUpdateMenuItem();
  const deleteMenuItem = useDeleteMenuItem();
  const createMenuItem = useCreateMenuItem();

  const [selectedVenue, setSelectedVenue] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editData, setEditData] = useState<Partial<MenuItemFormData>>({});
  const [isCreating, setIsCreating] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);

  // Get user's assigned facilities
  const myFacilities = useMemo(() => {
    if (!user?.assignedFacilities) return [];
    return allFacilities.filter((facility) =>
      user.assignedFacilities?.some((af) =>
        typeof af === 'string' ? af === facility._id : af._id === facility._id
      )
    );
  }, [user, allFacilities]);

  // Get allowed venue types based on assigned facilities
  // Note: FacilityType and VenueType may differ, so we filter based on facility types
  const allowedVenueTypes = useMemo(() => {
    return myFacilities.map(f => f.type as string);
  }, [myFacilities]);

  // Filter venues based on allowed types
  const myVenues = useMemo(() => {
    return allVenues.filter(venue => allowedVenueTypes.includes(venue.type as string));
  }, [allVenues, allowedVenueTypes]);

  // Filter categories and items for selected venue
  const filteredCategories = useMemo(() => {
    if (!selectedVenue) return [];
    return categories.filter(cat =>
      typeof cat.venue === 'string' ? cat.venue === selectedVenue : cat.venue._id === selectedVenue
    );
  }, [categories, selectedVenue]);

  const filteredItems = useMemo(() => {
    if (!selectedVenue) return [];
    return menuItems.filter(item =>
      typeof item.venue === 'string' ? item.venue === selectedVenue : item.venue._id === selectedVenue
    );
  }, [menuItems, selectedVenue]);

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleEdit = (item: MenuItem) => {
    setEditingId(item._id);
    setIsCreating(false);
    setEditData({
      name: item.name,
      description: item.description,
      price: item.price,
      category: typeof item.category === 'string' ? item.category : item.category._id,
      venue: typeof item.venue === 'string' ? item.venue : item.venue._id,
      isAvailable: item.isAvailable,
      isPopular: item.isPopular,
    });
  };

  const handleStartCreate = () => {
    if (!selectedVenue || filteredCategories.length === 0) {
      toast.error(
        locale === 'ar'
          ? 'يرجى اختيار مكان وإنشاء فئة أولاً'
          : 'Please select a venue and create a category first'
      );
      return;
    }
    setIsCreating(true);
    setEditingId(null);
    setEditData({
      category: filteredCategories[0]._id,
      venue: selectedVenue,
      name: { en: '', ar: '' },
      price: { usd: 0, syp: 0 },
      isAvailable: true,
      isPopular: false,
    });
  };

  const handleCancel = () => {
    setEditingId(null);
    setIsCreating(false);
    setEditData({});
  };

  const handleSave = async () => {
    try {
      if (isCreating) {
        await createMenuItem.mutateAsync(editData as MenuItemFormData);
        toast.success(
          locale === 'ar' ? 'تم إضافة العنصر بنجاح' : 'Item added successfully'
        );
      } else if (editingId) {
        await updateMenuItem.mutateAsync({
          id: editingId,
          data: editData,
        });
        toast.success(
          locale === 'ar' ? 'تم تحديث العنصر بنجاح' : 'Item updated successfully'
        );
      }
      handleCancel();
    } catch (error: any) {
      toast.error(
        error.message || (locale === 'ar' ? 'فشلت العملية' : 'Operation failed')
      );
    }
  };

  const handleDelete = async (itemId: string) => {
    if (!confirm(locale === 'ar' ? 'هل أنت متأكد من حذف هذا العنصر؟' : 'Are you sure you want to delete this item?')) {
      return;
    }

    try {
      await deleteMenuItem.mutateAsync(itemId);
      toast.success(
        locale === 'ar' ? 'تم حذف العنصر بنجاح' : 'Item deleted successfully'
      );
    } catch (error: any) {
      toast.error(
        error.message || (locale === 'ar' ? 'فشل الحذف' : 'Deletion failed')
      );
    }
  };

  const handleInputChange = (field: string, value: any, subfield?: string) => {
    if (subfield) {
      setEditData((prev) => ({
        ...prev,
        [field]: {
          ...(prev[field as keyof typeof prev] as any),
          [subfield]: value,
        },
      }));
    } else {
      setEditData((prev) => ({
        ...prev,
        [field]: value,
      }));
    }
  };

  if (myVenues.length === 0) {
    return (
      <AdminLayout>
        <AdminPageWrapper
          title={locale === 'ar' ? 'قوائمي' : 'My Menus'}
          description={locale === 'ar' ? 'إدارة قوائم الطعام' : 'Manage my menus'}
          icon={<UtensilsCrossed className="w-7 h-7 text-white" />}
        >
          <AdminCard delay={0.1}>
            <div className="text-center py-12">
              <UtensilsCrossed className="w-16 h-16 text-cream-400/50 mx-auto mb-4" />
              <p className="text-cream-200 text-lg mb-2">
                {locale === 'ar' ? 'لا توجد أماكن مخصصة' : 'No assigned venues'}
              </p>
              <p className="text-cream-300 text-sm">
                {locale === 'ar'
                  ? 'يرجى الاتصال بالمسؤول لتعيين المرافق'
                  : 'Please contact the administrator to assign facilities'}
              </p>
            </div>
          </AdminCard>
        </AdminPageWrapper>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <AdminPageWrapper
        title={locale === 'ar' ? 'قوائمي' : 'My Menus'}
        description={
          locale === 'ar' ? 'إدارة قوائم الطعام للأماكن المخصصة' : 'Manage menus for my assigned venues'
        }
        icon={<UtensilsCrossed className="w-7 h-7 text-white" />}
      >
        {/* Venue Selector */}
        <AdminCard delay={0.1} className="mb-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-display text-xl font-bold text-cream-50 mb-2">
                {locale === 'ar' ? 'اختر المكان' : 'Select Venue'}
              </h3>
              <p className="text-sm text-cream-300">
                {locale === 'ar' ? 'يمكنك إدارة قوائم هذه الأماكن' : 'You can manage menus for these venues'}
              </p>
            </div>
            <div className="flex gap-2 flex-wrap">
              {myVenues.map((venue) => (
                <button
                  key={venue._id}
                  onClick={() => setSelectedVenue(venue._id)}
                  className={cn(
                    'px-6 py-3 rounded-2xl font-semibold transition-all',
                    selectedVenue === venue._id
                      ? 'bg-gradient-to-r from-sage-600 to-sage-500 text-white shadow-lg shadow-sage-500/20'
                      : 'bg-forest-700/50 text-cream-200 hover:bg-forest-700'
                  )}
                >
                  {locale === 'ar' ? venue.name.ar : venue.name.en}
                </button>
              ))}
            </div>
          </div>
        </AdminCard>

        {/* Menu Items */}
        {selectedVenue && (
          <div className="space-y-6">
            {/* Add Item Button */}
            <div className="flex justify-end">
              <button
                onClick={handleStartCreate}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-sage-600 to-sage-500 text-white font-semibold hover:shadow-lg hover:shadow-sage-500/20 transition-all flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                {locale === 'ar' ? 'إضافة عنصر' : 'Add Item'}
              </button>
            </div>

            {/* Create New Item Form */}
            {isCreating && (
              <AdminCard delay={0.2}>
                <h3 className="font-display text-2xl font-bold text-cream-50 mb-6">
                  {locale === 'ar' ? 'إضافة عنصر جديد' : 'Add New Item'}
                </h3>
                <div className="space-y-4">
                  {/* Category Select */}
                  <div>
                    <label className="block text-sm font-semibold text-sage-300 mb-2">
                      {locale === 'ar' ? 'الفئة' : 'Category'}
                    </label>
                    <select
                      value={editData.category || ''}
                      onChange={(e) => handleInputChange('category', e.target.value)}
                      className="w-full px-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 focus:border-sage-500/50 focus:outline-none transition-colors"
                    >
                      {filteredCategories.map((cat) => (
                        <option key={cat._id} value={cat._id}>
                          {locale === 'ar' ? cat.name.ar : cat.name.en}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Name (EN/AR) */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-sage-300 mb-2">
                        {locale === 'ar' ? 'الاسم (إنجليزي)' : 'Name (English)'}
                      </label>
                      <input
                        type="text"
                        value={editData.name?.en || ''}
                        onChange={(e) => handleInputChange('name', e.target.value, 'en')}
                        className="w-full px-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 focus:border-sage-500/50 focus:outline-none transition-colors"
                        placeholder="Item name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-sage-300 mb-2">
                        {locale === 'ar' ? 'الاسم (عربي)' : 'Name (Arabic)'}
                      </label>
                      <input
                        type="text"
                        value={editData.name?.ar || ''}
                        onChange={(e) => handleInputChange('name', e.target.value, 'ar')}
                        className="w-full px-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 focus:border-sage-500/50 focus:outline-none transition-colors"
                        placeholder="اسم العنصر"
                        dir="rtl"
                      />
                    </div>
                  </div>

                  {/* Price */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-sage-300 mb-2">
                        {locale === 'ar' ? 'السعر (دولار)' : 'Price (USD)'}
                      </label>
                      <input
                        type="number"
                        value={editData.price?.usd || 0}
                        onChange={(e) => handleInputChange('price', parseFloat(e.target.value), 'usd')}
                        className="w-full px-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 focus:border-sage-500/50 focus:outline-none transition-colors"
                        min="0"
                        step="0.01"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-sage-300 mb-2">
                        {locale === 'ar' ? 'السعر (ل.س)' : 'Price (SYP)'}
                      </label>
                      <input
                        type="number"
                        value={editData.price?.syp || 0}
                        onChange={(e) => handleInputChange('price', parseFloat(e.target.value), 'syp')}
                        className="w-full px-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 focus:border-sage-500/50 focus:outline-none transition-colors"
                        min="0"
                        step="1"
                      />
                    </div>
                  </div>

                  {/* Toggles */}
                  <div className="flex gap-6">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={editData.isAvailable || false}
                        onChange={(e) => handleInputChange('isAvailable', e.target.checked)}
                        className="w-5 h-5 rounded border-cream-200/20 bg-forest-800/50 text-sage-500 focus:ring-sage-500"
                      />
                      <span className="text-cream-200 font-medium">
                        {locale === 'ar' ? 'متوفر' : 'Available'}
                      </span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={editData.isPopular || false}
                        onChange={(e) => handleInputChange('isPopular', e.target.checked)}
                        className="w-5 h-5 rounded border-cream-200/20 bg-forest-800/50 text-sage-500 focus:ring-sage-500"
                      />
                      <span className="text-cream-200 font-medium">
                        {locale === 'ar' ? 'مميز' : 'Popular'}
                      </span>
                    </label>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 pt-4 border-t border-cream-200/10">
                    <button
                      onClick={handleSave}
                      disabled={createMenuItem.isPending}
                      className="flex-1 px-6 py-3 rounded-2xl bg-gradient-to-r from-sage-600 to-sage-500 text-white font-semibold hover:shadow-lg hover:shadow-sage-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      <Save className="w-5 h-5" />
                      {createMenuItem.isPending
                        ? (locale === 'ar' ? 'جاري الحفظ...' : 'Saving...')
                        : (locale === 'ar' ? 'إضافة' : 'Add')
                      }
                    </button>
                    <button
                      onClick={handleCancel}
                      disabled={createMenuItem.isPending}
                      className="px-6 py-3 rounded-2xl bg-forest-700/50 text-cream-200 hover:bg-forest-700 font-semibold transition-all flex items-center gap-2 disabled:opacity-50"
                    >
                      <X className="w-5 h-5" />
                      {locale === 'ar' ? 'إلغاء' : 'Cancel'}
                    </button>
                  </div>
                </div>
              </AdminCard>
            )}

            {/* Menu Items by Category */}
            {filteredCategories.length === 0 ? (
              <AdminCard delay={0.3}>
                <div className="text-center py-12">
                  <UtensilsCrossed className="w-16 h-16 text-cream-400/50 mx-auto mb-4" />
                  <p className="text-cream-200">
                    {locale === 'ar' ? 'لا توجد فئات لهذا المكان' : 'No categories for this venue'}
                  </p>
                </div>
              </AdminCard>
            ) : (
              filteredCategories.map((category, index) => {
                const categoryItems = filteredItems.filter(item =>
                  typeof item.category === 'string'
                    ? item.category === category._id
                    : item.category._id === category._id
                );
                const isExpanded = expandedCategories.includes(category._id);

                return (
                  <AdminCard key={category._id} delay={0.3 + index * 0.1}>
                    <button
                      onClick={() => toggleCategory(category._id)}
                      className="w-full flex items-center justify-between"
                    >
                      <h3 className="font-display text-2xl font-bold text-cream-50">
                        {locale === 'ar' ? category.name.ar : category.name.en}
                        <span className="ml-3 text-sm font-normal text-cream-400">
                          ({categoryItems.length} {locale === 'ar' ? 'عنصر' : 'items'})
                        </span>
                      </h3>
                      {isExpanded ? (
                        <ChevronUp className="w-6 h-6 text-cream-400" />
                      ) : (
                        <ChevronDown className="w-6 h-6 text-cream-400" />
                      )}
                    </button>

                    {isExpanded && (
                      <div className="mt-6 space-y-4">
                        {categoryItems.length === 0 ? (
                          <p className="text-center text-cream-300 py-8">
                            {locale === 'ar' ? 'لا توجد عناصر في هذه الفئة' : 'No items in this category'}
                          </p>
                        ) : (
                          categoryItems.map((item) => {
                            const isEditing = editingId === item._id;

                            return (
                              <div
                                key={item._id}
                                className="p-6 rounded-2xl bg-forest-700/30 border border-cream-200/10"
                              >
                                {isEditing ? (
                                  <div className="space-y-4">
                                    {/* Edit form (similar to create form) */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                      <div>
                                        <label className="block text-sm font-semibold text-sage-300 mb-2">
                                          {locale === 'ar' ? 'الاسم (إنجليزي)' : 'Name (English)'}
                                        </label>
                                        <input
                                          type="text"
                                          value={editData.name?.en || ''}
                                          onChange={(e) => handleInputChange('name', e.target.value, 'en')}
                                          className="w-full px-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 focus:border-sage-500/50 focus:outline-none transition-colors"
                                        />
                                      </div>
                                      <div>
                                        <label className="block text-sm font-semibold text-sage-300 mb-2">
                                          {locale === 'ar' ? 'الاسم (عربي)' : 'Name (Arabic)'}
                                        </label>
                                        <input
                                          type="text"
                                          value={editData.name?.ar || ''}
                                          onChange={(e) => handleInputChange('name', e.target.value, 'ar')}
                                          className="w-full px-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 focus:border-sage-500/50 focus:outline-none transition-colors"
                                          dir="rtl"
                                        />
                                      </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                      <div>
                                        <label className="block text-sm font-semibold text-sage-300 mb-2">
                                          {locale === 'ar' ? 'السعر (دولار)' : 'Price (USD)'}
                                        </label>
                                        <input
                                          type="number"
                                          value={editData.price?.usd || 0}
                                          onChange={(e) => handleInputChange('price', parseFloat(e.target.value), 'usd')}
                                          className="w-full px-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 focus:border-sage-500/50 focus:outline-none transition-colors"
                                          min="0"
                                          step="0.01"
                                        />
                                      </div>
                                      <div>
                                        <label className="block text-sm font-semibold text-sage-300 mb-2">
                                          {locale === 'ar' ? 'السعر (ل.س)' : 'Price (SYP)'}
                                        </label>
                                        <input
                                          type="number"
                                          value={editData.price?.syp || 0}
                                          onChange={(e) => handleInputChange('price', parseFloat(e.target.value), 'syp')}
                                          className="w-full px-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 focus:border-sage-500/50 focus:outline-none transition-colors"
                                          min="0"
                                          step="1"
                                        />
                                      </div>
                                    </div>

                                    <div className="flex gap-6">
                                      <label className="flex items-center gap-3 cursor-pointer">
                                        <input
                                          type="checkbox"
                                          checked={editData.isAvailable || false}
                                          onChange={(e) => handleInputChange('isAvailable', e.target.checked)}
                                          className="w-5 h-5 rounded border-cream-200/20 bg-forest-800/50 text-sage-500 focus:ring-sage-500"
                                        />
                                        <span className="text-cream-200 font-medium">
                                          {locale === 'ar' ? 'متوفر' : 'Available'}
                                        </span>
                                      </label>
                                      <label className="flex items-center gap-3 cursor-pointer">
                                        <input
                                          type="checkbox"
                                          checked={editData.isPopular || false}
                                          onChange={(e) => handleInputChange('isPopular', e.target.checked)}
                                          className="w-5 h-5 rounded border-cream-200/20 bg-forest-800/50 text-sage-500 focus:ring-sage-500"
                                        />
                                        <span className="text-cream-200 font-medium">
                                          {locale === 'ar' ? 'مميز' : 'Popular'}
                                        </span>
                                      </label>
                                    </div>

                                    <div className="flex gap-3 pt-4 border-t border-cream-200/10">
                                      <button
                                        onClick={handleSave}
                                        disabled={updateMenuItem.isPending}
                                        className="flex-1 px-6 py-3 rounded-2xl bg-gradient-to-r from-sage-600 to-sage-500 text-white font-semibold hover:shadow-lg hover:shadow-sage-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                                      >
                                        <Save className="w-5 h-5" />
                                        {updateMenuItem.isPending
                                          ? (locale === 'ar' ? 'جاري الحفظ...' : 'Saving...')
                                          : (locale === 'ar' ? 'حفظ' : 'Save')
                                        }
                                      </button>
                                      <button
                                        onClick={handleCancel}
                                        disabled={updateMenuItem.isPending}
                                        className="px-6 py-3 rounded-2xl bg-forest-700/50 text-cream-200 hover:bg-forest-700 font-semibold transition-all flex items-center gap-2 disabled:opacity-50"
                                      >
                                        <X className="w-5 h-5" />
                                        {locale === 'ar' ? 'إلغاء' : 'Cancel'}
                                      </button>
                                    </div>
                                  </div>
                                ) : (
                                  <div className="flex items-center justify-between">
                                    <div className="flex-1">
                                      <h4 className="font-semibold text-cream-50 text-lg mb-2">
                                        {locale === 'ar' ? item.name.ar : item.name.en}
                                      </h4>
                                      <div className="flex items-center gap-4 text-sm">
                                        <span className="text-sage-300 font-semibold flex items-center gap-1">
                                          <DollarSign className="w-4 h-4" />
                                          ${item.price.usd} / {item.price.syp} ل.س
                                        </span>
                                        <span
                                          className={cn(
                                            'px-3 py-1 rounded-full text-xs font-semibold',
                                            item.isAvailable
                                              ? 'bg-green-500/20 text-green-300'
                                              : 'bg-red-500/20 text-red-300'
                                          )}
                                        >
                                          {item.isAvailable
                                            ? (locale === 'ar' ? 'متوفر' : 'Available')
                                            : (locale === 'ar' ? 'غير متوفر' : 'Unavailable')
                                          }
                                        </span>
                                        {item.isPopular && (
                                          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-yellow-500/20 text-yellow-300">
                                            {locale === 'ar' ? 'مميز' : 'Popular'}
                                          </span>
                                        )}
                                      </div>
                                    </div>
                                    <div className="flex gap-2">
                                      <button
                                        onClick={() => handleEdit(item)}
                                        className="p-3 rounded-xl bg-sage-500/20 text-sage-300 hover:bg-sage-500/30 transition-colors"
                                      >
                                        <Edit className="w-5 h-5" />
                                      </button>
                                      <button
                                        onClick={() => handleDelete(item._id)}
                                        className="p-3 rounded-xl bg-red-500/20 text-red-300 hover:bg-red-500/30 transition-colors"
                                      >
                                        <Trash2 className="w-5 h-5" />
                                      </button>
                                    </div>
                                  </div>
                                )}
                              </div>
                            );
                          })
                        )}
                      </div>
                    )}
                  </AdminCard>
                );
              })
            )}
          </div>
        )}
      </AdminPageWrapper>
    </AdminLayout>
  );
}
