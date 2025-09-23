import { DayOfWeekEnum } from "../types";

export function convertShiftToTime(shift: string): string {
  switch (shift) {
    case '1':
      return "07:15 - 09:15";
    case '2':
      return "09:30 - 11:30";
    case '3':
      return "13:00 - 15:00";
    case '4':
      return "15:15 - 17:15";
    case '5':
      return "17:30 - 19:30";
    case '6':
      return "19:45 - 21:45";
    default:
      return shift;
  }
}

export const shiftColors: Record<string, string> = {
  "1": "red",
  "2": "blue",
  "3": "green",
  "4": "orange",
  "5": "purple",
  "6": "cyan",
};

export const DayOfWeekLabels: Record<DayOfWeekEnum, string> = {
  [DayOfWeekEnum.MON]: "Thứ 2",
  [DayOfWeekEnum.TUE]: "Thứ 3",
  [DayOfWeekEnum.WED]: "Thứ 4",
  [DayOfWeekEnum.THU]: "Thứ 5",
  [DayOfWeekEnum.FRI]: "Thứ 6",
  [DayOfWeekEnum.SAT]: "Thứ 7",
  [DayOfWeekEnum.SUN]: "Chủ nhật",
};
