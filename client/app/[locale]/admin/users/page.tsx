'use client';

import { useState, useEffect } from 'react';
import { ProtectedRoute } from '@/components/auth';
import { useLocale } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  Plus,
  Search,
  Edit2,
  Trash2,
  ShieldCheck,
  UserCog,
  ArrowLeft,
  X,
  Check,
  Mail,
  Phone,
  Building2,
  Calendar,
  Eye,
  EyeOff,
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { AdminLayout, AdminPageWrapper, AdminStatCard, AdminCard } from '@/components/admin';
import { useUsers, useCreateUser, useUpdateUser, useDeleteUser, useFacilities } from '@/hooks';
import { User, UserFormData } from '@/types';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

function UsersAdminContent() {
  const locale = useLocale();
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | 'admin' | 'staff'>('all');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<User | null>(null);

  // Fetch users
  const { data: users = [], isLoading, refetch } = useUsers();

  // Mutations
  const createUser = useCreateUser();
  const updateUser = useUpdateUser();
  const deleteUser = useDeleteUser();

  // Filter users locally
  const filteredUsers = users.filter((user) => {
    const matchesSearch = searchQuery
      ? user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.lastName.toLowerCase().includes(searchQuery.toLowerCase())
      : true;

    const matchesRole = roleFilter === 'all' || user.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  const handleOpenForm = (user?: User) => {
    setEditingUser(user || null);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingUser(null);
  };

  const handleDelete = async (user: User) => {
    try {
      await deleteUser.mutateAsync(user._id);
      toast.success(locale === 'ar' ? 'تم حذف المستخدم بنجاح' : 'User deleted successfully');
      setDeleteConfirm(null);
      refetch();
    } catch (error: any) {
      toast.error(error.message || (locale === 'ar' ? 'فشل حذف المستخدم' : 'Failed to delete user'));
    }
  };

  const stats = {
    total: users.length,
    admins: users.filter(u => u.role === 'admin').length,
    staff: users.filter(u => u.role === 'staff').length,
    active: users.filter(u => u.isActive).length,
  };

  return (
    <AdminLayout>
      <AdminPageWrapper
        title={locale === 'ar' ? 'إدارة المستخدمين' : 'User Management'}
        description={locale === 'ar' ? 'إدارة المستخدمين والصلاحيات' : 'Manage users and permissions'}
        icon={<Users className="w-7 h-7 text-white" />}
      >
      <div className="space-y-6">
        {/* Action Button */}
        <div className="flex justify-end">
          <Button
            onClick={() => handleOpenForm()}
            className="bg-gradient-to-r from-sage-500 to-sage-600 hover:from-sage-600 hover:to-sage-700 text-white shadow-lg hover:shadow-sage-500/50 transition-all duration-300"
          >
            <Plus className="w-5 h-5 mr-2" />
            {locale === 'ar' ? 'إضافة مستخدم' : 'Add User'}
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <AdminStatCard
            title={locale === 'ar' ? 'إجمالي المستخدمين' : 'Total Users'}
            value={stats.total}
            icon={Users}
            gradient="blue"
            delay={0}
          />
          <AdminStatCard
            title={locale === 'ar' ? 'المدراء' : 'Admins'}
            value={stats.admins}
            icon={ShieldCheck}
            gradient="green"
            delay={0.1}
          />
          <AdminStatCard
            title={locale === 'ar' ? 'الموظفين' : 'Staff'}
            value={stats.staff}
            icon={UserCog}
            gradient="purple"
            delay={0.2}
          />
          <AdminStatCard
            title={locale === 'ar' ? 'النشطين' : 'Active'}
            value={stats.active}
            icon={Check}
            gradient="orange"
            delay={0.3}
          />
        </div>

        {/* Search and Filters */}
        <AdminCard delay={0.4}>
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cream-400" />
              <input
                type="text"
                placeholder={locale === 'ar' ? 'بحث عن المستخدمين...' : 'Search users...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50 placeholder:text-cream-400"
              />
            </div>

            {/* Role Filter */}
            <div className="flex gap-2">
              {(['all', 'admin', 'staff'] as const).map((role) => (
                <button
                  key={role}
                  onClick={() => setRoleFilter(role)}
                  className={cn(
                    'px-4 py-2 rounded-full font-semibold whitespace-nowrap transition-all',
                    roleFilter === role
                      ? 'bg-gradient-to-r from-sage-500 to-sage-600 text-white shadow-lg'
                      : 'bg-forest-700/50 text-cream-200 hover:bg-forest-700'
                  )}
                >
                  {role === 'all'
                    ? (locale === 'ar' ? 'الكل' : 'All')
                    : role === 'admin'
                    ? (locale === 'ar' ? 'مدراء' : 'Admins')
                    : (locale === 'ar' ? 'موظفين' : 'Staff')
                  }
                </button>
              ))}
            </div>
          </div>
        </AdminCard>

        {/* Users Table */}
        {isLoading ? (
          <AdminCard delay={0.5}>
            <div className="text-center py-20">
              <div className="inline-block w-12 h-12 border-4 border-sage-200/30 border-t-sage-400 rounded-full animate-spin mb-4" />
              <p className="text-cream-200">{locale === 'ar' ? 'جاري التحميل...' : 'Loading...'}</p>
            </div>
          </AdminCard>
        ) : filteredUsers.length === 0 ? (
          <AdminCard delay={0.5}>
            <div className="text-center py-20">
              <Users className="w-16 h-16 text-cream-400/50 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-cream-50 mb-2">
                {locale === 'ar' ? 'لا يوجد مستخدمين' : 'No Users'}
              </h3>
              <p className="text-cream-200 mb-6">
                {locale === 'ar' ? 'ابدأ بإضافة مستخدم جديد' : 'Start by adding a new user'}
              </p>
              <Button
                onClick={() => handleOpenForm()}
                className="bg-gradient-to-r from-sage-500 to-sage-600 hover:from-sage-600 hover:to-sage-700 text-white"
              >
                <Plus className="w-5 h-5 mr-2" />
                {locale === 'ar' ? 'إضافة مستخدم' : 'Add User'}
              </Button>
            </div>
          </AdminCard>
        ) : (
          <AdminCard delay={0.5}>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-cream-200/20">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-cream-50">
                      {locale === 'ar' ? 'المستخدم' : 'User'}
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-cream-50">
                      {locale === 'ar' ? 'الدور' : 'Role'}
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-cream-50">
                      {locale === 'ar' ? 'المرافق المخصصة' : 'Assigned Facilities'}
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-cream-50">
                      {locale === 'ar' ? 'الحالة' : 'Status'}
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-cream-50">
                      {locale === 'ar' ? 'تاريخ الإنشاء' : 'Created'}
                    </th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-cream-50">
                      {locale === 'ar' ? 'الإجراءات' : 'Actions'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-cream-200/10">
                  {filteredUsers.map((user, index) => (
                    <motion.tr
                      key={user._id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-forest-800/50 transition-colors"
                    >
                      {/* User Info */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sage-500 to-sage-600 flex items-center justify-center text-white font-semibold shadow-lg">
                            {user.firstName.charAt(0)}{user.lastName.charAt(0)}
                          </div>
                          <div>
                            <p className="font-semibold text-cream-50">
                              {user.firstName} {user.lastName}
                            </p>
                            <div className="flex items-center gap-2 text-sm text-cream-200">
                              <Mail className="w-3 h-3" />
                              {user.email}
                            </div>
                            {user.phone && (
                              <div className="flex items-center gap-2 text-sm text-cream-200">
                                <Phone className="w-3 h-3" />
                                {user.phone}
                              </div>
                            )}
                          </div>
                        </div>
                      </td>

                      {/* Role */}
                      <td className="px-6 py-4">
                        <span className={cn(
                          'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold',
                          user.role === 'admin'
                            ? 'bg-purple-500/20 text-purple-300 border border-purple-400/30'
                            : 'bg-green-500/20 text-green-300 border border-green-400/30'
                        )}>
                          {user.role === 'admin' ? (
                            <ShieldCheck className="w-3 h-3" />
                          ) : (
                            <UserCog className="w-3 h-3" />
                          )}
                          {user.role === 'admin'
                            ? (locale === 'ar' ? 'مدير' : 'Admin')
                            : (locale === 'ar' ? 'موظف' : 'Staff')
                          }
                        </span>
                      </td>

                      {/* Assigned Facilities */}
                      <td className="px-6 py-4">
                        {user.role === 'staff' && user.assignedFacilities && user.assignedFacilities.length > 0 ? (
                          <div className="flex flex-wrap gap-1">
                            {user.assignedFacilities.slice(0, 2).map((facility, idx) => (
                              <span
                                key={idx}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-sage-500/20 text-sage-300 border border-sage-400/30"
                              >
                                <Building2 className="w-3 h-3" />
                                {typeof facility === 'string'
                                  ? facility.slice(0, 8) + '...'
                                  : locale === 'ar'
                                  ? facility.name?.ar || '—'
                                  : facility.name?.en || '—'
                                }
                              </span>
                            ))}
                            {user.assignedFacilities.length > 2 && (
                              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-forest-700/50 text-cream-300">
                                +{user.assignedFacilities.length - 2}
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="text-cream-400 text-sm">
                            {user.role === 'admin'
                              ? (locale === 'ar' ? 'كل المرافق' : 'All facilities')
                              : (locale === 'ar' ? 'غير محدد' : 'None')
                            }
                          </span>
                        )}
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">
                        <span className={cn(
                          'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold',
                          user.isActive
                            ? 'bg-green-500/20 text-green-300 border border-green-400/30'
                            : 'bg-gray-500/20 text-gray-300 border border-gray-400/30'
                        )}>
                          <div className={cn(
                            'w-2 h-2 rounded-full',
                            user.isActive ? 'bg-green-400' : 'bg-gray-400'
                          )} />
                          {user.isActive
                            ? (locale === 'ar' ? 'نشط' : 'Active')
                            : (locale === 'ar' ? 'غير نشط' : 'Inactive')
                          }
                        </span>
                      </td>

                      {/* Created Date */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-sm text-cream-200">
                          <Calendar className="w-4 h-4" />
                          {format(new Date(user.createdAt), 'MMM dd, yyyy')}
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            size="sm"
                            onClick={() => handleOpenForm(user)}
                            className="bg-gradient-to-r from-sage-500 to-sage-600 hover:from-sage-600 hover:to-sage-700 text-white"
                          >
                            <Edit2 className="w-4 h-4 mr-1" />
                            {locale === 'ar' ? 'تعديل' : 'Edit'}
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => setDeleteConfirm(user)}
                            className="bg-forest-700/50 hover:bg-red-600 text-cream-100 hover:text-white transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AdminCard>
        )}
      </div>

      {/* Form Modal */}
      <UserFormModal
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        user={editingUser}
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
            ? `هل أنت متأكد من حذف "${deleteConfirm?.firstName} ${deleteConfirm?.lastName}"؟ هذا الإجراء لا يمكن التراجع عنه.`
            : `Are you sure you want to delete "${deleteConfirm?.firstName} ${deleteConfirm?.lastName}"? This action cannot be undone.`
        }
        confirmText={locale === 'ar' ? 'حذف' : 'Delete'}
        cancelText={locale === 'ar' ? 'إلغاء' : 'Cancel'}
        isLoading={deleteUser.isPending}
        variant="danger"
      />
      </AdminPageWrapper>
    </AdminLayout>
  );
}

// User Form Modal Component
function UserFormModal({
  isOpen,
  onClose,
  user,
  locale,
  onSuccess,
}: {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  locale: string;
  onSuccess: () => void;
}) {
  const isEditing = !!user;
  const createUser = useCreateUser();
  const updateUser = useUpdateUser();
  const { data: facilities = [] } = useFacilities();
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState<UserFormData>({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    phone: '',
    role: 'staff',
    assignedFacilities: [],
    isActive: true,
  });

  // Update form data when user changes
  useEffect(() => {
    if (user) {
      // Extract facility IDs from assigned facilities
      const facilityIds = user.assignedFacilities
        ? user.assignedFacilities.map(f => typeof f === 'string' ? f : f._id)
        : [];

      setFormData({
        email: user.email || '',
        password: '',
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        phone: user.phone || '',
        role: user.role || 'staff',
        assignedFacilities: facilityIds,
        isActive: user.isActive ?? true,
      });
    } else {
      // Reset for new user
      setFormData({
        email: '',
        password: '',
        firstName: '',
        lastName: '',
        phone: '',
        role: 'staff',
        assignedFacilities: [],
        isActive: true,
      });
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (isEditing) {
        // Don't send password if not changing it
        const updateData: any = { ...formData };
        if (!formData.password) {
          delete updateData.password;
        }

        await updateUser.mutateAsync({
          id: user._id,
          data: updateData,
        });
        toast.success(locale === 'ar' ? 'تم تحديث المستخدم بنجاح' : 'User updated successfully');
      } else {
        if (!formData.password) {
          toast.error(locale === 'ar' ? 'كلمة المرور مطلوبة' : 'Password is required');
          return;
        }
        await createUser.mutateAsync(formData);
        toast.success(locale === 'ar' ? 'تم إضافة المستخدم بنجاح' : 'User created successfully');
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
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 flex items-center justify-center z-50 px-4 py-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="glass-dark rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col border border-cream-200/20"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-cream-200/20">
                <h2 className="font-display text-2xl font-bold text-cream-50">
                  {isEditing
                    ? (locale === 'ar' ? 'تعديل المستخدم' : 'Edit User')
                    : (locale === 'ar' ? 'إضافة مستخدم جديد' : 'Add New User')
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
                  {/* Names */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-cream-50 mb-2">
                        {locale === 'ar' ? 'الاسم الأول' : 'First Name'} *
                      </label>
                      <input
                        type="text"
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        required
                        className="w-full px-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50 placeholder:text-cream-400"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-cream-50 mb-2">
                        {locale === 'ar' ? 'اسم العائلة' : 'Last Name'} *
                      </label>
                      <input
                        type="text"
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        required
                        className="w-full px-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50 placeholder:text-cream-400"
                      />
                    </div>
                  </div>

                  {/* Email and Phone */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-cream-50 mb-2">
                        {locale === 'ar' ? 'البريد الإلكتروني' : 'Email'} *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        disabled={isEditing}
                        className="w-full px-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50 placeholder:text-cream-400 disabled:opacity-50 disabled:cursor-not-allowed"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-cream-50 mb-2">
                        {locale === 'ar' ? 'رقم الهاتف' : 'Phone'}
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50 placeholder:text-cream-400"
                      />
                    </div>
                  </div>

                  {/* Password and Role */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-cream-50 mb-2">
                        {locale === 'ar' ? 'كلمة المرور' : 'Password'} {!isEditing && '*'}
                      </label>
                      <div className="relative">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={formData.password}
                          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                          required={!isEditing}
                          placeholder={isEditing ? (locale === 'ar' ? 'اتركه فارغاً لعدم التغيير' : 'Leave blank to keep unchanged') : ''}
                          className="w-full px-4 py-3 pr-12 bg-forest-800/50 border border-cream-200/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50 placeholder:text-cream-400"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-cream-400 hover:text-cream-200"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-cream-50 mb-2">
                        {locale === 'ar' ? 'الدور' : 'Role'} *
                      </label>
                      <select
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value as 'admin' | 'staff' })}
                        required
                        className="w-full px-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50"
                      >
                        <option value="staff">{locale === 'ar' ? 'موظف' : 'Staff'}</option>
                        <option value="admin">{locale === 'ar' ? 'مدير' : 'Admin'}</option>
                      </select>
                    </div>
                  </div>

                  {/* Assigned Facilities (Staff Only) */}
                  {formData.role === 'staff' && (
                    <div>
                      <label className="block text-sm font-semibold text-cream-50 mb-3">
                        <Building2 className="w-4 h-4 inline mr-2" />
                        {locale === 'ar' ? 'المرافق المخصصة' : 'Assigned Facilities'} *
                      </label>
                      {facilities.length === 0 ? (
                        <p className="text-cream-400 text-sm">
                          {locale === 'ar' ? 'لا توجد مرافق متاحة' : 'No facilities available'}
                        </p>
                      ) : (
                        <div className="p-4 bg-forest-800/50 border border-cream-200/20 rounded-2xl space-y-2 max-h-60 overflow-y-auto">
                          {facilities.map((facility) => {
                            const isSelected = formData.assignedFacilities?.includes(facility._id) || false;
                            return (
                              <label
                                key={facility._id}
                                className={cn(
                                  'flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all',
                                  isSelected
                                    ? 'bg-sage-500/20 border border-sage-400/30'
                                    : 'hover:bg-forest-700/50'
                                )}
                              >
                                <input
                                  type="checkbox"
                                  checked={isSelected}
                                  onChange={(e) => {
                                    const newFacilities = e.target.checked
                                      ? [...(formData.assignedFacilities || []), facility._id]
                                      : formData.assignedFacilities?.filter(id => id !== facility._id) || [];
                                    setFormData({ ...formData, assignedFacilities: newFacilities });
                                  }}
                                  className="w-4 h-4 rounded border-cream-200/30 text-sage-500 focus:ring-sage-400 bg-forest-800/50"
                                />
                                <Building2 className="w-4 h-4 text-sage-400" />
                                <span className="text-cream-100 font-medium">
                                  {locale === 'ar' ? facility.name.ar : facility.name.en}
                                </span>
                                <span className="ml-auto text-xs text-cream-400 capitalize">
                                  {facility.type}
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      )}
                      {formData.assignedFacilities && formData.assignedFacilities.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {formData.assignedFacilities.map((facilityId) => {
                            const facility = facilities.find(f => f._id === facilityId);
                            if (!facility) return null;
                            return (
                              <span
                                key={facilityId}
                                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sage-500/20 text-sage-300 border border-sage-400/30"
                              >
                                <Building2 className="w-3 h-3" />
                                {locale === 'ar' ? facility.name.ar : facility.name.en}
                              </span>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Active Status */}
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="isActive"
                      checked={formData.isActive}
                      onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                      className="w-5 h-5 rounded border-cream-200/30 text-sage-500 focus:ring-sage-400 bg-forest-800/50"
                    />
                    <label htmlFor="isActive" className="text-sm font-semibold text-cream-50">
                      {locale === 'ar' ? 'نشط' : 'Active'}
                    </label>
                  </div>

                  {!isEditing && (
                    <div className="p-4 bg-blue-500/20 border border-blue-400/30 rounded-2xl">
                      <p className="text-sm text-blue-300">
                        {locale === 'ar'
                          ? 'سيتم إرسال بريد إلكتروني للمستخدم مع تفاصيل الحساب.'
                          : 'User will receive an email with account details.'}
                      </p>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 justify-end mt-8 pt-6 border-t border-cream-200/20">
                  <Button
                    type="button"
                    onClick={onClose}
                    className="bg-forest-700/50 hover:bg-forest-700 text-cream-100"
                  >
                    {locale === 'ar' ? 'إلغاء' : 'Cancel'}
                  </Button>
                  <Button
                    type="submit"
                    isLoading={createUser.isPending || updateUser.isPending}
                    className="bg-gradient-to-r from-sage-500 to-sage-600 hover:from-sage-600 hover:to-sage-700 text-white shadow-lg hover:shadow-sage-500/50 transition-all duration-300"
                  >
                    <Check className="w-5 h-5 mr-2" />
                    {isEditing
                      ? (locale === 'ar' ? 'حفظ التغييرات' : 'Save Changes')
                      : (locale === 'ar' ? 'إضافة المستخدم' : 'Add User')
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

export default function UsersAdminPage() {
  return (
    <ProtectedRoute requiredRole="admin">
      <UsersAdminContent />
    </ProtectedRoute>
  );
}
