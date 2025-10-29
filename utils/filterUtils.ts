import {
  getEndOfDay,
  getEndOfMonth,
  getStartOfMonth,
  getStartOfWeek,
} from "./dateUtils";

export type FilterPeriod = "week" | "month" | "all";

export interface DateRange {
  start: Date;
  end: Date;
}

export const getDateRangeForPeriod = (period: FilterPeriod): DateRange => {
  const now = new Date();
  const endOfToday = getEndOfDay(now);

  switch (period) {
    case "week":
      return {
        start: getStartOfWeek(now),
        end: endOfToday,
      };
    case "month":
      return {
        start: getStartOfMonth(now),
        end: getEndOfMonth(now),
      };
    case "all":
      return {
        start: new Date(2020, 0, 1), // Far past date
        end: endOfToday,
      };
    default:
      return {
        start: getStartOfMonth(now),
        end: getEndOfMonth(now),
      };
  }
};

export const getPeriodLabel = (period: FilterPeriod): string => {
  switch (period) {
    case "week":
      return "This Week";
    case "month":
      return "This Month";
    case "all":
      return "All Time";
    default:
      return "This Month";
  }
};
