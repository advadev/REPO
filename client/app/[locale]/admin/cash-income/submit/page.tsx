'use client';

import { useState, use } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Building2, Calendar, Save, AlertCircle } from 'lucide-react';
import { AdminLayout, AdminPageWrapper, AdminCard } from '@/components/admin';
import { useCreateCashIncome, useFacilities } from '@/hooks';
import { useAuth } from '@/lib/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';
import type { DailyCashIncomeFormData } from '@/types';

export default function SubmitCashIncomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  const router = useRouter();
  const { user } = useAuth();
  const { data: allFacilities = [] } = useFacilities();
  const createMutation = useCreateCashIncome();

  // Filter facilities based on user role and assignments
  const facilities = user?.role === 'admin'
    ? allFacilities
    : allFacilities.filter((f) =>
        user?.assignedFacilities?.some((af) =>
          typeof af === 'string' ? af === f._id : af._id === f._id
        )
      );

  // Auto-select facility if staff has only one assigned
  const defaultFacility =
    user?.role === 'staff' && user?.assignedFacilities?.length === 1
      ? typeof user.assignedFacilities[0] === 'string'
        ? user.assignedFacilities[0]
        : user.assignedFacilities[0]._id
      : '';

  const [formData, setFormData] = useState<DailyCashIncomeFormData>({
    facility: defaultFacility,
    date: format(new Date(), 'yyyy-MM-dd'),
    amount: {
      usd: 0,
      syp: 0,
    },
    notes: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.facility) {
      toast.error(locale === 'ar' ? 'يرجى اختيار المرفق' : 'Please select a facility');
      return;
    }

    if (formData.amount.usd === 0 && formData.amount.syp === 0) {
      toast.error(locale === 'ar' ? 'يرجى إدخال المبلغ' : 'Please enter an amount');
      return;
    }

    try {
      await createMutation.mutateAsync(formData);
      toast.success(locale === 'ar' ? 'تم تسجيل الإيرادات بنجاح' : 'Cash income recorded successfully');

      // Reset form
      setFormData({
        facility: defaultFacility,
        date: format(new Date(), 'yyyy-MM-dd'),
        amount: { usd: 0, syp: 0 },
        notes: '',
      });

      // Redirect to cash income page after 1 second
      setTimeout(() => {
        router.push(`/${locale}/admin/cash-income`);
      }, 1000);
    } catch (error: any) {
      toast.error(error.message || (locale === 'ar' ? 'فشل تسجيل الإيرادات' : 'Failed to record income'));
    }
  };

  return (
    <AdminLayout>
      <AdminPageWrapper
        title={locale === 'ar' ? 'تسجيل الإيرادات اليومية' : 'Submit Daily Cash Income'}
        description={
          locale === 'ar'
            ? 'قم بتسجيل الإيرادات النقدية اليومية للمرفق'
            : 'Record daily cash income for your facility'
        }
        icon={<DollarSign className="w-7 h-7 text-white" />}
      >
        <div className="max-w-3xl mx-auto">
          <AdminCard delay={0.1}>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Information Alert */}
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-blue-500/10 border border-blue-400/30">
                <AlertCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-blue-200 text-sm font-semibold mb-1">
                    {locale === 'ar' ? 'ملاحظة هامة' : 'Important Note'}
                  </p>
                  <p className="text-blue-300 text-sm">
                    {locale === 'ar'
                      ? 'يمكنك تسجيل إيرادات واحدة فقط لكل مرفق في اليوم الواحد. إذا كنت بحاجة لتحديث السجل، يرجى الاتصال بالمسؤول.'
                      : 'You can only record one income entry per facility per day. If you need to update a record, please contact an administrator.'}
                  </p>
                </div>
              </div>

              {/* Facility Selection */}
              <div>
                <label className="block text-sm font-semibold text-cream-50 mb-2">
                  <Building2 className="w-4 h-4 inline mr-2" />
                  {locale === 'ar' ? 'المرفق' : 'Facility'} *
                </label>
                <select
                  value={formData.facility}
                  onChange={(e) => setFormData({ ...formData, facility: e.target.value })}
                  required
                  disabled={user?.role === 'staff' && user?.assignedFacilities?.length === 1}
                  className="w-full px-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 focus:border-sage-500/50 focus:outline-none transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <option value="">{locale === 'ar' ? 'اختر المرفق' : 'Select Facility'}</option>
                  {facilities.map((facility) => (
                    <option key={facility._id} value={facility._id}>
                      {locale === 'ar' ? facility.name.ar : facility.name.en}
                    </option>
                  ))}
                </select>
                {user?.role === 'staff' && user?.assignedFacilities?.length === 1 && (
                  <p className="text-cream-400 text-xs mt-1">
                    {locale === 'ar' ? 'أنت مخصص لهذا المرفق' : 'You are assigned to this facility'}
                  </p>
                )}
                {user?.role === 'staff' && user?.assignedFacilities && user.assignedFacilities.length > 1 && (
                  <p className="text-cream-400 text-xs mt-1">
                    {locale === 'ar'
                      ? `يمكنك تسجيل الإيرادات لـ ${user.assignedFacilities.length} مرافق`
                      : `You can submit income for ${user.assignedFacilities.length} facilities`}
                  </p>
                )}
              </div>

              {/* Date */}
              <div>
                <label className="block text-sm font-semibold text-cream-50 mb-2">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  {locale === 'ar' ? 'التاريخ' : 'Date'} *
                </label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  required
                  max={format(new Date(), 'yyyy-MM-dd')}
                  className="w-full px-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 focus:border-sage-500/50 focus:outline-none transition-colors"
                />
              </div>

              {/* Amount USD */}
              <div>
                <label className="block text-sm font-semibold text-cream-50 mb-2">
                  <DollarSign className="w-4 h-4 inline mr-2" />
                  {locale === 'ar' ? 'المبلغ (دولار أمريكي)' : 'Amount (USD)'} *
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.amount.usd}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      amount: { ...formData.amount, usd: parseFloat(e.target.value) || 0 },
                    })
                  }
                  required
                  placeholder="0.00"
                  className="w-full px-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 focus:border-sage-500/50 focus:outline-none transition-colors placeholder:text-cream-400"
                />
              </div>

              {/* Amount SYP */}
              <div>
                <label className="block text-sm font-semibold text-cream-50 mb-2">
                  <DollarSign className="w-4 h-4 inline mr-2" />
                  {locale === 'ar' ? 'المبلغ (ليرة سورية)' : 'Amount (Syrian Pound)'} *
                </label>
                <input
                  type="number"
                  step="1"
                  min="0"
                  value={formData.amount.syp}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      amount: { ...formData.amount, syp: parseFloat(e.target.value) || 0 },
                    })
                  }
                  required
                  placeholder="0"
                  className="w-full px-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 focus:border-sage-500/50 focus:outline-none transition-colors placeholder:text-cream-400"
                />
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-semibold text-cream-50 mb-2">
                  {locale === 'ar' ? 'ملاحظات (اختياري)' : 'Notes (Optional)'}
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows={4}
                  maxLength={500}
                  placeholder={locale === 'ar' ? 'أضف أي ملاحظات إضافية...' : 'Add any additional notes...'}
                  className="w-full px-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 focus:border-sage-500/50 focus:outline-none transition-colors resize-none placeholder:text-cream-400"
                />
                <p className="text-cream-400 text-xs mt-1">
                  {formData.notes?.length || 0}/500
                </p>
              </div>

              {/* Summary */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-sage-500/20 to-sage-600/20 border border-sage-400/30">
                <h3 className="font-display text-lg font-bold text-cream-50 mb-3">
                  {locale === 'ar' ? 'ملخص' : 'Summary'}
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-cream-200">{locale === 'ar' ? 'دولار أمريكي:' : 'USD:'}</span>
                    <span className="text-cream-50 font-bold">${formData.amount.usd.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-cream-200">{locale === 'ar' ? 'ليرة سورية:' : 'SYP:'}</span>
                    <span className="text-cream-50 font-bold">
                      {formData.amount.syp.toLocaleString()} ل.س
                    </span>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex items-center gap-3 pt-4">
                <Button
                  type="submit"
                  isLoading={createMutation.isPending}
                  className="flex-1 bg-gradient-to-r from-sage-600 to-sage-500 hover:from-sage-700 hover:to-sage-600 text-white font-semibold"
                >
                  <Save className="w-5 h-5 mr-2" />
                  {locale === 'ar' ? 'حفظ الإيرادات' : 'Submit Income'}
                </Button>
                <Button
                  type="button"
                  onClick={() => router.back()}
                  className="bg-forest-700/50 hover:bg-forest-700"
                >
                  {locale === 'ar' ? 'إلغاء' : 'Cancel'}
                </Button>
              </div>
            </form>
          </AdminCard>
        </div>
      </AdminPageWrapper>
    </AdminLayout>
  );
}
