import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { facilityService } from '@/lib/services';
import type { Facility, FacilityFormData, FacilityType } from '@/types';

export function useFacilities(type?: FacilityType, search?: string, isActive?: boolean | 'all') {
  return useQuery({
    queryKey: ['facilities', type, search, isActive],
    queryFn: () => facilityService.getAll({ type, search, isActive }),
  });
}

export function useFacility(id: string) {
  return useQuery({
    queryKey: ['facility', id],
    queryFn: () => facilityService.getById(id),
    enabled: !!id,
  });
}

export function useCreateFacility() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: FacilityFormData) => facilityService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['facilities'] });
    },
  });
}

export function useUpdateFacility() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<FacilityFormData> }) =>
      facilityService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['facilities'] });
    },
  });
}

export function useDeleteFacility() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => facilityService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['facilities'] });
    },
  });
}
