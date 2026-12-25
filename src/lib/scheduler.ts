export interface MeetingDayOption {
  id: string;
  dayShort: string;
  dateShort: string;
  fullDateLabel: string;
  soonest?: boolean;
  slots: {
    morning: string[];
    afternoon: string[];
  };
}

export const MEETING_DAYS: MeetingDayOption[] = [
  {
    id: "2026-12-29",
    dayShort: "TUE",
    dateShort: "Dec 29",
    fullDateLabel: "Tuesday, December 29",
    soonest: true,
    slots: {
      morning: ["9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM"],
      afternoon: ["1:00 PM", "1:30 PM", "2:00 PM", "3:00 PM", "3:30 PM"],
    },
  },
  {
    id: "2027-01-04",
    dayShort: "MON",
    dateShort: "Jan 4",
    fullDateLabel: "Monday, January 4",
    slots: {
      morning: ["9:00 AM", "9:30 AM", "11:00 AM", "11:30 AM"],
      afternoon: ["1:30 PM", "2:30 PM", "3:00 PM", "4:00 PM"],
    },
  },
  {
    id: "2027-01-05",
    dayShort: "TUE",
    dateShort: "Jan 5",
    fullDateLabel: "Tuesday, January 5",
    slots: {
      morning: ["9:30 AM", "10:30 AM", "11:00 AM"],
      afternoon: ["1:00 PM", "2:00 PM", "3:30 PM", "4:00 PM"],
    },
  },
  {
    id: "2027-01-06",
    dayShort: "WED",
    dateShort: "Jan 6",
    fullDateLabel: "Wednesday, January 6",
    slots: {
      morning: ["9:00 AM", "10:00 AM", "10:30 AM"],
      afternoon: ["1:00 PM", "2:30 PM", "3:00 PM", "4:30 PM"],
    },
  },
  {
    id: "2027-01-07",
    dayShort: "THU",
    dateShort: "Jan 7",
    fullDateLabel: "Thursday, January 7",
    slots: {
      morning: ["9:30 AM", "10:00 AM", "11:30 AM"],
      afternoon: ["1:30 PM", "2:00 PM", "3:00 PM", "4:00 PM"],
    },
  },
  {
    id: "2027-01-08",
    dayShort: "FRI",
    dateShort: "Jan 8",
    fullDateLabel: "Friday, January 8",
    slots: {
      morning: ["9:00 AM", "10:00 AM", "11:00 AM"],
      afternoon: ["1:00 PM", "1:30 PM", "2:30 PM"],
    },
  },
];
