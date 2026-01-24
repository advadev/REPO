'use client';

import { useState, useEffect } from 'react';
import { ProtectedRoute } from '@/components/auth';
import { useLocale } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2,
  Plus,
  Search,
  Edit2,
  Trash2,
  Eye,
  Filter,
  ArrowLeft,
  MapPin,
  Clock,
  DollarSign,
  Image as ImageIcon,
  X,
  Check,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { ImageUpload } from '@/components/ui/ImageUpload';
import { AdminLayout, AdminPageWrapper, AdminStatCard, AdminCard } from '@/components/admin';
import { useFacilities, useCreateFacility, useUpdateFacility, useDeleteFacility } from '@/hooks';
import { Facility, FacilityType, FacilityFormData } from '@/types';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { getImageUrl } from '@/lib/cloudinary';

const FACILITY_TYPES: FacilityType[] = ['restaurant', 'cafe', 'padel', 'vip-hall', 'pool', 'gym', 'other'];

function FacilitiesAdminContent() {
  const locale = useLocale();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<FacilityType | 'all'>('all');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingFacility, setEditingFacility] = useState<Facility | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<Facility | null>(null);

  // Fetch facilities
  const { data: facilities = [], isLoading, refetch } = useFacilities(
    selectedType === 'all' ? undefined : selectedType,
    searchQuery || undefined
  );

  // Mutations
  const createFacility = useCreateFacility();
  const updateFacility = useUpdateFacility();
  const deleteFacility = useDeleteFacility();

  const handleOpenForm = (facility?: Facility) => {
    setEditingFacility(facility || null);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingFacility(null);
  };

  const handleDelete = async (facility: Facility) => {
    try {
      await deleteFacility.mutateAsync(facility._id);
      toast.success(locale === 'ar' ? 'تم حذف المرفق بنجاح' : 'Facility deleted successfully');
      setDeleteConfirm(null);
      refetch();
    } catch (error: any) {
      toast.error(error.message || (locale === 'ar' ? 'فشل حذف المرفق' : 'Failed to delete facility'));
    }
  };

  const getTypeLabel = (type: string) => {
    const labels: Record<string, { en: string; ar: string }> = {
      all: { en: 'All', ar: 'الكل' },
      padel: { en: 'Padel', ar: 'ملاعب البادل' },
      cafe: { en: 'Café', ar: 'مقهى' },
      restaurant: { en: 'Restaurant', ar: 'مطعم' },
      gym: { en: 'Gym', ar: 'صالة رياضية' },
      pool: { en: 'Pool', ar: 'حمام سباحة' },
      'vip-hall': { en: 'VIP Hall', ar: 'قاعة VIP' },
      other: { en: 'Other', ar: 'أخرى' },
    };
    return labels[type]?.[locale as 'en' | 'ar'] || type;
  };

  return (
    <AdminLayout>
      <AdminPageWrapper
        title={locale === 'ar' ? 'إدارة المرافق' : 'Manage Facilities'}
        description={locale === 'ar' ? 'إضافة، تعديل، وحذف المرافق' : 'Add, edit, and remove facilities'}
        icon={<Building2 className="w-7 h-7 text-white" />}
      >
      <div className="space-y-8">
        {/* Add Button */}
        <div className="flex justify-end">
          <Button
            onClick={() => handleOpenForm()}
            className="bg-gradient-to-r from-sage-600 to-sage-700 hover:from-sage-700 hover:to-sage-800 shadow-2xl shadow-sage-900/50"
          >
            <Plus className="w-5 h-5 mr-2" />
            {locale === 'ar' ? 'إضافة مرفق' : 'Add Facility'}
          </Button>
        </div>

        {/* Search and Filters */}
        <AdminCard>
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cream-400" />
              <input
                type="text"
                placeholder={locale === 'ar' ? 'بحث عن المرافق...' : 'Search facilities...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50 placeholder:text-cream-400"
              />
            </div>

            {/* Type Filter */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {['all', ...FACILITY_TYPES].map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type as FacilityType | 'all')}
                  className={cn(
                    'px-4 py-2 rounded-full font-semibold whitespace-nowrap transition-all',
                    selectedType === type
                      ? 'bg-gradient-to-r from-sage-600 to-sage-700 text-cream-50 shadow-lg'
                      : 'bg-forest-700/50 text-cream-200 hover:bg-forest-600/50'
                  )}
                >
                  {getTypeLabel(type)}
                </button>
              ))}
            </div>
          </div>
        </AdminCard>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <AdminStatCard
            title={locale === 'ar' ? 'إجمالي المرافق' : 'Total Facilities'}
            value={facilities.length}
            icon={Building2}
            gradient="blue"
            delay={0}
          />

          {FACILITY_TYPES.slice(0, 3).map((type, index) => {
            const count = facilities.filter((f) => f.type === type).length;
            const gradients: ('green' | 'purple' | 'sage')[] = ['green', 'purple', 'sage'];
            return (
              <AdminStatCard
                key={type}
                title={getTypeLabel(type)}
                value={count}
                icon={Building2}
                gradient={gradients[index]}
                delay={(index + 1) * 0.1}
              />
            );
          })}
        </div>

        {/* Facilities Grid */}
        {isLoading ? (
          <AdminCard>
            <div className="text-center py-20">
              <div className="inline-block w-12 h-12 border-4 border-cream-200/30 border-t-sage-400 rounded-full animate-spin mb-4" />
              <p className="text-cream-200">{locale === 'ar' ? 'جاري التحميل...' : 'Loading...'}</p>
            </div>
          </AdminCard>
        ) : facilities.length === 0 ? (
          <AdminCard>
            <div className="text-center py-20">
              <Building2 className="w-16 h-16 text-cream-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-cream-50 mb-2">
                {locale === 'ar' ? 'لا توجد مرافق' : 'No Facilities'}
              </h3>
              <p className="text-cream-200 mb-6">
                {locale === 'ar' ? 'ابدأ بإضافة مرفق جديد' : 'Start by adding a new facility'}
              </p>
              <Button
                onClick={() => handleOpenForm()}
                className="bg-gradient-to-r from-sage-600 to-sage-700 hover:from-sage-700 hover:to-sage-800"
              >
                <Plus className="w-5 h-5 mr-2" />
                {locale === 'ar' ? 'إضافة مرفق' : 'Add Facility'}
              </Button>
            </div>
          </AdminCard>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.map((facility, index) => (
              <AdminCard
                key={facility._id}
                delay={index * 0.05}
                hover={false}
                className="overflow-hidden group"
              >
                {/* Image */}
                <div className="relative h-48 bg-forest-700/50 -m-6 mb-6">
                  {facility.thumbnail || facility.images?.[0] ? (
                    <Image
                      src={getImageUrl(facility.thumbnail || facility.images[0], { width: 600, height: 400, crop: 'fill' })}
                      alt={facility.name[locale as 'en' | 'ar']}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <ImageIcon className="w-16 h-16 text-cream-400" />
                    </div>
                  )}
                  <div className="absolute top-3 right-3">
                    <span className={cn(
                      'px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm',
                      facility.isActive
                        ? 'bg-green-500/90 text-white'
                        : 'bg-gray-500/90 text-white'
                    )}>
                      {facility.isActive
                        ? (locale === 'ar' ? 'نشط' : 'Active')
                        : (locale === 'ar' ? 'غير نشط' : 'Inactive')
                      }
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-display text-xl font-bold text-cream-50 mb-1">
                        {facility.name[locale as 'en' | 'ar']}
                      </h3>
                      <p className="text-sm text-sage-400 font-medium capitalize">
                        {getTypeLabel(facility.type)}
                      </p>
                    </div>
                  </div>

                  <p className="text-cream-200 text-sm line-clamp-2 mb-4">
                    {facility.description[locale as 'en' | 'ar']}
                  </p>

                  {/* Actions */}
                  <div className="flex items-center gap-2 pt-4 border-t border-cream-200/10">
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => handleOpenForm(facility)}
                      className="flex-1 bg-forest-700/50 hover:bg-forest-600/50 text-cream-50 border-cream-200/20"
                    >
                      <Edit2 className="w-4 h-4 mr-2" />
                      {locale === 'ar' ? 'تعديل' : 'Edit'}
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => setDeleteConfirm(facility)}
                      className="bg-red-600/90 hover:bg-red-700/90"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </AdminCard>
            ))}
          </div>
        )}
      </div>

      {/* Form Modal */}
      <FacilityFormModal
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        facility={editingFacility}
        locale={locale}
        onSuccess={refetch}
      />

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        onConfirm={() => deleteConfirm && handleDelete(deleteConfirm)}
        title={locale === 'ar' ? 'تأكيد الحذف' : 'Confirm Delete'}
        message={
          locale === 'ar'
            ? `هل أنت متأكد من حذف "${deleteConfirm?.name.ar}"؟ هذا الإجراء لا يمكن التراجع عنه.`
            : `Are you sure you want to delete "${deleteConfirm?.name.en}"? This action cannot be undone.`
        }
        confirmText={locale === 'ar' ? 'حذف' : 'Delete'}
        cancelText={locale === 'ar' ? 'إلغاء' : 'Cancel'}
        isLoading={deleteFacility.isPending}
        variant="danger"
      />
    </AdminPageWrapper>
    </AdminLayout>
  );
}

