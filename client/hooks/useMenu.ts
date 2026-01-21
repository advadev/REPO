import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { menuService } from '@/lib/services';
import type { MenuItem, MenuItemFormData } from '@/types';

// ==================== Menu Items ====================

/**
 * Get all menu items with optional facility filter
 * @param facilityId - Filter by facility ID
 */
export function useMenuItems(facilityId?: string) {
  return useQuery({
    queryKey: ['menu-items', facilityId],
    queryFn: () => menuService.items.getAll(facilityId),
  });
}

/**
 * Get menu items by facility slug (for public menu page)
 * @param slug - Facility slug
 */
export function useMenuItemsByFacility(slug: string) {
  return useQuery({
    queryKey: ['menu-items-facility', slug],
    queryFn: () => menuService.items.getByFacilitySlug(slug),
    enabled: !!slug,
  });
}

/**
 * Get single menu item by ID
 * @param id - Item ID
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
