/**
 * Преобразует hex-цвет (`#rgb`, `#rrggbb`, `#rrggbbaa`) + opacity (0..1) в `rgba()`.
 * Нужно там, где нельзя использовать hex-альфу (`#rrggbbaa`) — например, в React Native
 * (не поддерживает 8-значный hex) и для единообразия.
 *
 * Пример: withOpacity('#a85a3f', 0.125) → 'rgba(168, 90, 63, 0.125)'
 *         withOpacity('#fff', 0.5)      → 'rgba(255, 255, 255, 0.5)'
 */
export function withOpacity(hex: string, opacity: number): string {
  if (!Number.isFinite(opacity)) {
    throw new Error(`withOpacity: invalid opacity "${opacity}"`);
  }
  const clamped = Math.max(0, Math.min(1, opacity));

  const normalized = hex.trim().replace(/^#/, '');

  let r: number;
  let g: number;
  let b: number;

  if (normalized.length === 3 || normalized.length === 4) {
    r = parseInt(normalized[0] + normalized[0], 16);
    g = parseInt(normalized[1] + normalized[1], 16);
    b = parseInt(normalized[2] + normalized[2], 16);
  } else if (normalized.length === 6 || normalized.length === 8) {
    r = parseInt(normalized.slice(0, 2), 16);
    g = parseInt(normalized.slice(2, 4), 16);
    b = parseInt(normalized.slice(4, 6), 16);
  } else {
    throw new Error(`withOpacity: invalid hex "${hex}"`);
  }

  if ([r, g, b].some(n => Number.isNaN(n))) {
    throw new Error(`withOpacity: invalid hex "${hex}"`);
  }

  return `rgba(${r}, ${g}, ${b}, ${clamped})`;
}
