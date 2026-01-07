'use client';

import { use, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  MapPin,
  Clock,
  Phone,
  Mail,
  Edit,
  Image as ImageIcon,
  Save,
  X,
} from 'lucide-react';
import { AdminLayout, AdminPageWrapper, AdminCard } from '@/components/admin';
import { useAuth } from '@/lib/contexts/AuthContext';
import { useFacilities, useUpdateFacility } from '@/hooks';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import type { Facility } from '@/types';

export default function MyFacilitiesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  const { user } = useAuth();
  const { data: allFacilities = [], isLoading } = useFacilities();
  const updateFacility = useUpdateFacility();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editData, setEditData] = useState<Partial<Facility>>({});

  // Get user's assigned facilities
  const myFacilities = useMemo(() => {
    if (!user?.assignedFacilities) return [];
    return allFacilities.filter((facility) =>
      user.assignedFacilities?.some((af) =>
        typeof af === 'string' ? af === facility._id : af._id === facility._id
      )
    );
  }, [user, allFacilities]);

  const handleEdit = (facility: Facility) => {
    setEditingId(facility._id);
    setEditData({
      name: facility.name,
      description: facility.description,
      amenities: facility.amenities,
      operatingHours: facility.operatingHours,
      contactInfo: facility.contactInfo,
      location: facility.location,
    });
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditData({});
  };

  const handleSave = async (facilityId: string) => {
    try {
      await updateFacility.mutateAsync({
        id: facilityId,
        data: editData,
      });
      toast.success(
        locale === 'ar' ? 'تم تحديث المرفق بنجاح' : 'Facility updated successfully'
      );
      setEditingId(null);
      setEditData({});
    } catch (error: any) {
      toast.error(
        error.message || (locale === 'ar' ? 'فشل تحديث المرفق' : 'Failed to update facility')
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

  if (isLoading) {
    return (
      <AdminLayout>
        <AdminPageWrapper
          title={locale === 'ar' ? 'مرافقي' : 'My Facilities'}
          description={locale === 'ar' ? 'إدارة المرافق المخصصة لي' : 'Manage my assigned facilities'}
          icon={<Building2 className="w-7 h-7 text-white" />}
        >
          <div className="text-center py-12">
            <div className="inline-block w-12 h-12 border-4 border-cream-200/20 border-t-sage-400 rounded-full animate-spin mb-4" />
            <p className="text-cream-200">{locale === 'ar' ? 'جاري التحميل...' : 'Loading...'}</p>
          </div>
        </AdminPageWrapper>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <AdminPageWrapper
        title={locale === 'ar' ? 'مرافقي' : 'My Facilities'}
        description={
          locale === 'ar'
            ? 'إدارة المرافق المخصصة لي'
            : 'Manage my assigned facilities'
        }
        icon={<Building2 className="w-7 h-7 text-white" />}
      >
        {myFacilities.length === 0 ? (
          <AdminCard delay={0.1}>
            <div className="text-center py-12">
              <Building2 className="w-16 h-16 text-cream-400/50 mx-auto mb-4" />
              <p className="text-cream-200 text-lg mb-2">
                {locale === 'ar' ? 'لا توجد مرافق مخصصة' : 'No assigned facilities'}
              </p>
              <p className="text-cream-300 text-sm">
                {locale === 'ar'
                  ? 'يرجى الاتصال بالمسؤول لتعيين المرافق'
                  : 'Please contact the administrator to assign facilities'}
              </p>
            </div>
          </AdminCard>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {myFacilities.map((facility, index) => {
              const isEditing = editingId === facility._id;

              return (
                <motion.div
                  key={facility._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <AdminCard>
                    {/* Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-start gap-4">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sage-500 to-sage-600 flex items-center justify-center flex-shrink-0">
                          <Building2 className="w-8 h-8 text-white" />
                        </div>
                        <div>
                          <h3 className="font-display text-2xl font-bold text-cream-50 mb-1">
                            {locale === 'ar' ? facility.name.ar : facility.name.en}
                          </h3>
                          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-sage-500/20 text-sage-300 capitalize">
                            {facility.type}
                          </span>
                        </div>
                      </div>

                      {!isEditing && (
                        <button
                          onClick={() => handleEdit(facility)}
                          className="px-4 py-2 rounded-xl bg-gradient-to-r from-sage-600 to-sage-500 text-white font-semibold hover:shadow-lg hover:shadow-sage-500/20 transition-all flex items-center gap-2"
                        >
                          <Edit className="w-4 h-4" />
                          {locale === 'ar' ? 'تعديل' : 'Edit'}
                        </button>
                      )}
                    </div>

                    {/* Content */}
                    <div className="space-y-6">
                      {/* Description */}
                      <div>
                        <label className="block text-sm font-semibold text-sage-300 mb-2">
                          {locale === 'ar' ? 'الوصف' : 'Description'}
                        </label>
                        {isEditing ? (
                          <>
                            <textarea
                              value={editData.description?.en || ''}
                              onChange={(e) => handleInputChange('description', e.target.value, 'en')}
                              placeholder="English description"
                              className="w-full px-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 placeholder-cream-400 focus:border-sage-500/50 focus:outline-none transition-colors mb-3"
                              rows={3}
                            />
                            <textarea
                              value={editData.description?.ar || ''}
                              onChange={(e) => handleInputChange('description', e.target.value, 'ar')}
                              placeholder="الوصف بالعربية"
                              className="w-full px-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 placeholder-cream-400 focus:border-sage-500/50 focus:outline-none transition-colors"
                              rows={3}
                              dir="rtl"
                            />
                          </>
                        ) : (
                          <p className="text-cream-200">
                            {locale === 'ar' ? facility.description.ar : facility.description.en}
                          </p>
                        )}
                      </div>

                      {/* Contact Info */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold text-sage-300 mb-2 flex items-center gap-2">
                            <Phone className="w-4 h-4" />
                            {locale === 'ar' ? 'الهاتف' : 'Phone'}
                          </label>
                          {isEditing ? (
                            <input
                              type="tel"
                              value={editData.contactInfo?.phone || ''}
                              onChange={(e) => handleInputChange('contactInfo', e.target.value, 'phone')}
                              className="w-full px-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 focus:border-sage-500/50 focus:outline-none transition-colors"
                              placeholder="+963 XXX XXX XXX"
                            />
                          ) : (
                            <p className="text-cream-200">{facility.contactInfo?.phone || '-'}</p>
                          )}
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-sage-300 mb-2 flex items-center gap-2">
                            <Mail className="w-4 h-4" />
                            {locale === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                          </label>
                          {isEditing ? (
                            <input
                              type="email"
                              value={editData.contactInfo?.email || ''}
                              onChange={(e) => handleInputChange('contactInfo', e.target.value, 'email')}
                              className="w-full px-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 focus:border-sage-500/50 focus:outline-none transition-colors"
                              placeholder="email@example.com"
                            />
                          ) : (
                            <p className="text-cream-200">{facility.contactInfo?.email || '-'}</p>
                          )}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      {isEditing && (
                        <div className="flex gap-3 pt-4 border-t border-cream-200/10">
                          <button
                            onClick={() => handleSave(facility._id)}
                            disabled={updateFacility.isPending}
                            className="flex-1 px-6 py-3 rounded-2xl bg-gradient-to-r from-sage-600 to-sage-500 text-white font-semibold hover:shadow-lg hover:shadow-sage-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                          >
                            <Save className="w-5 h-5" />
                            {updateFacility.isPending
                              ? (locale === 'ar' ? 'جاري الحفظ...' : 'Saving...')
                              : (locale === 'ar' ? 'حفظ التغييرات' : 'Save Changes')
                            }
                          </button>
                          <button
                            onClick={handleCancel}
                            disabled={updateFacility.isPending}
                            className="px-6 py-3 rounded-2xl bg-forest-700/50 text-cream-200 hover:bg-forest-700 font-semibold transition-all flex items-center gap-2 disabled:opacity-50"
                          >
                            <X className="w-5 h-5" />
                            {locale === 'ar' ? 'إلغاء' : 'Cancel'}
                          </button>
                        </div>
                      )}
                    </div>
                  </AdminCard>
                </motion.div>
              );
            })}
          </div>
        )}
      </AdminPageWrapper>
    </AdminLayout>
  );
}
