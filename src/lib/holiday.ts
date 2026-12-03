// Midnight in mainland Spain: the greeting is no longer shown on January 10.
export const holidayEnd = Date.parse("2027-01-10T00:00:00+01:00");

export function isHolidayGreetingVisible(now: number): boolean {
  return now < holidayEnd;
}