'use client';

import { useState, useEffect } from 'react';
import { ProtectedRoute } from '@/components/auth';
import { useLocale } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Plus,
  Search,
  Edit2,
  Trash2,
  Users,
  MapPin,
  DollarSign,
  Clock,
  Image as ImageIcon,
  X,
  Check,
} from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { ImageUpload } from '@/components/ui/ImageUpload';
import { AdminLayout, AdminPageWrapper, AdminStatCard, AdminCard } from '@/components/admin';
import { useEvents, useCreateEvent, useUpdateEvent, useDeleteEvent } from '@/hooks';
import { Event, EventFormData } from '@/types';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

function EventsAdminContent() {
  const locale = useLocale();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'upcoming' | 'past'>('all');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<Event | null>(null);

  // Fetch events
  const { data: events = [], isLoading, refetch } = useEvents(
    undefined,
    statusFilter === 'upcoming' ? true : undefined
  );

  // Mutations
  const createEvent = useCreateEvent();
  const updateEvent = useUpdateEvent();
  const deleteEvent = useDeleteEvent();

  // Filter events locally
  const filteredEvents = events.filter((event) => {
    const matchesSearch = searchQuery
      ? event.title.en.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.title.ar.includes(searchQuery)
      : true;

    const matchesStatus = statusFilter === 'all' || statusFilter === 'upcoming';

    return matchesSearch && matchesStatus;
  });

  const handleOpenForm = (event?: Event) => {
    setEditingEvent(event || null);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingEvent(null);
  };

  const handleDelete = async (event: Event) => {
    try {
      await deleteEvent.mutateAsync(event._id);
      toast.success(locale === 'ar' ? 'تم حذف الفعالية بنجاح' : 'Event deleted successfully');
      setDeleteConfirm(null);
      refetch();
    } catch (error: any) {
      toast.error(error.message || (locale === 'ar' ? 'فشل حذف الفعالية' : 'Failed to delete event'));
    }
  };

  const getStatusBadge = (event: Event) => {
    const now = new Date();
    const startDate = new Date(event.startDate);
    const endDate = new Date(event.endDate);

    if (now < startDate) {
      return { label: locale === 'ar' ? 'قادم' : 'Upcoming', color: 'bg-blue-500' };
    } else if (now >= startDate && now <= endDate) {
      return { label: locale === 'ar' ? 'جاري' : 'Ongoing', color: 'bg-green-500' };
    } else {
      return { label: locale === 'ar' ? 'منتهي' : 'Past', color: 'bg-gray-500' };
    }
  };

  // Calculate stats
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  const stats = {
    total: events.length,
    upcoming: events.filter(e => new Date(e.startDate) > now).length,
    past: events.filter(e => new Date(e.endDate) < now).length,
    thisMonth: events.filter(e => {
      const startDate = new Date(e.startDate);
      return startDate >= startOfMonth && startDate <= now;
    }).length,
  };

  return (
    <AdminLayout>
      <AdminPageWrapper
        title={locale === 'ar' ? 'إدارة الفعاليات' : 'Manage Events'}
        description={locale === 'ar' ? 'إضافة، تعديل، وحذف الفعاليات' : 'Add, edit, and remove events'}
        icon={<Calendar className="w-7 h-7 text-white" />}
      >
      {/* Floating Add Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="mb-8 flex justify-end"
      >
        <Button
          onClick={() => handleOpenForm()}
          className="bg-gradient-to-r from-sage-600 to-sage-700 hover:from-sage-700 hover:to-sage-800 shadow-2xl shadow-sage-500/50"
        >
          <Plus className="w-5 h-5 mr-2" />
          {locale === 'ar' ? 'إضافة فعالية' : 'Add Event'}
        </Button>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <AdminStatCard
          title={locale === 'ar' ? 'إجمالي الفعاليات' : 'Total Events'}
          value={stats.total}
          icon={Calendar}
          gradient="blue"
          delay={0}
        />
        <AdminStatCard
          title={locale === 'ar' ? 'الفعاليات القادمة' : 'Upcoming'}
          value={stats.upcoming}
          icon={Clock}
          gradient="green"
          delay={0.1}
        />
        <AdminStatCard
          title={locale === 'ar' ? 'الفعاليات السابقة' : 'Past Events'}
          value={stats.past}
          icon={Calendar}
          gradient="purple"
          delay={0.2}
        />
        <AdminStatCard
          title={locale === 'ar' ? 'فعاليات هذا الشهر' : 'This Month'}
          value={stats.thisMonth}
          icon={Calendar}
          gradient="orange"
          delay={0.3}
        />
      </div>

      {/* Search and Filters */}
      <AdminCard className="mb-8" delay={0.4}>
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cream-400" />
            <input
              type="text"
              placeholder={locale === 'ar' ? 'بحث عن الفعاليات...' : 'Search events...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50 placeholder:text-cream-400"
            />
          </div>

          {/* Status Filter */}
          <div className="flex gap-2">
            {(['all', 'upcoming', 'past'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={cn(
                  'px-4 py-2 rounded-full font-semibold whitespace-nowrap transition-all',
                  statusFilter === status
                    ? 'bg-gradient-to-r from-sage-600 to-sage-700 text-white shadow-lg shadow-sage-500/50'
                    : 'bg-forest-700/50 text-cream-200 hover:bg-forest-700'
                )}
              >
                {status === 'all'
                  ? (locale === 'ar' ? 'الكل' : 'All')
                  : status === 'upcoming'
                  ? (locale === 'ar' ? 'القادمة' : 'Upcoming')
                  : (locale === 'ar' ? 'السابقة' : 'Past')
                }
              </button>
            ))}
          </div>
        </div>
      </AdminCard>

      {/* Events Grid */}
      {isLoading ? (
        <div className="text-center py-20">
          <div className="inline-block w-12 h-12 border-4 border-cream-200/20 border-t-sage-400 rounded-full animate-spin mb-4" />
          <p className="text-cream-200">{locale === 'ar' ? 'جاري التحميل...' : 'Loading...'}</p>
        </div>
      ) : filteredEvents.length === 0 ? (
        <AdminCard delay={0.5} hover={false}>
          <div className="text-center py-20">
            <Calendar className="w-16 h-16 text-cream-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-cream-50 mb-2">
              {locale === 'ar' ? 'لا توجد فعاليات' : 'No Events'}
            </h3>
            <p className="text-cream-200 mb-6">
              {locale === 'ar' ? 'ابدأ بإضافة فعالية جديدة' : 'Start by adding a new event'}
            </p>
            <Button onClick={() => handleOpenForm()} className="bg-gradient-to-r from-sage-600 to-sage-700">
              <Plus className="w-5 h-5 mr-2" />
              {locale === 'ar' ? 'إضافة فعالية' : 'Add Event'}
            </Button>
          </div>
        </AdminCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event, index) => {
            const status = getStatusBadge(event);
            const isFull = event.registeredCount >= (event.capacity || 0);
            const spotsLeft = (event.capacity || 0) - (event.registeredCount || 0);

            return (
              <AdminCard
                key={event._id}
                delay={0.5 + index * 0.05}
                className="overflow-hidden group"
              >
                {/* Image */}
                <div className="relative h-48 bg-forest-700/30 -m-6 mb-6 rounded-t-3xl overflow-hidden">
                  {event.image ? (
                    <Image
                      src={event.image}
                      alt={event.title[locale as 'en' | 'ar']}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <ImageIcon className="w-16 h-16 text-cream-400" />
                    </div>
                  )}
                  <div className="absolute top-3 right-3">
                    <span className={cn('px-3 py-1 rounded-full text-xs font-semibold text-white', status.color)}>
                      {status.label}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div>
                  <h3 className="font-display text-xl font-bold text-cream-50 mb-2">
                    {event.title[locale as 'en' | 'ar']}
                  </h3>

                  <p className="text-cream-200 text-sm line-clamp-2 mb-4">
                    {event.description[locale as 'en' | 'ar']}
                  </p>

                  {/* Event Details */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-cream-200">
                      <Clock className="w-4 h-4 text-sage-400" />
                      <span>{format(new Date(event.startDate), 'MMM dd, yyyy • hh:mm a')}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-cream-200">
                      <MapPin className="w-4 h-4 text-sage-400" />
                      <span>{event.location[locale as 'en' | 'ar']}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-cream-200">
                      <Users className="w-4 h-4 text-sage-400" />
                      <span>
                        {event.registeredCount || 0} / {event.capacity || 0}
                        {isFull ? ` • ${locale === 'ar' ? 'ممتلئ' : 'Full'}` : ` • ${spotsLeft} ${locale === 'ar' ? 'متبقي' : 'left'}`}
                      </span>
                    </div>
                    {event.price && (
                      <div className="flex items-center gap-2 text-sm text-cream-200">
                        <DollarSign className="w-4 h-4 text-sage-400" />
                        <span className="font-semibold">${event.price}</span>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 pt-4 border-t border-cream-200/20">
                    <Button
                      size="sm"
                      onClick={() => handleOpenForm(event)}
                      className="flex-1 bg-gradient-to-r from-sage-600 to-sage-700 hover:from-sage-700 hover:to-sage-800"
                    >
                      <Edit2 className="w-4 h-4 mr-2" />
                      {locale === 'ar' ? 'تعديل' : 'Edit'}
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => setDeleteConfirm(event)}
                      className="bg-forest-700/50 hover:bg-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </AdminCard>
            );
          })}
        </div>
      )}

      {/* Form Modal */}
      <EventFormModal
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        event={editingEvent}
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
            ? `هل أنت متأكد من حذف "${deleteConfirm?.title.ar}"؟ هذا الإجراء لا يمكن التراجع عنه.`
            : `Are you sure you want to delete "${deleteConfirm?.title.en}"? This action cannot be undone.`
        }
        confirmText={locale === 'ar' ? 'حذف' : 'Delete'}
        cancelText={locale === 'ar' ? 'إلغاء' : 'Cancel'}
        isLoading={deleteEvent.isPending}
        variant="danger"
      />
      </AdminPageWrapper>
    </AdminLayout>
  );
}

