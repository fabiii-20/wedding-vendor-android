import images from "./images";

export const EDIT_CONSTANTS = [
  {
    title: "Edit",
    image: images.editIcon,
    onNext: "EditListings",
  },
  {
    title: "Schedule",
    image: images.scheduleIcon,
    onNext: "EditScheduleListings",
  },
  {
    title: "Blocked",
    image: images.blockedIcon,
    onNext: "BlockedListing",
  },
  {
    title: "Delete",
    image: images.deleteIcon,
    onNext: "DeleteListings",
  },
];

export const items = [
  {
    label: "Time",
    value: "Time",
  },
  {
    label: "Slot",
    value: "Slot",
  },
];

export const daysOfWeek = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
