import { formatIsoDate } from './date-formatter';

describe('formatIsoDate', () => {
  it('should return empty string for empty input', () => {
    expect(formatIsoDate('', 'pt')).toBe('');
  });

  it('should return original string for invalid date', () => {
    expect(formatIsoDate('not-a-date', 'pt')).toBe('not-a-date');
  });

  it('should format valid ISO dates in Portuguese and English without timezone day shift', () => {
    const ptFull = formatIsoDate('2026-11-12', 'pt', 'full');
    const enFull = formatIsoDate('2026-11-12', 'en', 'full');

    expect(ptFull).toContain('2026');
    expect(ptFull).toContain('12');
    expect(enFull).toContain('2026');
    expect(enFull).toContain('12');
  });
});
