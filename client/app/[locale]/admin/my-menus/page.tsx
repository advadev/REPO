'use client';

import { use, useMemo, useState, useEffect } from 'react';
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
  Coffee,
  Store,
} from 'lucide-react';
import { AdminLayout, AdminPageWrapper, AdminCard } from '@/components/admin';
import { useAuth } from '@/lib/contexts/AuthContext';
import { useFacilities } from '@/hooks/useFacilities';
import { useMenuItems, useUpdateMenuItem, useDeleteMenuItem, useCreateMenuItem } from '@/hooks/useMenu';
import { ImageUpload } from '@/components/ui/ImageUpload';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import type { MenuItem, MenuItemFormData } from '@/types';
import Image from 'next/image';
import { getImageUrl } from '@/lib/cloudinary';

export default function MyMenusPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  const { user } = useAuth();

  const { data: allFacilities = [] } = useFacilities();

  const [selectedFacility, setSelectedFacility] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editData, setEditData] = useState<Partial<MenuItemFormData>>({});
  const [isCreating, setIsCreating] = useState(false);

  const updateMenuItem = useUpdateMenuItem();
  const deleteMenuItem = useDeleteMenuItem();
  const createMenuItem = useCreateMenuItem();

  // Get user's assigned facilities (only restaurant/cafe)
  const myFacilities = useMemo(() => {
    if (!user?.assignedFacilities) return [];
    return allFacilities.filter((facility) => {
      // Check if facility is assigned to user
      const isAssigned = user.assignedFacilities?.some((af) =>
        typeof af === 'string' ? af === facility._id : af._id === facility._id
      );
      // Only include restaurant and cafe facilities
      return isAssigned && ['restaurant', 'cafe'].includes(facility.type);
    });
  }, [user, allFacilities]);

  // Auto-select first facility on load
  useEffect(() => {
    if (myFacilities.length > 0 && !selectedFacility) {
      setSelectedFacility(myFacilities[0]._id);
    }
  }, [myFacilities, selectedFacility]);

  // Fetch menu items for selected facility
  const { data: menuItems = [], refetch: refetchItems } = useMenuItems(selectedFacility || undefined);

  const handleEdit = (item: MenuItem) => {
    setEditingId(item._id);
    setIsCreating(false);
    setEditData({
      name: item.name,
      description: item.description,
      price: item.price,
      facility: typeof item.facility === 'string' ? item.facility : item.facility._id,
      image: item.image,
      isAvailable: item.isAvailable,
      isPopular: item.isPopular,
    });
  };

  const handleStartCreate = () => {
    if (!selectedFacility) {
      toast.error(
        locale === 'ar'
          ? 'يرجى اختيار مرفق أولاً'
          : 'Please select a facility first'
      );
      return;
    }
    setIsCreating(true);
    setEditingId(null);
    setEditData({
      facility: selectedFacility,
      name: { en: '', ar: '' },
      description: { en: '', ar: '' },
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
      refetchItems();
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
      refetchItems();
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

  if (myFacilities.length === 0) {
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
                {locale === 'ar' ? 'لا توجد مطاعم أو مقاهي مخصصة' : 'No assigned restaurants or cafes'}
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
          locale === 'ar' ? 'إدارة قوائم الطعام للمرافق المخصصة' : 'Manage menus for my assigned facilities'
        }
        icon={<UtensilsCrossed className="w-7 h-7 text-white" />}
      >
        {/* Facility Selector */}
        <AdminCard delay={0.1} className="mb-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-display text-xl font-bold text-cream-50 mb-2">
                {locale === 'ar' ? 'اختر المرفق' : 'Select Facility'}
              </h3>
              <p className="text-sm text-cream-300">
                {locale === 'ar' ? 'يمكنك إدارة قوائم هذه المرافق' : 'You can manage menus for these facilities'}
              </p>
            </div>
            <div className="flex gap-2 flex-wrap">
              {myFacilities.map((facility) => (
                <button
                  key={facility._id}
                  onClick={() => setSelectedFacility(facility._id)}
                  className={cn(
                    'flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold transition-all',
                    selectedFacility === facility._id
                      ? 'bg-gradient-to-r from-sage-600 to-sage-500 text-white shadow-lg shadow-sage-500/20'
                      : 'bg-forest-700/50 text-cream-200 hover:bg-forest-700'
                  )}
                >
                  {facility.type === 'restaurant' ? (
                    <Store className="w-4 h-4" />
                  ) : (
                    <Coffee className="w-4 h-4" />
                  )}
                  {locale === 'ar' ? facility.name.ar : facility.name.en}
                </button>
              ))}
            </div>
          </div>
        </AdminCard>

        {/* Menu Items */}
        {selectedFacility && (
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
                        required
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
                        required
                      />
                    </div>
                  </div>

                  {/* Image Upload */}
                  <ImageUpload
                    value={editData.image || ''}
                    onChange={(value) => handleInputChange('image', typeof value === 'string' ? value : value[0])}
                    multiple={false}
                    folder="menu-items"
                    label={locale === 'ar' ? 'صورة العنصر' : 'Item Image'}
                  />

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
                        required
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
                        required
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

            {/* Menu Items Grid */}
            {menuItems.length === 0 ? (
              <AdminCard delay={0.3}>
                <div className="text-center py-12">
                  <UtensilsCrossed className="w-16 h-16 text-cream-400/50 mx-auto mb-4" />
                  <p className="text-cream-200 mb-4">
                    {locale === 'ar' ? 'لا توجد أصناف بعد' : 'No menu items yet'}
                  </p>
                  <button
                    onClick={handleStartCreate}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-sage-600 to-sage-500 text-white font-semibold hover:shadow-lg hover:shadow-sage-500/20 transition-all"
                  >
                    <Plus className="w-5 h-5" />
                    {locale === 'ar' ? 'إضافة أول صنف' : 'Add First Item'}
                  </button>
                </div>
              </AdminCard>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {menuItems.map((item, index) => {
                  const isEditing = editingId === item._id;

                  return (
                    <AdminCard key={item._id} delay={0.3 + index * 0.05}>
                      {isEditing ? (
                        <div className="space-y-4">
                          {/* Edit form */}
                          <div className="grid grid-cols-1 gap-4">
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

                          <ImageUpload
                            value={editData.image || ''}
                            onChange={(value) => handleInputChange('image', typeof value === 'string' ? value : value[0])}
                            multiple={false}
                            folder="menu-items"
                          />

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-semibold text-sage-300 mb-2">USD</label>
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
                              <label className="block text-sm font-semibold text-sage-300 mb-2">SYP</label>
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

                          <div className="flex gap-4">
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={editData.isAvailable || false}
                                onChange={(e) => handleInputChange('isAvailable', e.target.checked)}
                                className="w-4 h-4 rounded"
                              />
                              <span className="text-cream-200 text-sm">
                                {locale === 'ar' ? 'متوفر' : 'Available'}
                              </span>
                            </label>
                          </div>

                          <div className="flex gap-2">
                            <button
                              onClick={handleSave}
                              disabled={updateMenuItem.isPending}
                              className="flex-1 px-4 py-2 rounded-xl bg-sage-600 text-white font-semibold disabled:opacity-50"
                            >
                              <Save className="w-4 h-4 inline mr-1" />
                              {locale === 'ar' ? 'حفظ' : 'Save'}
                            </button>
                            <button
                              onClick={handleCancel}
                              className="px-4 py-2 rounded-xl bg-forest-700/50 text-cream-200"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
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
                              <h4 className="font-display text-lg font-bold text-cream-50 mb-1">
                                {locale === 'ar' ? item.name.ar : item.name.en}
                              </h4>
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
                            </div>
                          </div>

                          <div className="flex items-center gap-2 text-sm text-cream-200 mb-4">
                            <DollarSign className="w-4 h-4" />
                            <span className="font-bold text-cream-50">${item.price.usd.toFixed(2)}</span>
                            <span className="mx-1">•</span>
                            <span className="font-bold text-cream-50">{item.price.syp.toLocaleString()} ل.س</span>
                          </div>

                          <div className="flex gap-2 pt-4 border-t border-cream-200/10">
                            <button
                              onClick={() => handleEdit(item)}
                              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-sage-600 text-white rounded-xl hover:bg-sage-700 transition-colors"
                            >
                              <Edit className="w-4 h-4" />
                              {locale === 'ar' ? 'تعديل' : 'Edit'}
                            </button>
                            <button
                              onClick={() => handleDelete(item._id)}
                              className="px-4 py-2 bg-forest-700/50 text-cream-200 rounded-xl hover:bg-forest-700 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </>
                      )}
                    </AdminCard>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </AdminPageWrapper>
    </AdminLayout>
  );
}
