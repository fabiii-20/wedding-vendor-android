import {
  DELETE_INPUT_FILTERS_ENQUIRY,
  UPDATE_INPUT_FILTERS_ENQUIRY,
} from "../actions/enquiryActions/actionTypes";

const initialState = {
  filterlistingId: null,
  status: null,
};

const EnquiryFiltersreducer = (state = initialState, action) => {
  switch (action.type) {
    case UPDATE_INPUT_FILTERS_ENQUIRY:
      return {
        ...state,
        [action.payload.key]: action.payload.value,
      };

    case DELETE_INPUT_FILTERS_ENQUIRY:
      return initialState;

    default:
      return state;
  }
};

export default EnquiryFiltersreducer;
