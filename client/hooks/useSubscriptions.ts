import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { subscriptionService } from '@/lib/services';
import type { Subscription, SubscriptionFormData } from '@/types';

/**
 * Subscribe to newsletter (public)
 */
export function useSubscribe() {
  return useMutation({
    mutationFn: (data: SubscriptionFormData) =>
      subscriptionService.subscribe(data),
  });
}

/**
 * Unsubscribe from newsletter (public)
 */
export function useUnsubscribe() {
  return useMutation({
    mutationFn: (data: SubscriptionFormData) =>
      subscriptionService.unsubscribe(data),
  });
}

/**
 * Get all subscriptions (admin only)
 * @param activeOnly - Filter to show only active subscriptions
 */
export function useSubscriptions(activeOnly?: boolean) {
  return useQuery({
    queryKey: ['subscriptions', activeOnly],
    queryFn: () => subscriptionService.getAll(activeOnly),
  });
}

/**
 * Delete subscription (admin only)
 */
export function useDeleteSubscription() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => subscriptionService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subscriptions'] });
    },
  });
}
