import {
  DELETE_INPUT_FILTERS_ENQUIRY,
  UPDATE_INPUT_FILTERS_ENQUIRY,
} from "./actionTypes";

export const FilterEnquiryUpdateForms = (key, value) => {
  return {
    type: UPDATE_INPUT_FILTERS_ENQUIRY,
    payload: { key, value },
  };
};

export const FilterEnquiryClearForms = () => ({
  type: DELETE_INPUT_FILTERS_ENQUIRY,
});
