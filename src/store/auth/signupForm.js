import {
  REGISTER_UPDATE_FORMS,
  REGISTER_UPDATE_IMAGES,
  REGISTER_REMOVE_IMAGES,
  REGISTER_UPDATE_ADDONS,
  REGISTER_UPDATE_TEXTINPUT_ADDONS,
  REMOVE_SELECTED_ADDONS,
  REGISTER_UPDATE_LINKS,
  REMOVE_SELECTED_LINKS,
  REGISTER_UPDATE_TEXTINPUT_LINKS,
  REGISTER_REMOVE_AMENITIES,
  REGISTER_UPDATE_AMENITIES,
  REGISTER_UPDATE_SCHEDULE,
  REGISTER_UPDATE_TEXTINPUT_SCHEDULE,
  REMOVE_SELECTED_SCHEDULE,
  REGISTER_CATERGORY_ANSWERS,
  CLEAR_CATEGORY_QUESTIONS,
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
} from "../actions/actiontypes";

const initialState = {
  name: "",
  email: "",
  phoneNo: "",
  password: "",
  confirmPassword: "",
  categoryName: "",
  venueName: "",
  description: "",
  price: "",
  advanceAmount: "",
  selectedImages: [],
  location: null,
  selectedAddons: [],
  links: [],
  amenities: [],
  categoryQuestions: [],
  daysWithIntervals: [],
  eventTypes: [],
};

const signUpreducer = (state = initialState, action) => {
  switch (action.type) {
    case REGISTER_UPDATE_FORMS:
      return {
        ...state,
        [action.payload.key]: action.payload.value,
      };

    case REGISTER_UPDATE_IMAGES:
      return {
        ...state,
        selectedImages: [action.payload, ...state.selectedImages],
      };

    case REGISTER_REMOVE_IMAGES:
      return {
        ...state,
        selectedImages: state.selectedImages.filter(
          (item) => item.url !== action.payload
        ),
      };

    case REGISTER_UPDATE_ADDONS:
      return {
        ...state,
        selectedAddons: [...state.selectedAddons, action.payload],
      };

    case REGISTER_UPDATE_TEXTINPUT_ADDONS:
      return {
        ...state,
        selectedAddons: state.selectedAddons.map((addon, index) => {
          if (index === action.payload.index) {
            return {
              ...addon,
              [action.payload.key]: action.payload.value,
            };
          }
          return addon;
        }),
      };

    case REMOVE_SELECTED_ADDONS:
      return {
        ...state,
        selectedAddons: state.selectedAddons.filter(
          (_, index) => index !== action.payload.index
        ),
      };

    //
    case REGISTER_UPDATE_LINKS:
      return {
        ...state,
        links: [...state.links, action.payload],
      };

    case REGISTER_UPDATE_TEXTINPUT_LINKS:
      return {
        ...state,
        links: state.links.map((addon, index) => {
          if (index === action.payload.index) {
            return {
              ...addon,
              [action.payload.key]: action.payload.value,
            };
          }
          return addon;
        }),
      };

    case REMOVE_SELECTED_LINKS:
      return {
        ...state,
        links: state.links.filter((_, index) => index !== action.payload.index),
      };
    //
    case REGISTER_UPDATE_AMENITIES:
      return {
        ...state,
        amenities: action.payload,
      };

    case REGISTER_REMOVE_AMENITIES:
      return {
        ...state,
        amenities: state.amenities.filter(
          (_, index) => index !== action.payload.index
        ),
      };

    //
    case REGISTER_CATERGORY_ANSWERS:
      const { question, answer, type } = action.payload;

      const existingQuestionIndex = state.categoryQuestions.findIndex(
        (item) => item.question === question
      );

      if (existingQuestionIndex !== -1) {
        // If the question exists, update the answer
        return {
          ...state,
          categoryQuestions: state.categoryQuestions.map((item, index) => {
            if (index === existingQuestionIndex) {
              return {
                ...item,
                answer:
                  type === "checkbox"
                    ? item.answer.includes(answer)
                      ? item.answer.filter((value) => value !== answer)
                      : [...item.answer, answer]
                    : [answer],
              };
            }
            return item;
          }),
        };
      } else {
        // If the question doesn't exist, add a new entry
        return {
          ...state,
          categoryQuestions: [
            ...state.categoryQuestions,
            {
              question: question,
              answer: [answer],
            },
          ],
        };
      }

    case CLEAR_CATEGORY_QUESTIONS:
      return {
        ...state,
        categoryQuestions: [],
      };

    //for slots

    case REGISTER_UPDATE_SCHEDULE:
      return {
        ...state,
        daysWithIntervals: [...state.daysWithIntervals, action.payload],
      };

    case REMOVE_SELECTED_SCHEDULE:
      return {
        ...state,
        daysWithIntervals: state.daysWithIntervals.filter(
          (_, index) => index !== action.payload.index
        ),
      };

    case ADD_DAY:
      return {
        ...state,
        daysWithIntervals: state.daysWithIntervals.map((day, dayIndex) => {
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

    case ADD_DAY_WITH_INTERVALS:
      return {
        ...state,
        daysWithIntervals: state.daysWithIntervals.map((day, dayIndex) => {
          if (dayIndex === action.payload.index) {
            return {
              ...day,
              intervals: [...day.intervals, action.payload.value],
            };
          }
          return day;
        }),
      };

    case REMOVE_DAY_WITH_INTERVALS:
      return {
        ...state,
        daysWithIntervals: state.daysWithIntervals.map((day, dayIndex) => {
          console.log(dayIndex, action.payload.index, action.payload);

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

    case REMOVE_ALL_DAYSANDINTERVALS:
      return {
        ...state,
        daysWithIntervals: [],
      };

    case REGISTER_SLOTS_TEXTINPUT_INTERVALS:
      return {
        ...state,
        daysWithIntervals: state.daysWithIntervals.map((day, dayIndex) => {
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

    //eventtypes
    case REGISTER_UPDATE_EVENTTYPES:
      return {
        ...state,
        eventTypes: action.payload,
      };

    // case REGISTER_REMOVE_EVENTTYPES:
    //   return {
    //     ...state,
    //     eventTypes: state.eventTypes.filter(
    //       (_, index) => index !== action.payload.index
    //     ),
    //   };

    case REGISTER_EMPTY_FORM:
      return {
        name: "",
        email: "",
        phoneNo: "",
        password: "",
        confirmPassword: "",
        categoryName: "",
        venueName: "",
        description: "",
        price: "",
        advanceAmount: "",
        selectedImages: [],
        location: null,
        selectedAddons: [],
        links: [],
        amenities: [],
        categoryQuestions: [],
        daysWithIntervals: [],
        eventTypes: [],
      };

    default:
      return state;
  }
};

export default signUpreducer;
