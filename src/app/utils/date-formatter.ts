import { Language } from '../services/translation.service';

export function formatIsoDate(
  isoDate: string,
  lang: Language,
  style: 'month-year' | 'full' = 'month-year',
): string {
  if (!isoDate) {
    return '';
  }

  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }

  const locale = lang === 'pt' ? 'pt-BR' : 'en-US';
  const options: Intl.DateTimeFormatOptions =
    style === 'full'
      ? { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' }
      : { month: 'short', year: 'numeric', timeZone: 'UTC' };

  return new Intl.DateTimeFormat(locale, options).format(parsed);
}
