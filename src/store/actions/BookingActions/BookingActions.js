import {
  DELETE_INPUT_FILTERS_BOOKINGS,
  UPDATE_INPUT_FILTERS_BOOKINGS,
} from "./actionTypes";

export const FilterBookingsUpdateForms = (key, value) => {
  return {
    type: UPDATE_INPUT_FILTERS_BOOKINGS,
    payload: { key, value },
  };
};

export const FilterBookingsClearForms = () => ({
  type: DELETE_INPUT_FILTERS_BOOKINGS,
});
