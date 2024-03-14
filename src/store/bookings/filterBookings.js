import {
  DELETE_INPUT_FILTERS_BOOKINGS,
  UPDATE_INPUT_FILTERS_BOOKINGS,
} from "../actions/BookingActions/actionTypes";

const initialState = {
  fromDate: null,
  toDate: null,
  listingId: null,
  tabName: null,
};

const bookingFiltersreducer = (state = initialState, action) => {
  switch (action.type) {
    case UPDATE_INPUT_FILTERS_BOOKINGS:
      return {
        ...state,
        [action.payload.key]: action.payload.value,
      };

    case DELETE_INPUT_FILTERS_BOOKINGS:
      return {
        ...state,
        fromDate: null,
        toDate: null,
        listingId: null,
      };

    default:
      return state;
  }
};

export default bookingFiltersreducer;
