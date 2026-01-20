import type { DailyCashIncome, CashIncomeByFacility } from '@/types';
import { format } from 'date-fns';

/**
 * Export cash income records to CSV
 */
export function exportCashIncomeToCSV(
  data: DailyCashIncome[],
  filename: string = 'cash-income'
): void {
  if (!data || data.length === 0) {
    throw new Error('No data to export');
  }

  // CSV Headers
  const headers = [
    'Date',
    'Facility',
    'Amount USD',
    'Amount SYP',
    'Submitted By',
    'Verified',
    'Verified By',
    'Verified At',
    'Notes',
    'Created At',
  ];

  // Convert data to CSV rows
  const rows = data.map((record) => {
    const facility =
      typeof record.facility === 'string'
        ? record.facility
        : record.facility.name?.en || 'Unknown';

    const submittedBy =
      typeof record.submittedBy === 'string'
        ? record.submittedBy
        : `${record.submittedBy?.firstName || ''} ${record.submittedBy?.lastName || ''}`.trim();

    const verifiedBy =
      !record.verifiedBy
        ? ''
        : typeof record.verifiedBy === 'string'
        ? record.verifiedBy
        : `${record.verifiedBy?.firstName || ''} ${record.verifiedBy?.lastName || ''}`.trim();

    return [
      format(new Date(record.date), 'yyyy-MM-dd'),
      facility,
      record.amount.usd.toFixed(2),
      record.amount.syp.toFixed(0),
      submittedBy,
      record.isVerified ? 'Yes' : 'No',
      verifiedBy,
      record.verifiedAt ? format(new Date(record.verifiedAt), 'yyyy-MM-dd HH:mm') : '',
      (record.notes || '').replace(/"/g, '""'), // Escape quotes
      format(new Date(record.createdAt), 'yyyy-MM-dd HH:mm'),
    ];
  });

  // Create CSV content
  const csvContent = [
    headers.join(','),
    ...rows.map((row) =>
      row.map((cell) => {
        // Wrap cells with commas or quotes in quotes
        const cellStr = String(cell);
        if (cellStr.includes(',') || cellStr.includes('"') || cellStr.includes('\n')) {
          return `"${cellStr}"`;
        }
        return cellStr;
      }).join(',')
    ),
  ].join('\n');

  // Download CSV
  downloadCSV(csvContent, filename);
}

/**
 * Export cash income by facility summary to CSV
 */
export function exportCashIncomeByFacilityToCSV(
  data: CashIncomeByFacility[],
  filename: string = 'cash-income-by-facility'
): void {
  if (!data || data.length === 0) {
    throw new Error('No data to export');
  }

  // CSV Headers
  const headers = [
    'Facility Name (EN)',
    'Facility Name (AR)',
    'Facility Type',
    'Total USD',
    'Total SYP',
    'Number of Records',
  ];

  // Convert data to CSV rows
  const rows = data.map((record) => [
    record.facilityName.en,
    record.facilityName.ar,
    record.facilityType,
    record.totalUsd.toFixed(2),
    record.totalSyp.toFixed(0),
    record.count.toString(),
  ]);

  // Add total row
  const totalUsd = data.reduce((sum, record) => sum + record.totalUsd, 0);
  const totalSyp = data.reduce((sum, record) => sum + record.totalSyp, 0);
  const totalCount = data.reduce((sum, record) => sum + record.count, 0);

  rows.push([
    'TOTAL',
    'المجموع',
    '-',
    totalUsd.toFixed(2),
    totalSyp.toFixed(0),
    totalCount.toString(),
  ]);

  // Create CSV content
  const csvContent = [
    headers.join(','),
    ...rows.map((row) =>
      row.map((cell) => {
        const cellStr = String(cell);
        if (cellStr.includes(',') || cellStr.includes('"') || cellStr.includes('\n')) {
          return `"${cellStr}"`;
        }
        return cellStr;
      }).join(',')
    ),
  ].join('\n');

  // Download CSV
  downloadCSV(csvContent, filename);
}

/**
 * Helper function to trigger CSV download
 */
function downloadCSV(content: string, filename: string): void {
  // Add BOM for UTF-8 encoding (helps Excel recognize special characters)
  const BOM = '\uFEFF';
  const blob = new Blob([BOM + content], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}-${format(new Date(), 'yyyy-MM-dd-HHmmss')}.csv`);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Clean up the URL
  URL.revokeObjectURL(url);
}

/**
 * Export any data array to CSV with custom headers
 */
export function exportToCSV<T extends Record<string, any>>(
  data: T[],
  headers: { key: keyof T; label: string }[],
  filename: string = 'export'
): void {
  if (!data || data.length === 0) {
    throw new Error('No data to export');
  }

  // Extract header labels
  const headerLabels = headers.map((h) => h.label);

  // Convert data to rows
  const rows = data.map((record) =>
    headers.map((header) => {
      const value = record[header.key];

      // Handle different data types
      if (value === null || value === undefined) {
        return '';
      }

      if (typeof value === 'object' && value !== null && 'getTime' in value && typeof (value as any).getTime === 'function') {
        return format(value as Date, 'yyyy-MM-dd HH:mm');
      }

      if (typeof value === 'object') {
        return JSON.stringify(value).replace(/"/g, '""');
      }

      return String(value).replace(/"/g, '""');
    })
  );

  // Create CSV content
  const csvContent = [
    headerLabels.join(','),
    ...rows.map((row) =>
      row.map((cell) => {
        if (cell.includes(',') || cell.includes('"') || cell.includes('\n')) {
          return `"${cell}"`;
        }
        return cell;
      }).join(',')
    ),
  ].join('\n');

  // Download CSV
  downloadCSV(csvContent, filename);
}
