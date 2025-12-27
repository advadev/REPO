import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { menuService } from '@/lib/services';
import type {
  MenuCategory,
  MenuItem,
  MenuCategoryFormData,
  MenuItemFormData,
} from '@/types';

// ==================== Menu Categories ====================

/**
 * Get all menu categories
 */
export function useMenuCategories() {
  return useQuery({
    queryKey: ['menu-categories'],
    queryFn: () => menuService.categories.getAll(),
  });
}

/**
 * Get single menu category by ID or slug (includes items)
 * @param id - Category ID or slug
 */
export function useMenuCategory(id: string) {
  return useQuery({
    queryKey: ['menu-category', id],
    queryFn: () => menuService.categories.getById(id),
    enabled: !!id,
  });
}

/**
 * Create new menu category (admin only)
 */
export function useCreateMenuCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: MenuCategoryFormData) =>
      menuService.categories.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menu-categories'] });
    },
  });
}

/**
 * Update menu category (admin only)
 */
export function useUpdateMenuCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: Partial<MenuCategoryFormData>;
    }) => menuService.categories.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menu-categories'] });
    },
  });
}

/**
 * Delete menu category (admin only)
 */
export function useDeleteMenuCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => menuService.categories.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menu-categories'] });
    },
  });
}

// ==================== Menu Items ====================

/**
 * Get all menu items with optional category filter
 * @param categoryId - Filter by category ID
 */
export function useMenuItems(categoryId?: string) {
  return useQuery({
    queryKey: ['menu-items', categoryId],
    queryFn: () => menuService.items.getAll(categoryId),
  });
}

/**
 * Get single menu item by ID or slug
 * @param id - Item ID or slug
 */
export function useMenuItem(id: string) {
  return useQuery({
    queryKey: ['menu-item', id],
    queryFn: () => menuService.items.getById(id),
    enabled: !!id,
  });
}

/**
 * Create new menu item (admin only)
 */
export function useCreateMenuItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: MenuItemFormData) => menuService.items.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menu-items'] });
    },
  });
}

/**
 * Update menu item (admin only)
 */
export function useUpdateMenuItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: Partial<MenuItemFormData>;
    }) => menuService.items.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menu-items'] });
    },
  });
}

/**
 * Delete menu item (admin only)
 */
export function useDeleteMenuItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => menuService.items.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menu-items'] });
    },
  });
}
