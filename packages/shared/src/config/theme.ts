export const alertStyles = {
  info: 'bg-primary-50 border-primary-200 text-primary-700',
  success: 'bg-primary-50 border-primary-200 text-primary-700',
  warning: 'bg-amber-50 border-amber-200 text-amber-800',
  error: 'bg-danger-50 border-danger-200 text-danger-700',
} as const;

export type AlertVariant = keyof typeof alertStyles;

export const alertBaseClass = 'border rounded-lg text-sm';
