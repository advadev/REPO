import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { venueService } from '@/lib/services';
import type { Venue, VenueFormData } from '@/types';

/**
 * Get all venues
 */
export function useVenues() {
  return useQuery({
    queryKey: ['venues'],
    queryFn: () => venueService.getAll(),
  });
}

/**
 * Get single venue by ID or slug
 * @param id - Venue ID or slug
 */
export function useVenue(id: string) {
  return useQuery({
    queryKey: ['venue', id],
    queryFn: () => venueService.getById(id),
    enabled: !!id,
  });
}

/**
 * Create new venue (admin only)
 */
export function useCreateVenue() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: VenueFormData) => venueService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['venues'] });
    },
  });
}

/**
 * Update venue (admin only)
 */
export function useUpdateVenue() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<VenueFormData> }) =>
      venueService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['venues'] });
    },
  });
}

/**
 * Delete venue (admin only)
 */
export function useDeleteVenue() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => venueService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['venues'] });
    },
  });
}
