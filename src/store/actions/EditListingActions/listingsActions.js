import {
  EDIT_ADD_DAY,
  EDIT_ADD_DAY_WITH_INTERVALS,
  EDIT_ADD_NEW_INTERVALS,
  EDIT_CLEAR_CATEGORY_QUESTIONS,
  EDIT_FETCH_LISTINGS_FROM_API,
  EDIT_REGISTER_CATEGORY_ANSWERS,
  EDIT_REGISTER_REMOVE_AMENITIES,
  EDIT_REGISTER_REMOVE_IMAGES,
  EDIT_REGISTER_UPDATE_ADDONS,
  EDIT_REGISTER_UPDATE_AMENITIES,
  EDIT_REGISTER_UPDATE_EVENTTYPES,
  EDIT_REGISTER_UPDATE_FORMS,
  EDIT_REGISTER_UPDATE_IMAGES,
  EDIT_REGISTER_UPDATE_LINKS,
  EDIT_REGISTER_UPDATE_SCHEDULE,
  EDIT_REGISTER_UPDATE_TEXTINPUT_ADDONS,
  EDIT_REGISTER_UPDATE_TEXTINPUT_LINKS,
  EDIT_REMOVE_ALL_DAYSANDINTERVALS,
  EDIT_REMOVE_DAY_WITH_INTERVALS,
  EDIT_REMOVE_SELECTED_ADDONS,
  EDIT_REMOVE_SELECTED_LINKS,
  EDIT_REMOVE_SELECTED_SCHEDULE,
  EDIT_SLOTS_TEXTINPUT_INTERVALS,
  EDIT_UPDATE_INTERVALS,
  REMOVE_SCHEDULED_INTERVALS,
} from "./actiontypes";

export const editfetchlistingsApiData = (item, category) => ({
  type: EDIT_FETCH_LISTINGS_FROM_API,
  payload: { item, category },
});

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

//new
export const editRegisterUpdateForms = (key, value) => ({
  type: EDIT_REGISTER_UPDATE_FORMS,
  payload: { key, value },
});

export const editRegisterUpdateImages = (image) => ({
  type: EDIT_REGISTER_UPDATE_IMAGES,
  payload: image,
});

export const editRegisterRemoveImages = (item) => ({
  type: EDIT_REGISTER_REMOVE_IMAGES,
  payload: item,
});

export const editRegisterUpdateAddons = (item) => ({
  type: EDIT_REGISTER_UPDATE_ADDONS,
  payload: item,
});

export const editRegisterUpdateTextinputs = (index, key, value) => ({
  type: EDIT_REGISTER_UPDATE_TEXTINPUT_ADDONS,
  payload: { index, key, value },
});

export const editRemoveSelectedAddons = (index) => ({
  type: EDIT_REMOVE_SELECTED_ADDONS,
  payload: { index },
});

export const editRegisterUpdateSelectedLinks = (item) => ({
  type: EDIT_REGISTER_UPDATE_LINKS,
  payload: item,
});

export const editRegisterUpdateLinksInputs = (index, key, value) => ({
  type: EDIT_REGISTER_UPDATE_TEXTINPUT_LINKS,
  payload: { index, key, value },
});

export const editRemoveSelectedLinks = (index) => ({
  type: EDIT_REMOVE_SELECTED_LINKS,
  payload: { index },
});

export const editRegisterUpdateAmenities = (item) => ({
  type: EDIT_REGISTER_UPDATE_AMENITIES,
  payload: item,
});

export const editRemoveSelectedAmenities = (index) => ({
  type: EDIT_REGISTER_REMOVE_AMENITIES,
  payload: { index },
});

export const editRegisterUpdateScheduleListing = (item) => ({
  type: EDIT_REGISTER_UPDATE_SCHEDULE,
  payload: item,
});

export const editRemoveScheduleListing = (index) => ({
  type: EDIT_REMOVE_SELECTED_SCHEDULE,
  payload: { index },
});

export const editSetCategoryAnswers = (question, answer, type) => ({
  type: EDIT_REGISTER_CATEGORY_ANSWERS,
  payload: { question, answer, type },
});

export const editClearCategoryQuestions = () => ({
  type: EDIT_CLEAR_CATEGORY_QUESTIONS,
});

export const editupdateEventtypes = (item) => {
  return {
    type: EDIT_REGISTER_UPDATE_EVENTTYPES,
    payload: item,
  };
};