// Facility Form Modal Component
function FacilityFormModal({
  isOpen,
  onClose,
  facility,
  locale,
  onSuccess,
}: {
  isOpen: boolean;
  onClose: () => void;
  facility: Facility | null;
  locale: string;
  onSuccess: () => void;
}) {
  const isEditing = !!facility;
  const createFacility = useCreateFacility();
  const updateFacility = useUpdateFacility();

  const [formData, setFormData] = useState<FacilityFormData>({
    type: 'other',
    name: { en: '', ar: '' },
    slug: '',
    description: { en: '', ar: '' },
    images: [],
    thumbnail: '',
    operatingHours: {},
    amenities: { en: [], ar: [] },
    isActive: true,
  });

  // Update form data when facility changes
  useEffect(() => {
    if (facility) {
      setFormData({
        type: facility.type || 'other',
        name: facility.name || { en: '', ar: '' },
        slug: facility.slug || '',
        description: facility.description || { en: '', ar: '' },
        images: facility.images || [],
        thumbnail: facility.thumbnail || '',
        operatingHours: facility.operatingHours || {},
        amenities: facility.amenities || { en: [], ar: [] },
        isActive: facility.isActive ?? true,
      });
    } else {
      // Reset form for new facility
      setFormData({
        type: 'other',
        name: { en: '', ar: '' },
        slug: '',
        description: { en: '', ar: '' },
        images: [],
        thumbnail: '',
        operatingHours: {},
        amenities: { en: [], ar: [] },
        isActive: true,
      });
    }
  }, [facility]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (isEditing) {
        await updateFacility.mutateAsync({
          id: facility._id,
          data: formData,
        });
        toast.success(locale === 'ar' ? 'تم تحديث المرفق بنجاح' : 'Facility updated successfully');
      } else {
        await createFacility.mutateAsync(formData);
        toast.success(locale === 'ar' ? 'تم إضافة المرفق بنجاح' : 'Facility created successfully');
      }
      onSuccess();
      onClose();
    } catch (error: any) {
      toast.error(error.message || (locale === 'ar' ? 'فشلت العملية' : 'Operation failed'));
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 flex items-center justify-center z-50 px-4 py-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="glass-dark rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col border border-cream-200/20"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-cream-200/20">
                <h2 className="font-display text-2xl font-bold text-cream-50">
                  {isEditing
                    ? (locale === 'ar' ? 'تعديل المرفق' : 'Edit Facility')
                    : (locale === 'ar' ? 'إضافة مرفق جديد' : 'Add New Facility')
                  }
                </h2>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-forest-700/50 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-cream-200" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6">
                <div className="space-y-6">
                  {/* Type and Slug */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-cream-50 mb-2">
                        {locale === 'ar' ? 'النوع' : 'Type'} *
                      </label>
                      <select
                        value={formData.type}
                        onChange={(e) => setFormData({ ...formData, type: e.target.value as FacilityType })}
                        required
                        className="w-full px-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50"
                      >
                        {FACILITY_TYPES.map((type) => (
                          <option key={type} value={type} className="bg-forest-800">
                            {type.charAt(0).toUpperCase() + type.slice(1)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-cream-50 mb-2">
                        {locale === 'ar' ? 'المعرف (Slug)' : 'Slug'} *
                      </label>
                      <input
                        type="text"
                        value={formData.slug}
                        onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                        required
                        placeholder="heritage-restaurant"
                        className="w-full px-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50 placeholder:text-cream-400"
                      />
                    </div>
                  </div>

                  {/* Names */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-cream-50 mb-2">
                        {locale === 'ar' ? 'الاسم (English)' : 'Name (English)'} *
                      </label>
                      <input
                        type="text"
                        value={formData.name.en}
                        onChange={(e) => setFormData({
                          ...formData,
                          name: { ...formData.name, en: e.target.value }
                        })}
                        required
                        className="w-full px-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-cream-50 mb-2">
                        {locale === 'ar' ? 'الاسم (عربي)' : 'Name (Arabic)'} *
                      </label>
                      <input
                        type="text"
                        value={formData.name.ar}
                        onChange={(e) => setFormData({
                          ...formData,
                          name: { ...formData.name, ar: e.target.value }
                        })}
                        required
                        className="w-full px-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50"
                        dir="rtl"
                      />
                    </div>
                  </div>

                  {/* Descriptions */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-cream-50 mb-2">
                        {locale === 'ar' ? 'الوصف (English)' : 'Description (English)'} *
                      </label>
                      <textarea
                        value={formData.description.en}
                        onChange={(e) => setFormData({
                          ...formData,
                          description: { ...formData.description, en: e.target.value }
                        })}
                        required
                        rows={4}
                        className="w-full px-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400 resize-none text-cream-50"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-cream-50 mb-2">
                        {locale === 'ar' ? 'الوصف (عربي)' : 'Description (Arabic)'} *
                      </label>
                      <textarea
                        value={formData.description.ar}
                        onChange={(e) => setFormData({
                          ...formData,
                          description: { ...formData.description, ar: e.target.value }
                        })}
                        required
                        rows={4}
                        className="w-full px-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400 resize-none text-cream-50"
                        dir="rtl"
                      />
                    </div>
                  </div>

                  {/* Image Upload & Management */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-cream-50 mb-2">
                        {locale === 'ar' ? 'الصور' : 'Images'} *
                      </label>
                      <p className="text-sm text-cream-300 mb-3">
                        {locale === 'ar'
                          ? 'قم بتحميل صور المرفق. انقر على صورة لجعلها الصورة الرئيسية (Thumbnail).'
                          : 'Upload facility images. Click on an image to set it as the main thumbnail.'}
                      </p>
                    </div>

                    {/* Upload Button */}
                    {(formData.images?.length ?? 0) < 5 && (
                      <ImageUpload
                        value={formData.images || []}
                        onChange={(value) => {
                          const newImages = Array.isArray(value) ? value : [value];
                          setFormData({
                            ...formData,
                            images: newImages,
                            // Set first image as thumbnail if no thumbnail set
                            thumbnail: formData.thumbnail || newImages[0] || ''
                          });
                        }}
                        multiple
                        maxFiles={5}
                        folder="facilities"
                        description={locale === 'ar' ? `${formData.images?.length ?? 0} / 5 صور` : `${formData.images?.length ?? 0} / 5 images`}
                      />
                    )}

                    {/* Image Grid with Thumbnail Selection */}
                    {(formData.images?.length ?? 0) > 0 && (
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {(formData.images || []).map((imageUrl, index) => {
                          const isThumbnail = formData.thumbnail === imageUrl;

                          return (
                            <div
                              key={index}
                              className={cn(
                                'relative group rounded-2xl overflow-hidden bg-forest-800/50 aspect-square cursor-pointer transition-all',
                                isThumbnail
                                  ? 'ring-4 ring-sage-500 shadow-xl shadow-sage-500/30'
                                  : 'hover:ring-2 hover:ring-cream-200/30'
                              )}
                              onClick={() => setFormData({ ...formData, thumbnail: imageUrl })}
                            >
                              <Image
                                src={getImageUrl(imageUrl, { width: 300, height: 300, crop: 'fill' })}
                                alt={`Image ${index + 1}`}
                                fill
                                className="object-cover"
                              />

                              {/* Thumbnail Badge */}
                              {isThumbnail && (
                                <div className="absolute top-2 left-2 px-3 py-1.5 bg-sage-600 text-white text-xs font-bold rounded-lg shadow-lg flex items-center gap-1.5">
                                  <Check className="w-3 h-3" />
                                  {locale === 'ar' ? 'صورة رئيسية' : 'Thumbnail'}
                                </div>
                              )}

                              {/* Image Number */}
                              <div className="absolute top-2 right-2 w-7 h-7 bg-black/60 backdrop-blur-sm rounded-lg flex items-center justify-center">
                                <span className="text-xs text-white font-bold">{index + 1}</span>
                              </div>

                              {/* Delete Button */}
                              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    const newImages = (formData.images || []).filter((_, i) => i !== index);
                                    setFormData({
                                      ...formData,
                                      images: newImages,
                                      // Reset thumbnail if deleted image was thumbnail
                                      thumbnail: formData.thumbnail === imageUrl ? (newImages[0] || '') : formData.thumbnail
                                    });
                                  }}
                                  className="opacity-0 group-hover:opacity-100 transition-opacity p-2 bg-red-600 hover:bg-red-700 rounded-xl"
                                  title={locale === 'ar' ? 'حذف' : 'Delete'}
                                >
                                  <X className="w-5 h-5 text-white" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* Helper Text */}
                    {(formData.images?.length ?? 0) > 0 && !formData.thumbnail && (
                      <p className="text-sm text-yellow-400 flex items-center gap-2">
                        <ImageIcon className="w-4 h-4" />
                        {locale === 'ar'
                          ? 'اختر صورة رئيسية بالنقر عليها'
                          : 'Select a thumbnail by clicking on an image'}
                      </p>
                    )}
                  </div>

                  {/* Amenities */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-cream-50 mb-2">
                        {locale === 'ar' ? 'المرافق والخدمات' : 'Amenities & Services'}
                      </label>
                      <p className="text-sm text-cream-300 mb-3">
                        {locale === 'ar'
                          ? 'اكتب ميزة واضغط Enter أو الفاصلة لإضافتها'
                          : 'Type an amenity and press Enter or comma to add'}
                      </p>
                    </div>

                    {/* English Amenities */}
                    <div>
                      <label className="block text-xs font-semibold text-cream-200 mb-2">
                        {locale === 'ar' ? 'المرافق (English)' : 'Amenities (English)'}
                      </label>

                      {/* Tags Display */}
                      {formData.amenities?.en && formData.amenities.en.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-2">
                          {formData.amenities.en.map((amenity: string, index: number) => (
                            <span
                              key={index}
                              className="inline-flex items-center gap-2 px-3 py-1.5 bg-sage-600/20 border border-sage-500/30 text-cream-50 text-sm rounded-lg"
                            >
                              {amenity}
                              <button
                                type="button"
                                onClick={() => {
                                  const newAmenities = (formData.amenities?.en || []).filter((_: string, i: number) => i !== index);
                                  setFormData({
                                    ...formData,
                                    amenities: { en: newAmenities, ar: formData.amenities?.ar || [] }
                                  });
                                }}
                                className="hover:text-red-400 transition-colors"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Input */}
                      <input
                        type="text"
                        placeholder="WiFi, Air Conditioning, Parking..."
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ',') {
                            e.preventDefault();
                            const value = e.currentTarget.value.trim().replace(/,$/g, '');
                            if (value) {
                              const currentAmenities = formData.amenities?.en || [];
                              setFormData({
                                ...formData,
                                amenities: {
                                  en: [...currentAmenities, value],
                                  ar: formData.amenities?.ar || []
                                }
                              });
                              e.currentTarget.value = '';
                            }
                          }
                        }}
                        className="w-full px-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50 placeholder:text-cream-400"
                      />
                    </div>

                    {/* Arabic Amenities */}
                    <div>
                      <label className="block text-xs font-semibold text-cream-200 mb-2">
                        {locale === 'ar' ? 'المرافق (عربي)' : 'Amenities (Arabic)'}
                      </label>

                      {/* Tags Display */}
                      {formData.amenities?.ar && formData.amenities.ar.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-2">
                          {formData.amenities.ar.map((amenity: string, index: number) => (
                            <span
                              key={index}
                              className="inline-flex items-center gap-2 px-3 py-1.5 bg-sage-600/20 border border-sage-500/30 text-cream-50 text-sm rounded-lg"
                              dir="rtl"
                            >
                              {amenity}
                              <button
                                type="button"
                                onClick={() => {
                                  const newAmenities = (formData.amenities?.ar || []).filter((_: string, i: number) => i !== index);
                                  setFormData({
                                    ...formData,
                                    amenities: { en: formData.amenities?.en || [], ar: newAmenities }
                                  });
                                }}
                                className="hover:text-red-400 transition-colors"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Input */}
                      <input
                        type="text"
                        placeholder="واي فاي، تكييف هواء، موقف سيارات..."
                        dir="rtl"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ',') {
                            e.preventDefault();
                            const value = e.currentTarget.value.trim().replace(/،$/g, '').replace(/,$/g, '');
                            if (value) {
                              const currentAmenities = formData.amenities?.ar || [];
                              setFormData({
                                ...formData,
                                amenities: {
                                  en: formData.amenities?.en || [],
                                  ar: [...currentAmenities, value]
                                }
                              });
                              e.currentTarget.value = '';
                            }
                          }
                        }}
                        className="w-full px-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50 placeholder:text-cream-400"
                      />
                    </div>
                  </div>

                  {/* Operating Hours */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 mb-4">
                      <Clock className="w-5 h-5 text-sage-400" />
                      <h3 className="text-lg font-semibold text-cream-50">
                        {locale === 'ar' ? 'ساعات العمل' : 'Operating Hours'}
                      </h3>
                    </div>

                    {/* Quick Set All Days */}
                    <div className="p-4 bg-sage-900/20 border border-sage-500/30 rounded-xl space-y-3">
                      <p className="text-sm font-semibold text-sage-300 mb-3">
                        {locale === 'ar' ? 'تطبيق على جميع الأيام' : 'Apply to All Days'}
                      </p>

                      <div className="grid grid-cols-12 gap-3 items-center">
                        {/* Open Time */}
                        <div className="col-span-5 md:col-span-4">
                          <input
                            type="time"
                            id="quick-open"
                            defaultValue="09:00"
                            className="w-full px-3 py-2 bg-forest-800/50 border border-cream-200/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50 text-sm"
                          />
                        </div>

                        {/* Separator */}
                        <div className="col-span-2 md:col-span-1 text-center">
                          <span className="text-cream-400 text-sm">-</span>
                        </div>

                        {/* Close Time */}
                        <div className="col-span-5 md:col-span-4">
                          <input
                            type="time"
                            id="quick-close"
                            defaultValue="22:00"
                            className="w-full px-3 py-2 bg-forest-800/50 border border-cream-200/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50 text-sm"
                          />
                        </div>

                        {/* Apply Button */}
                        <div className="col-span-12 md:col-span-3">
                          <button
                            type="button"
                            onClick={() => {
                              const openInput = document.getElementById('quick-open') as HTMLInputElement;
                              const closeInput = document.getElementById('quick-close') as HTMLInputElement;
                              const openTime = openInput.value || '09:00';
                              const closeTime = closeInput.value || '22:00';

                              const newHours: any = {};
                              ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'].forEach(day => {
                                newHours[day] = { open: openTime, close: closeTime, closed: false };
                              });

                              setFormData({ ...formData, operatingHours: newHours });
                            }}
                            className="w-full px-3 py-2 bg-gradient-to-r from-sage-600 to-sage-700 hover:from-sage-700 hover:to-sage-800 text-white text-sm font-semibold rounded-lg transition-all shadow-lg hover:shadow-xl"
                          >
                            {locale === 'ar' ? 'تطبيق' : 'Apply'}
                          </button>
                        </div>
                      </div>

                      {/* Quick Presets */}
                      <div className="flex flex-wrap gap-2 pt-2 border-t border-sage-500/20">
                        <button
                          type="button"
                          onClick={() => {
                            const newHours: any = {};
                            ['monday', 'tuesday', 'wednesday', 'thursday', 'saturday', 'sunday'].forEach(day => {
                              newHours[day] = { open: '09:00', close: '22:00', closed: false };
                            });
                            newHours['friday'] = { open: '09:00', close: '22:00', closed: true };
                            setFormData({ ...formData, operatingHours: newHours });
                          }}
                          className="px-3 py-1.5 bg-forest-700/50 hover:bg-forest-600/50 text-cream-200 text-xs font-medium rounded-lg transition-all"
                        >
                          {locale === 'ar' ? 'إغلاق الجمعة' : 'Close Friday'}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            const newHours: any = {};
                            ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'].forEach(day => {
                              newHours[day] = { open: '00:00', close: '23:59', closed: false };
                            });
                            setFormData({ ...formData, operatingHours: newHours });
                          }}
                          className="px-3 py-1.5 bg-forest-700/50 hover:bg-forest-600/50 text-cream-200 text-xs font-medium rounded-lg transition-all"
                        >
                          {locale === 'ar' ? '24/7' : '24/7'}
                        </button>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'].map((day) => {
                        const dayLabels: Record<string, { en: string; ar: string }> = {
                          monday: { en: 'Monday', ar: 'الاثنين' },
                          tuesday: { en: 'Tuesday', ar: 'الثلاثاء' },
                          wednesday: { en: 'Wednesday', ar: 'الأربعاء' },
                          thursday: { en: 'Thursday', ar: 'الخميس' },
                          friday: { en: 'Friday', ar: 'الجمعة' },
                          saturday: { en: 'Saturday', ar: 'السبت' },
                          sunday: { en: 'Sunday', ar: 'الأحد' },
                        };

                        const dayData = formData.operatingHours[day] || { open: '09:00', close: '22:00', closed: false };

                        return (
                          <div key={day} className="grid grid-cols-12 gap-3 items-center p-3 bg-forest-800/30 rounded-xl border border-cream-200/10">
                            {/* Day Name */}
                            <div className="col-span-12 md:col-span-3">
                              <span className="text-sm font-semibold text-cream-50">
                                {dayLabels[day][locale as 'en' | 'ar']}
                              </span>
                            </div>

                            {/* Open Time */}
                            <div className="col-span-5 md:col-span-3">
                              <input
                                type="time"
                                value={dayData.open || '09:00'}
                                onChange={(e) => setFormData({
                                  ...formData,
                                  operatingHours: {
                                    ...formData.operatingHours,
                                    [day]: { ...dayData, open: e.target.value }
                                  }
                                })}
                                disabled={dayData.closed}
                                className="w-full px-3 py-2 bg-forest-800/50 border border-cream-200/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                              />
                            </div>

                            {/* Separator */}
                            <div className="col-span-2 md:col-span-1 text-center">
                              <span className="text-cream-400 text-sm">-</span>
                            </div>

                            {/* Close Time */}
                            <div className="col-span-5 md:col-span-3">
                              <input
                                type="time"
                                value={dayData.close || '22:00'}
                                onChange={(e) => setFormData({
                                  ...formData,
                                  operatingHours: {
                                    ...formData.operatingHours,
                                    [day]: { ...dayData, close: e.target.value }
                                  }
                                })}
                                disabled={dayData.closed}
                                className="w-full px-3 py-2 bg-forest-800/50 border border-cream-200/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                              />
                            </div>

                            {/* Closed Checkbox */}
                            <div className="col-span-12 md:col-span-2 flex items-center justify-end gap-2">
                              <input
                                type="checkbox"
                                id={`${day}-closed`}
                                checked={dayData.closed || false}
                                onChange={(e) => setFormData({
                                  ...formData,
                                  operatingHours: {
                                    ...formData.operatingHours,
                                    [day]: { ...dayData, closed: e.target.checked }
                                  }
                                })}
                                className="w-4 h-4 rounded border-cream-200/20 text-red-600 focus:ring-red-400 bg-forest-800/50"
                              />
                              <label htmlFor={`${day}-closed`} className="text-xs font-medium text-cream-300">
                                {locale === 'ar' ? 'مغلق' : 'Closed'}
                              </label>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Active Status */}
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="isActive"
                      checked={formData.isActive}
                      onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                      className="w-5 h-5 rounded border-cream-200/20 text-sage-600 focus:ring-sage-400 bg-forest-800/50"
                    />
                    <label htmlFor="isActive" className="text-sm font-semibold text-cream-50">
                      {locale === 'ar' ? 'نشط' : 'Active'}
                    </label>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 justify-end mt-8 pt-6 border-t border-cream-200/20">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={onClose}
                    className="bg-forest-700/50 hover:bg-forest-600/50 text-cream-50 border-cream-200/20"
                  >
                    {locale === 'ar' ? 'إلغاء' : 'Cancel'}
                  </Button>
                  <Button
                    type="submit"
                    isLoading={createFacility.isPending || updateFacility.isPending}
                    className="bg-gradient-to-r from-sage-600 to-sage-700 hover:from-sage-700 hover:to-sage-800"
                  >
                    <Check className="w-5 h-5 mr-2" />
                    {isEditing
                      ? (locale === 'ar' ? 'حفظ التغييرات' : 'Save Changes')
                      : (locale === 'ar' ? 'إضافة المرفق' : 'Add Facility')
                    }
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

export default function FacilitiesAdminPage() {
  return (
    <ProtectedRoute requiredRole="admin">
      <FacilitiesAdminContent />
    </ProtectedRoute>
  );
}
