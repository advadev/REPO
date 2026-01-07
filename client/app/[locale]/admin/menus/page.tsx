'use client';

import { useState, useMemo, use, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Plus,
  Edit2,
  Trash2,
  UtensilsCrossed,
  FolderOpen,
  DollarSign,
  Eye,
  EyeOff,
  Leaf,
  Wheat,
  AlertCircle,
  Grid3x3,
} from 'lucide-react';
import {
  useMenuCategories,
  useMenuItems,
  useCreateMenuCategory,
  useUpdateMenuCategory,
  useDeleteMenuCategory,
  useCreateMenuItem,
  useUpdateMenuItem,
  useDeleteMenuItem,
} from '@/hooks/useMenu';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { ImageUpload } from '@/components/ui/ImageUpload';
import { AdminLayout, AdminPageWrapper, AdminStatCard, AdminCard } from '@/components/admin';
import type { MenuCategory, MenuItem, MenuCategoryFormData, MenuItemFormData } from '@/types';
import { toast } from 'sonner';

// Category Form Modal
interface CategoryFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: MenuCategory | null;
  locale: string;
  onSuccess: () => void;
}

function CategoryFormModal({ isOpen, onClose, category, locale, onSuccess }: CategoryFormModalProps) {
  const [formData, setFormData] = useState<MenuCategoryFormData>({
    name: { en: '', ar: '' },
    slug: '',
    description: { en: '', ar: '' },
    displayOrder: 0,
    isActive: true,
  });

  const createMutation = useCreateMenuCategory();
  const updateMutation = useUpdateMenuCategory();

  // Update form data when category changes
  useEffect(() => {
    if (category) {
      setFormData({
        name: category.name,
        slug: category.slug,
        description: category.description || { en: '', ar: '' },
        displayOrder: category.displayOrder,
        isActive: category.isActive,
        image: category.image || '',
      });
    } else {
      // Reset for new category
      setFormData({
        name: { en: '', ar: '' },
        slug: '',
        description: { en: '', ar: '' },
        displayOrder: 0,
        isActive: true,
      });
    }
  }, [category]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (category) {
        await updateMutation.mutateAsync({ id: category._id, data: formData });
        toast.success(locale === 'ar' ? 'تم تحديث الفئة بنجاح' : 'Category updated successfully');
      } else {
        await createMutation.mutateAsync(formData);
        toast.success(locale === 'ar' ? 'تم إضافة الفئة بنجاح' : 'Category added successfully');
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
          className="glass-dark rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        >
          <div className="p-6 border-b border-cream-200/10">
            <h3 className="font-display text-2xl font-bold text-cream-50">
              {category
                ? locale === 'ar'
                  ? 'تعديل الفئة'
                  : 'Edit Category'
                : locale === 'ar'
                ? 'إضافة فئة جديدة'
                : 'Add New Category'}
            </h3>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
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

            <div>
              <label className="block text-sm font-semibold text-cream-50 mb-2">
                {locale === 'ar' ? 'المعرف' : 'Slug'}
              </label>
              <input
                type="text"
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                placeholder="e.g., appetizers"
                className="w-full px-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 placeholder:text-cream-200/40 focus:border-sage-500/50 focus:outline-none transition-colors"
                required
              />
            </div>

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
              folder="menu-categories"
              label={locale === 'ar' ? 'صورة الفئة' : 'Category Image'}
              description={locale === 'ar' ? 'قم بتحميل صورة الفئة' : 'Upload category image'}
            />

            <div>
              <label className="block text-sm font-semibold text-cream-50 mb-2">
                {locale === 'ar' ? 'ترتيب العرض' : 'Display Order'}
              </label>
              <input
                type="number"
                value={formData.displayOrder}
                onChange={(e) => setFormData({ ...formData, displayOrder: parseInt(e.target.value) || 0 })}
                className="w-full px-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 placeholder:text-cream-200/40 focus:border-sage-500/50 focus:outline-none transition-colors"
              />
            </div>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.isActive}
                onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                className="w-5 h-5 rounded border-cream-200/20 bg-forest-800/50 text-sage-600 focus:ring-sage-500"
              />
              <span className="text-cream-50 font-medium">
                {locale === 'ar' ? 'نشط' : 'Active'}
              </span>
            </label>

            <div className="flex items-center gap-3 pt-4">
              <button
                type="submit"
                disabled={createMutation.isPending || updateMutation.isPending}
                className="flex-1 px-6 py-3 rounded-2xl bg-gradient-to-r from-sage-600 to-sage-500 text-white font-semibold hover:shadow-lg hover:shadow-sage-500/20 transition-all disabled:opacity-50"
              >
                {category ? (locale === 'ar' ? 'حفظ التغييرات' : 'Save Changes') : (locale === 'ar' ? 'إضافة فئة' : 'Add Category')}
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

// Menu Item Form Modal
interface ItemFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: MenuItem | null;
  categories: MenuCategory[];
  locale: string;
  onSuccess: () => void;
}

function ItemFormModal({ isOpen, onClose, item, categories, locale, onSuccess }: ItemFormModalProps) {
  const [formData, setFormData] = useState<MenuItemFormData>({
    name: { en: '', ar: '' },
    slug: '',
    description: { en: '', ar: '' },
    category: '',
    price: { usd: 0, syp: 0 },
    allergens: [],
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: false,
    isAvailable: true,
    displayOrder: 0,
  });

  const createMutation = useCreateMenuItem();
  const updateMutation = useUpdateMenuItem();

  // Update form data when item changes
  useEffect(() => {
    if (item) {
      setFormData({
        name: item.name,
        slug: item.slug,
        description: item.description || { en: '', ar: '' },
        category: typeof item.category === 'string' ? item.category : item.category._id,
        price: item.price,
        allergens: item.allergens,
        isVegetarian: item.isVegetarian,
        isVegan: item.isVegan,
        isGlutenFree: item.isGlutenFree,
        isAvailable: item.isAvailable,
        displayOrder: item.displayOrder,
        image: item.image || '',
      });
    } else {
      // Reset for new item
      setFormData({
        name: { en: '', ar: '' },
        slug: '',
        description: { en: '', ar: '' },
        category: '',
        price: { usd: 0, syp: 0 },
        allergens: [],
        isVegetarian: false,
        isVegan: false,
        isGlutenFree: false,
        isAvailable: true,
        displayOrder: 0,
      });
    }
  }, [item]);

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

            {/* Slug & Category */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-cream-50 mb-2">
                  {locale === 'ar' ? 'المعرف' : 'Slug'}
                </label>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  placeholder="e.g., grilled-chicken"
                  className="w-full px-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 placeholder:text-cream-200/40 focus:border-sage-500/50 focus:outline-none transition-colors"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-cream-50 mb-2">
                  {locale === 'ar' ? 'الفئة' : 'Category'}
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 focus:border-sage-500/50 focus:outline-none transition-colors"
                  required
                >
                  <option value="">{locale === 'ar' ? 'اختر الفئة' : 'Select Category'}</option>
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat._id}>
                      {locale === 'ar' ? cat.name.ar : cat.name.en}
                    </option>
                  ))}
                </select>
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

            {/* Display Order */}
            <div>
              <label className="block text-sm font-semibold text-cream-50 mb-2">
                {locale === 'ar' ? 'ترتيب العرض' : 'Display Order'}
              </label>
              <input
                type="number"
                value={formData.displayOrder}
                onChange={(e) => setFormData({ ...formData, displayOrder: parseInt(e.target.value) || 0 })}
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
                    checked={formData.isVegetarian}
                    onChange={(e) => setFormData({ ...formData, isVegetarian: e.target.checked })}
                    className="w-5 h-5 rounded border-cream-200/20 bg-forest-800/50 text-sage-600 focus:ring-sage-500"
                  />
                  <span className="text-cream-50">{locale === 'ar' ? 'نباتي' : 'Vegetarian'}</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.isVegan}
                    onChange={(e) => setFormData({ ...formData, isVegan: e.target.checked })}
                    className="w-5 h-5 rounded border-cream-200/20 bg-forest-800/50 text-sage-600 focus:ring-sage-500"
                  />
                  <span className="text-cream-50">{locale === 'ar' ? 'نباتي صرف' : 'Vegan'}</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.isGlutenFree}
                    onChange={(e) => setFormData({ ...formData, isGlutenFree: e.target.checked })}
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
  const [activeTab, setActiveTab] = useState<'categories' | 'items'>('categories');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const [isCategoryFormOpen, setIsCategoryFormOpen] = useState(false);
  const [isItemFormOpen, setIsItemFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<MenuCategory | null>(null);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [deleteCategoryConfirm, setDeleteCategoryConfirm] = useState<MenuCategory | null>(null);
  const [deleteItemConfirm, setDeleteItemConfirm] = useState<MenuItem | null>(null);

  const { data: categories = [], isLoading: categoriesLoading, refetch: refetchCategories } = useMenuCategories();
  const { data: items = [], isLoading: itemsLoading, refetch: refetchItems } = useMenuItems(
    selectedCategory === 'all' ? undefined : selectedCategory
  );

  const deleteCategoryMutation = useDeleteMenuCategory();
  const deleteItemMutation = useDeleteMenuItem();

  // Filter categories by search
  const filteredCategories = useMemo(() => {
    return categories.filter((cat) => {
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          cat.name.en.toLowerCase().includes(query) ||
          cat.name.ar.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [categories, searchQuery]);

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
      totalCategories: categories.length,
      activeCategories: categories.filter((c) => c.isActive).length,
      totalItems: items.length,
      availableItems: items.filter((i) => i.isAvailable).length,
    };
  }, [categories, items]);

  const handleDeleteCategory = async (category: MenuCategory) => {
    try {
      await deleteCategoryMutation.mutateAsync(category._id);
      toast.success(locale === 'ar' ? 'تم حذف الفئة بنجاح' : 'Category deleted successfully');
      setDeleteCategoryConfirm(null);
      refetchCategories();
    } catch (error) {
      toast.error(locale === 'ar' ? 'فشل حذف الفئة' : 'Failed to delete category');
    }
  };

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

  const handleEditCategory = (category: MenuCategory) => {
    setEditingCategory(category);
    setIsCategoryFormOpen(true);
  };

  const handleEditItem = (item: MenuItem) => {
    setEditingItem(item);
    setIsItemFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsCategoryFormOpen(false);
    setIsItemFormOpen(false);
    setEditingCategory(null);
    setEditingItem(null);
  };

  return (
    <AdminLayout>
      <AdminPageWrapper
        title={locale === 'ar' ? 'إدارة القوائم' : 'Menu Management'}
        description={locale === 'ar' ? 'إدارة فئات القائمة والأصناف' : 'Manage menu categories and items'}
        icon={<UtensilsCrossed className="w-7 h-7 text-white" />}
      >
      <div className="max-w-7xl mx-auto">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <AdminStatCard
            title={locale === 'ar' ? 'إجمالي الفئات' : 'Total Categories'}
            value={stats.totalCategories}
            icon={FolderOpen}
            gradient="blue"
            delay={0.1}
          />

          <AdminStatCard
            title={locale === 'ar' ? 'فئات نشطة' : 'Active Categories'}
            value={stats.activeCategories}
            icon={Eye}
            gradient="green"
            delay={0.2}
          />

          <AdminStatCard
            title={locale === 'ar' ? 'إجمالي الأصناف' : 'Total Items'}
            value={stats.totalItems}
            icon={UtensilsCrossed}
            gradient="orange"
            delay={0.3}
          />

          <AdminStatCard
            title={locale === 'ar' ? 'أصناف متاحة' : 'Available Items'}
            value={stats.availableItems}
            icon={Grid3x3}
            gradient="purple"
            delay={0.4}
          />
        </div>

        {/* Tabs & Search */}
        <AdminCard delay={0.5}>
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between mb-6">
            {/* Tabs */}
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab('categories')}
                className={`px-6 py-3 rounded-2xl font-semibold transition-all ${
                  activeTab === 'categories'
                    ? 'bg-gradient-to-r from-sage-600 to-sage-500 text-white shadow-lg shadow-sage-500/20'
                    : 'bg-forest-700/50 text-cream-200 hover:bg-forest-700/70'
                }`}
              >
                {locale === 'ar' ? 'الفئات' : 'Categories'}
              </button>
              <button
                onClick={() => setActiveTab('items')}
                className={`px-6 py-3 rounded-2xl font-semibold transition-all ${
                  activeTab === 'items'
                    ? 'bg-gradient-to-r from-sage-600 to-sage-500 text-white shadow-lg shadow-sage-500/20'
                    : 'bg-forest-700/50 text-cream-200 hover:bg-forest-700/70'
                }`}
              >
                {locale === 'ar' ? 'الأصناف' : 'Menu Items'}
              </button>
            </div>

            {/* Add Button */}
            <button
              onClick={() => (activeTab === 'categories' ? setIsCategoryFormOpen(true) : setIsItemFormOpen(true))}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-sage-600 to-sage-500 text-white font-semibold hover:shadow-lg hover:shadow-sage-500/20 transition-all"
            >
              <Plus className="w-5 h-5" />
              {activeTab === 'categories'
                ? locale === 'ar'
                  ? 'إضافة فئة'
                  : 'Add Category'
                : locale === 'ar'
                ? 'إضافة صنف'
                : 'Add Item'}
            </button>
          </div>

          {/* Search & Filter */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cream-200/50" />
              <input
                type="text"
                placeholder={
                  locale === 'ar'
                    ? 'البحث...'
                    : 'Search...'
                }
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 placeholder:text-cream-200/40 focus:border-sage-500/50 focus:outline-none transition-colors"
                dir={locale === 'ar' ? 'rtl' : 'ltr'}
              />
            </div>

            {activeTab === 'items' && (
              <div>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 focus:border-sage-500/50 focus:outline-none transition-colors"
                >
                  <option value="all">{locale === 'ar' ? 'كل الفئات' : 'All Categories'}</option>
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat._id}>
                      {locale === 'ar' ? cat.name.ar : cat.name.en}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </AdminCard>

        {/* Categories Grid */}
        {activeTab === 'categories' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {categoriesLoading ? (
              <div className="col-span-full flex items-center justify-center p-12">
                <div className="w-12 h-12 border-4 border-sage-500 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : filteredCategories.length === 0 ? (
              <div className="col-span-full text-center p-12">
                <FolderOpen className="w-16 h-16 text-cream-200/50 mx-auto mb-4" />
                <p className="text-cream-200 text-lg">
                  {locale === 'ar' ? 'لا توجد فئات' : 'No categories found'}
                </p>
              </div>
            ) : (
              filteredCategories.map((category, index) => (
                <AdminCard key={category._id} delay={0.6 + index * 0.05}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="font-display text-xl font-bold text-cream-50 mb-1">
                        {locale === 'ar' ? category.name.ar : category.name.en}
                      </h3>
                      {category.description && (
                        <p className="text-sm text-cream-200 line-clamp-2">
                          {locale === 'ar' ? category.description.ar : category.description.en}
                        </p>
                      )}
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        category.isActive
                          ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                          : 'bg-gray-500/20 text-gray-400 border border-gray-500/30'
                      }`}
                    >
                      {category.isActive
                        ? locale === 'ar'
                          ? 'نشط'
                          : 'Active'
                        : locale === 'ar'
                        ? 'غير نشط'
                        : 'Inactive'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 pt-4 border-t border-cream-200/10">
                    <button
                      onClick={() => handleEditCategory(category)}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-sage-600 to-sage-500 text-white rounded-xl hover:shadow-lg hover:shadow-sage-500/20 transition-all"
                    >
                      <Edit2 className="w-4 h-4" />
                      {locale === 'ar' ? 'تعديل' : 'Edit'}
                    </button>
                    <button
                      onClick={() => setDeleteCategoryConfirm(category)}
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

        {/* Menu Items Grid */}
        {activeTab === 'items' && (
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
                <p className="text-cream-200 text-lg">
                  {locale === 'ar' ? 'لا توجد أصناف' : 'No menu items found'}
                </p>
              </div>
            ) : (
              filteredItems.map((item, index) => (
                <AdminCard key={item._id} delay={0.6 + index * 0.05}>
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
                        <span className="font-bold text-cream-50">
                          {typeof item.price === 'number' ? `$${item.price.toFixed(2)}` : 'N/A'}
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-cream-200">
                      {typeof item.category === 'string'
                        ? item.category
                        : locale === 'ar'
                        ? item.category.name.ar
                        : item.category.name.en}
                    </div>
                  </div>

                  {/* Dietary Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {item.isVegetarian && (
                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-500/20 text-green-400 border border-green-500/30 rounded-lg text-xs">
                        <Leaf className="w-3 h-3" />
                        {locale === 'ar' ? 'نباتي' : 'Veg'}
                      </span>
                    )}
                    {item.isVegan && (
                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-lg text-xs">
                        <Leaf className="w-3 h-3" />
                        {locale === 'ar' ? 'نباتي صرف' : 'Vegan'}
                      </span>
                    )}
                    {item.isGlutenFree && (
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
      <CategoryFormModal
        isOpen={isCategoryFormOpen}
        onClose={handleCloseForm}
        category={editingCategory}
        locale={locale}
        onSuccess={() => {
          refetchCategories();
          refetchItems();
        }}
      />

      <ItemFormModal
        isOpen={isItemFormOpen}
        onClose={handleCloseForm}
        item={editingItem}
        categories={categories}
        locale={locale}
        onSuccess={() => {
          refetchItems();
        }}
      />

      {/* Delete Confirmations */}
      <ConfirmDialog
        isOpen={!!deleteCategoryConfirm}
        onClose={() => setDeleteCategoryConfirm(null)}
        onConfirm={() => deleteCategoryConfirm && handleDeleteCategory(deleteCategoryConfirm)}
        title={locale === 'ar' ? 'تأكيد الحذف' : 'Confirm Delete'}
        message={
          locale === 'ar'
            ? `هل أنت متأكد من حذف الفئة "${deleteCategoryConfirm?.name.ar}"؟`
            : `Are you sure you want to delete the category "${deleteCategoryConfirm?.name.en}"?`
        }
        confirmText={locale === 'ar' ? 'حذف' : 'Delete'}
        cancelText={locale === 'ar' ? 'إلغاء' : 'Cancel'}
        isLoading={deleteCategoryMutation.isPending}
        variant="danger"
      />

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
