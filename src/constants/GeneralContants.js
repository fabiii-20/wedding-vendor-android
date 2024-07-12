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
    title: "Custom",
    image: images.custompriceIcon,
    onNext: "CustomListings",
  },
  {
    title: "Block date",
    image: images.blockedIcon,
    onNext: "BlockedListing",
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

export const paymentMethod = [
  {
    value: "online",
  },
  {
    value: "offline",
  },
];

export const paymentStatus = [
  {
    value: "Pending",
  },
  {
    value: "Completed",
  },
  {
    value: "Rejected",
  },
];

export const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const queryStatus = [
  {
    label: "Pending",
    value: "Pending",
  },
  {
    label: "Completed",
    value: "Completed",
  },
  {
    label: "Processing",
    value: "Processing",
  },
  {
    label: "Rejected",
    value: "Rejected",
  },
];
