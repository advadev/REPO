import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import type {
  DailyCashIncome,
  DailyCashIncomeFormData,
  CashIncomeSummary,
  CashIncomeByFacility,
  CashIncomeDashboard,
} from '@/types';

// Get all cash income records
export function useCashIncome(params?: {
  startDate?: string;
  endDate?: string;
  facilityId?: string;
  isVerified?: boolean;
}) {
  return useQuery({
    queryKey: ['cashIncome', params],
    queryFn: async () => {
      const queryParams = new URLSearchParams();
      if (params?.startDate) queryParams.append('startDate', params.startDate);
      if (params?.endDate) queryParams.append('endDate', params.endDate);
      if (params?.facilityId) queryParams.append('facilityId', params.facilityId);
      if (params?.isVerified !== undefined) queryParams.append('isVerified', String(params.isVerified));

      return await api.get<DailyCashIncome[]>(
        `/cash-income?${queryParams.toString()}`
      );
    },
  });
}

// Get cash income by date range
export function useCashIncomeByRange(startDate: string, endDate: string, facilityId?: string) {
  return useQuery({
    queryKey: ['cashIncome', 'range', startDate, endDate, facilityId],
    queryFn: async () => {
      const queryParams = new URLSearchParams({ startDate, endDate });
      if (facilityId) queryParams.append('facilityId', facilityId);

      return await api.get<DailyCashIncome[]>(
        `/cash-income/range?${queryParams.toString()}`
      );
    },
    enabled: !!startDate && !!endDate,
  });
}

// Get cash income summary
export function useCashIncomeSummary(startDate: string, endDate: string, facilityId?: string) {
  return useQuery({
    queryKey: ['cashIncome', 'summary', startDate, endDate, facilityId],
    queryFn: async () => {
      const queryParams = new URLSearchParams({ startDate, endDate });
      if (facilityId) queryParams.append('facilityId', facilityId);

      return await api.get<CashIncomeSummary>(
        `/cash-income/summary?${queryParams.toString()}`
      );
    },
    enabled: !!startDate && !!endDate,
  });
}

// Get cash income by facility
export function useCashIncomeByFacility(startDate: string, endDate: string) {
  return useQuery({
    queryKey: ['cashIncome', 'byFacility', startDate, endDate],
    queryFn: async () => {
      const queryParams = new URLSearchParams({ startDate, endDate });

      return await api.get<CashIncomeByFacility[]>(
        `/cash-income/by-facility?${queryParams.toString()}`
      );
    },
    enabled: !!startDate && !!endDate,
  });
}

// Get dashboard stats
export function useCashIncomeDashboard() {
  return useQuery({
    queryKey: ['cashIncome', 'dashboard'],
    queryFn: async () => {
      return await api.get<CashIncomeDashboard>(
        '/cash-income/dashboard'
      );
    },
    refetchInterval: 60000, // Refetch every minute
  });
}

// Create cash income
export function useCreateCashIncome() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: DailyCashIncomeFormData) => {
      return await api.post<DailyCashIncome>(
        '/cash-income',
        data
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cashIncome'] });
    },
  });
}

// Update cash income
export function useUpdateCashIncome() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<DailyCashIncomeFormData> }) => {
      return await api.put<DailyCashIncome>(
        `/cash-income/${id}`,
        data
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cashIncome'] });
    },
  });
}

// Verify cash income
export function useVerifyCashIncome() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      return await api.put<DailyCashIncome>(
        `/cash-income/${id}/verify`,
        {}
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cashIncome'] });
    },
  });
}

// Delete cash income
export function useDeleteCashIncome() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const response = await api.delete(`/cash-income/${id}`);
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cashIncome'] });
    },
  });
}
