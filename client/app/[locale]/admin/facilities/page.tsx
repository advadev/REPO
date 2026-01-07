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

const FACILITY_TYPES: FacilityType[] = ['padel', 'cafe', 'restaurant', 'gym', 'pool', 'other'];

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
      padel: { en: 'Padel', ar: 'بادل' },
      cafe: { en: 'Café', ar: 'مقهى' },
      restaurant: { en: 'Restaurant', ar: 'مطعم' },
      gym: { en: 'Gym', ar: 'صالة رياضية' },
      pool: { en: 'Pool', ar: 'حمام سباحة' },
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
                      src={facility.thumbnail || facility.images[0]}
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
    pricing: { en: '', ar: '' },
    operatingHours: {},
    amenities: {},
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
        pricing: facility.pricing || { en: '', ar: '' },
        operatingHours: facility.operatingHours || {},
        amenities: facility.amenities || {},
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
        pricing: { en: '', ar: '' },
        operatingHours: {},
        amenities: {},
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

                  {/* Image Upload */}
                  <ImageUpload
                    value={formData.images || []}
                    onChange={(value) => setFormData({ ...formData, images: Array.isArray(value) ? value : [value] })}
                    multiple
                    maxFiles={5}
                    folder="facilities"
                    label={locale === 'ar' ? 'الصور' : 'Images'}
                    description={locale === 'ar' ? 'قم بتحميل صور المرفق (حتى 5 صور)' : 'Upload facility images (up to 5 images)'}
                  />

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
