import {
  REGISTER_UPDATE_FORMS,
  REGISTER_UPDATE_IMAGES,
  REGISTER_REMOVE_IMAGES,
  REGISTER_UPDATE_ADDONS,
  REGISTER_UPDATE_TEXTINPUT_ADDONS,
  REMOVE_SELECTED_ADDONS,
  REGISTER_UPDATE_LINKS,
  REMOVE_SELECTED_LINKS,
  REGISTER_UPDATE_AMENITIES,
  REGISTER_REMOVE_AMENITIES,
  REGISTER_UPDATE_SCHEDULE,
  REGISTER_UPDATE_TEXTINPUT_SCHEDULE,
  REMOVE_SELECTED_SCHEDULE,
  REGISTER_CATERGORY_ANSWERS,
  CLEAR_CATEGORY_QUESTIONS,
  REGISTER_UPDATE_TEXTINPUT_LINKS,
  ADD_DAY,
  ADD_INTERVAL,
  UPDATE_INTERVAL,
  REMOVE_INTERVAL,
  ADD_DAY_WITH_INTERVALS,
  REMOVE_DAY_WITH_INTERVALS,
  REMOVE_ALL_DAYSANDINTERVALS,
  REGISTER_SLOTS_TEXTINPUT_INTERVALS,
  REGISTER_UPDATE_EVENTTYPES,
  REGISTER_REMOVE_EVENTTYPES,
  REGISTER_EMPTY_FORM,
} from "./actiontypes";

export const registerUpdateForms = (key, value) => {
  return {
    type: REGISTER_UPDATE_FORMS,
    payload: { key, value },
  };
};

//for images
export const registerUpdateImages = (image) => {
  return {
    type: REGISTER_UPDATE_IMAGES,
    payload: image,
  };
};

export const registerRemoveImages = (item) => {
  return {
    type: REGISTER_REMOVE_IMAGES,
    payload: item,
  };
};
//for addons
export const registerUpdateAddons = (item) => {
  return {
    type: REGISTER_UPDATE_ADDONS,
    payload: item,
  };
};

export const registerUpdateTextinputs = (index, key, value) => {
  return {
    type: REGISTER_UPDATE_TEXTINPUT_ADDONS,
    payload: { index, key, value },
  };
};

export const removeSelectedAddons = (index) => {
  return {
    type: REMOVE_SELECTED_ADDONS,
    payload: { index },
  };
};
//for links
export const registerupdateSelectedLinks = (item) => {
  return {
    type: REGISTER_UPDATE_LINKS,
    payload: item,
  };
};

export const registerUpdatelinksinputs = (index, key, value) => {
  console.log();
  return {
    type: REGISTER_UPDATE_TEXTINPUT_LINKS,
    payload: { index, key, value },
  };
};

export const removeSelectedLinks = (index) => {
  return {
    type: REMOVE_SELECTED_LINKS,
    payload: { index },
  };
};
//for amenities
export const registerupdateamenities = (item) => {
  return {
    type: REGISTER_UPDATE_AMENITIES,
    payload: item,
  };
};

export const removeSelectedamenities = (index) => {
  return {
    type: REGISTER_REMOVE_AMENITIES,
    payload: { index },
  };
};

//for schedulelisting
export const registerupdateScheduleListing = (item) => {
  return {
    type: REGISTER_UPDATE_SCHEDULE,
    payload: item,
  };
};

export const removeScheduleListing = (index) => {
  return {
    type: REMOVE_SELECTED_SCHEDULE,
    payload: { index },
  };
};

//for catergoryn
export const setCategoryAnswers = (question, answer, type) => ({
  type: REGISTER_CATERGORY_ANSWERS,
  payload: { question, answer, type },
});

export const clearCategoryQuestions = () => ({
  type: CLEAR_CATEGORY_QUESTIONS,
});

//for slots
export const addDayWithIntervals = (index, value) => ({
  type: ADD_DAY_WITH_INTERVALS,
  payload: { index, value },
});

export const addDay = (index, key, value) => ({
  type: ADD_DAY,
  payload: { index, key, value },
});

export const removeDayWithIntervals = (index, intervalIndex) => {
  return {
    type: REMOVE_DAY_WITH_INTERVALS,
    payload: { index, intervalIndex },
  };
};

export const removeAllDayandIntervals = () => {
  return {
    type: REMOVE_ALL_DAYSANDINTERVALS,
  };
};

export const registerIntervalslottextInputs = (
  key,
  index,
  intervalIndex,
  value
) => {
  return {
    type: REGISTER_SLOTS_TEXTINPUT_INTERVALS,
    payload: { key, index, intervalIndex, value },
  };
};
//eventtypes
export const registerupdateEventtypes = (item) => {
  return {
    type: REGISTER_UPDATE_EVENTTYPES,
    payload: item,
  };
};

export const registerremoveEventtypes = (index) => {
  return {
    type: REGISTER_REMOVE_EVENTTYPES,
    payload: { index },
  };
};
// empty signup form

export const clearRegisterSignupForm = () => {
  return {
    type: REGISTER_EMPTY_FORM,
  };
};