// Event Form Modal Component
function EventFormModal({
  isOpen,
  onClose,
  event,
  locale,
  onSuccess,
}: {
  isOpen: boolean;
  onClose: () => void;
  event: Event | null;
  locale: string;
  onSuccess: () => void;
}) {
  const isEditing = !!event;
  const createEvent = useCreateEvent();
  const updateEvent = useUpdateEvent();

  const [formData, setFormData] = useState<EventFormData>({
    title: { en: '', ar: '' },
    slug: '',
    description: { en: '', ar: '' },
    category: 'general',
    startDate: '',
    endDate: '',
    venue: '',
    location: { en: '', ar: '' },
    capacity: 0,
    price: 0,
    images: [],
    isActive: true,
  });

  // Update form data when event changes
  useEffect(() => {
    if (event) {
      setFormData({
        title: event.title || { en: '', ar: '' },
        slug: event.slug || '',
        description: event.description || { en: '', ar: '' },
        category: event.category || 'general',
        startDate: event.startDate || '',
        endDate: event.endDate || '',
        venue: event.venue || '',
        location: event.location || { en: '', ar: '' },
        capacity: event.capacity || 0,
        price: event.price || 0,
        images: event.images || [],
        isActive: event.isActive ?? true,
      });
    } else {
      // Reset for new event
      setFormData({
        title: { en: '', ar: '' },
        slug: '',
        description: { en: '', ar: '' },
        category: 'general',
        startDate: '',
        endDate: '',
        venue: '',
        location: { en: '', ar: '' },
        capacity: 0,
        price: 0,
        images: [],
        isActive: true,
      });
    }
  }, [event]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (isEditing) {
        await updateEvent.mutateAsync({
          id: event._id,
          data: formData,
        });
        toast.success(locale === 'ar' ? 'تم تحديث الفعالية بنجاح' : 'Event updated successfully');
      } else {
        await createEvent.mutateAsync(formData);
        toast.success(locale === 'ar' ? 'تم إضافة الفعالية بنجاح' : 'Event created successfully');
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
              className="glass-dark rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col border border-cream-200/20"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-cream-200/20">
                <h2 className="font-display text-2xl font-bold text-cream-50">
                  {isEditing
                    ? (locale === 'ar' ? 'تعديل الفعالية' : 'Edit Event')
                    : (locale === 'ar' ? 'إضافة فعالية جديدة' : 'Add New Event')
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
                  {/* Titles */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-cream-50 mb-2">
                        {locale === 'ar' ? 'العنوان (English)' : 'Title (English)'} *
                      </label>
                      <input
                        type="text"
                        value={formData.title.en}
                        onChange={(e) => setFormData({
                          ...formData,
                          title: { ...formData.title, en: e.target.value }
                        })}
                        required
                        className="w-full px-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50 placeholder:text-cream-400"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-cream-50 mb-2">
                        {locale === 'ar' ? 'العنوان (عربي)' : 'Title (Arabic)'} *
                      </label>
                      <input
                        type="text"
                        value={formData.title.ar}
                        onChange={(e) => setFormData({
                          ...formData,
                          title: { ...formData.title, ar: e.target.value }
                        })}
                        required
                        className="w-full px-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50 placeholder:text-cream-400"
                        dir="rtl"
                      />
                    </div>
                  </div>

                  {/* Slug and Category */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-cream-50 mb-2">
                        {locale === 'ar' ? 'المعرف (Slug)' : 'Slug'} *
                      </label>
                      <input
                        type="text"
                        value={formData.slug}
                        onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                        required
                        placeholder="summer-festival"
                        className="w-full px-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50 placeholder:text-cream-400"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-cream-50 mb-2">
                        {locale === 'ar' ? 'الفئة' : 'Category'} *
                      </label>
                      <input
                        type="text"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        required
                        placeholder="festival, workshop, tournament"
                        className="w-full px-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50 placeholder:text-cream-400"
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
                        className="w-full px-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400 resize-none text-cream-50 placeholder:text-cream-400"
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
                        className="w-full px-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400 resize-none text-cream-50 placeholder:text-cream-400"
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
                    folder="events"
                    label={locale === 'ar' ? 'صور الفعالية' : 'Event Images'}
                    description={locale === 'ar' ? 'قم بتحميل صور الفعالية (حتى 5 صور)' : 'Upload event images (up to 5 images)'}
                  />

                  {/* Dates */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-cream-50 mb-2">
                        {locale === 'ar' ? 'تاريخ البدء' : 'Start Date'} *
                      </label>
                      <input
                        type="datetime-local"
                        value={formData.startDate}
                        onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                        required
                        className="w-full px-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50 placeholder:text-cream-400"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-cream-50 mb-2">
                        {locale === 'ar' ? 'تاريخ الانتهاء' : 'End Date'} *
                      </label>
                      <input
                        type="datetime-local"
                        value={formData.endDate}
                        onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                        required
                        className="w-full px-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50 placeholder:text-cream-400"
                      />
                    </div>
                  </div>

                  {/* Location */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-cream-50 mb-2">
                        {locale === 'ar' ? 'الموقع (English)' : 'Location (English)'} *
                      </label>
                      <input
                        type="text"
                        value={formData.location.en}
                        onChange={(e) => setFormData({
                          ...formData,
                          location: { ...formData.location, en: e.target.value }
                        })}
                        required
                        className="w-full px-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50 placeholder:text-cream-400"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-cream-50 mb-2">
                        {locale === 'ar' ? 'الموقع (عربي)' : 'Location (Arabic)'} *
                      </label>
                      <input
                        type="text"
                        value={formData.location.ar}
                        onChange={(e) => setFormData({
                          ...formData,
                          location: { ...formData.location, ar: e.target.value }
                        })}
                        required
                        className="w-full px-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50 placeholder:text-cream-400"
                        dir="rtl"
                      />
                    </div>
                  </div>

                  {/* Capacity and Price */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-cream-50 mb-2">
                        {locale === 'ar' ? 'السعة' : 'Capacity'} *
                      </label>
                      <input
                        type="number"
                        value={formData.capacity}
                        onChange={(e) => setFormData({ ...formData, capacity: parseInt(e.target.value) })}
                        required
                        min="0"
                        className="w-full px-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50 placeholder:text-cream-400"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-cream-50 mb-2">
                        {locale === 'ar' ? 'السعر ($)' : 'Price ($)'}
                      </label>
                      <input
                        type="number"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                        min="0"
                        step="0.01"
                        className="w-full px-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50 placeholder:text-cream-400"
                      />
                    </div>
                  </div>

                  {/* Active Status */}
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="isActive"
                      checked={formData.isActive}
                      onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                      className="w-5 h-5 rounded border-cream-300/20 text-sage-600 focus:ring-sage-400 bg-forest-800/50"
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
                    onClick={onClose}
                    className="bg-forest-700/50 hover:bg-forest-700"
                  >
                    {locale === 'ar' ? 'إلغاء' : 'Cancel'}
                  </Button>
                  <Button
                    type="submit"
                    isLoading={createEvent.isPending || updateEvent.isPending}
                    className="bg-gradient-to-r from-sage-600 to-sage-700 hover:from-sage-700 hover:to-sage-800"
                  >
                    <Check className="w-5 h-5 mr-2" />
                    {isEditing
                      ? (locale === 'ar' ? 'حفظ التغييرات' : 'Save Changes')
                      : (locale === 'ar' ? 'إضافة الفعالية' : 'Add Event')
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

export default function EventsAdminPage() {
  return (
    <ProtectedRoute requiredRole="admin">
      <EventsAdminContent />
    </ProtectedRoute>
  );
}
