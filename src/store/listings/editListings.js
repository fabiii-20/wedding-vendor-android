import {
  EDIT_ADD_DAY,
  EDIT_ADD_DAY_WITH_INTERVALS,
  EDIT_ADD_NEW_INTERVALS,
  EDIT_REMOVE_ALL_DAYSANDINTERVALS,
  EDIT_REMOVE_DAY_WITH_INTERVALS,
  EDIT_SLOTS_TEXTINPUT_INTERVALS,
  EDIT_UPDATE_INTERVALS,
  REMOVE_SCHEDULED_INTERVALS,
} from "../actions/EditListingActions/actiontypes";

const initialState = {
  editslotType: "",
  editIntervals: [],
};

const editListingreducer = (state = initialState, action) => {
  switch (action.type) {
    case EDIT_ADD_NEW_INTERVALS:
      return {
        ...state,
        editIntervals: action.payload,
      };

    case EDIT_UPDATE_INTERVALS:
      return {
        ...state,
        editIntervals: [...state.editIntervals, action.payload],
      };

    case REMOVE_SCHEDULED_INTERVALS:
      return {
        ...state,
        editIntervals: state.editIntervals.filter(
          (_, index) => index !== action.payload.index
        ),
      };

    case EDIT_ADD_DAY:
      return {
        ...state,
        editIntervals: state.editIntervals.map((day, dayIndex) => {
          if (dayIndex === action.payload.index) {
            return {
              ...day,
              day: day.day.includes(action.payload.value)
                ? day.day.filter((value) => value !== action.payload.value)
                : [...day.day, action.payload.value],
            };
          }
          return day;
        }),
      };

    case EDIT_ADD_DAY_WITH_INTERVALS:
      return {
        ...state,
        editIntervals: state.editIntervals.map((day, dayIndex) => {
          if (dayIndex === action.payload.index) {
            return {
              ...day,
              intervals: [...day.intervals, action.payload.value],
            };
          }
          return day;
        }),
      };

    case EDIT_REMOVE_DAY_WITH_INTERVALS:
      return {
        ...state,
        editIntervals: state.editIntervals.map((day, dayIndex) => {
          if (dayIndex === action.payload.index) {
            return {
              ...day,
              intervals: day.intervals.filter(
                (_, index) => index !== action.payload.intervalIndex
              ),
            };
          }
          return day;
        }),
      };

    case EDIT_REMOVE_ALL_DAYSANDINTERVALS:
      return {
        ...state,
        editIntervals: [],
      };

    case EDIT_SLOTS_TEXTINPUT_INTERVALS:
      return {
        ...state,
        editIntervals: state.editIntervals.map((day, dayIndex) => {
          if (dayIndex === action.payload.index) {
            return {
              ...day,
              intervals: day.intervals.map((interval, intervalIdx) => {
                if (intervalIdx === action.payload.intervalIndex) {
                  return {
                    ...interval,
                    [action.payload.key]: action.payload.value,
                  };
                }
                return interval;
              }),
            };
          }
          return day;
        }),
      };

    default:
      return state;
  }
};

export default editListingreducer;
