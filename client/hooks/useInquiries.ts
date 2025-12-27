import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { inquiryService } from '@/lib/services';
import type { Inquiry, InquiryFormData } from '@/types';

/**
 * Submit new inquiry (contact form - public)
 */
export function useSubmitInquiry() {
  return useMutation({
    mutationFn: (data: InquiryFormData) => inquiryService.submit(data),
  });
}

/**
 * Get all inquiries (admin only)
 */
export function useInquiries() {
  return useQuery({
    queryKey: ['inquiries'],
    queryFn: () => inquiryService.getAll(),
  });
}

/**
 * Get single inquiry by ID (admin only, marks as read)
 * @param id - Inquiry ID
 */
export function useInquiry(id: string) {
  return useQuery({
    queryKey: ['inquiry', id],
    queryFn: () => inquiryService.getById(id),
    enabled: !!id,
  });
}

/**
 * Delete inquiry (admin only)
 */
export function useDeleteInquiry() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => inquiryService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inquiries'] });
    },
  });
}
