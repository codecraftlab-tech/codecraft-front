import { parseISO, isValid, isBefore, subDays } from "date-fns";

export function isValidBirthDate(value?: string): boolean {
  if (!value) return false;

  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  const date = parseISO(value);

  if (!isValid(date)) return false;

  const yesterday = subDays(new Date(), 1);
  return isBefore(date, yesterday);
}
