import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { eventService } from '@/lib/services';
import type { Event, EventFormData, EventCategory } from '@/types';

/**
 * Get all events with optional filtering
 * @param category - Filter by event category
 * @param upcoming - Show only upcoming events
 */
export function useEvents(category?: EventCategory, upcoming?: boolean) {
  return useQuery({
    queryKey: ['events', category, upcoming],
    queryFn: () => eventService.getAll({ category, upcoming }),
  });
}

/**
 * Get single event by ID or slug
 * @param id - Event ID or slug
 */
export function useEvent(id: string) {
  return useQuery({
    queryKey: ['event', id],
    queryFn: () => eventService.getById(id),
    enabled: !!id,
  });
}

/**
 * Create new event (admin only)
 */
export function useCreateEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: EventFormData) => eventService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] });
    },
  });
}

/**
 * Update event (admin only)
 */
export function useUpdateEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<EventFormData> }) =>
      eventService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] });
    },
  });
}

/**
 * Delete event (admin only)
 */
export function useDeleteEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => eventService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] });
    },
  });
}
