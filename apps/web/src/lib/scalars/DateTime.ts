export type DateTime = string & { readonly __brand: 'DateTime' };

export const toDateTime = (date: Date): DateTime => date.toISOString() as DateTime;

export const fromDateTime = (value: DateTime): Date => new Date(value);

const dateFormat = new Intl.DateTimeFormat('pl-PL', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
});

export const formatDate = (value: DateTime): string => dateFormat.format(fromDateTime(value));
