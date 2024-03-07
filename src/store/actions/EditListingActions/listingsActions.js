import {
  EDIT_ADD_DAY,
  EDIT_ADD_DAY_WITH_INTERVALS,
  EDIT_ADD_NEW_INTERVALS,
  EDIT_REMOVE_ALL_DAYSANDINTERVALS,
  EDIT_REMOVE_DAY_WITH_INTERVALS,
  EDIT_SLOTS_TEXTINPUT_INTERVALS,
  EDIT_UPDATE_INTERVALS,
  REMOVE_SCHEDULED_INTERVALS,
} from "./actiontypes";

export const editaddnewIntervals = (item) => {
  return {
    type: EDIT_ADD_NEW_INTERVALS,
    payload: item,
  };
};

export const editupdateScheduleIntervals = (item) => {
  return {
    type: EDIT_UPDATE_INTERVALS,
    payload: item,
  };
};

export const editremoveScheduleIntervals = (index) => {
  return {
    type: REMOVE_SCHEDULED_INTERVALS,
    payload: { index },
  };
};

export const editDayWithIntervals = (index, value) => ({
  type: EDIT_ADD_DAY_WITH_INTERVALS,
  payload: { index, value },
});

export const editDay = (index, key, value) => ({
  type: EDIT_ADD_DAY,
  payload: { index, key, value },
});

export const editremoveDayWithIntervals = (index, intervalIndex) => {
  return {
    type: EDIT_REMOVE_DAY_WITH_INTERVALS,
    payload: { index, intervalIndex },
  };
};

export const editremoveAllDayandIntervals = () => {
  return {
    type: EDIT_REMOVE_ALL_DAYSANDINTERVALS,
  };
};

export const editIntervalstextInputs = (key, index, intervalIndex, value) => {
  return {
    type: EDIT_SLOTS_TEXTINPUT_INTERVALS,
    payload: { key, index, intervalIndex, value },
  };
};
