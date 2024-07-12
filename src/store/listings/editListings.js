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
  EDIT_REGISTER_UPDATE_TEXTINPUT_ADDONS,
  EDIT_REGISTER_UPDATE_TEXTINPUT_LINKS,
  EDIT_REMOVE_ALL_DAYSANDINTERVALS,
  EDIT_REMOVE_DAY_WITH_INTERVALS,
  EDIT_REMOVE_SELECTED_ADDONS,
  EDIT_REMOVE_SELECTED_LINKS,
  EDIT_SLOTS_TEXTINPUT_INTERVALS,
  EDIT_UPDATE_INTERVALS,
  REMOVE_SCHEDULED_INTERVALS,
} from "../actions/EditListingActions/actiontypes";

const initialState = {
  editName: "",
  editcategoryName: "",
  editDescription: "",
  editprice: "",
  editadvanceAmount: "",
  editselectedImages: [],
  editLocation: null,
  editAddons: [],
  editlinks: [],
  editAmenities: [],
  editcategoryQuestions: [],
  editslotType: "",
  editIntervals: [],
  editcoordinates: {},
  editeventType: [],
};

const editListingreducer = (state = initialState, action) => {
  switch (action.type) {
    case EDIT_FETCH_LISTINGS_FROM_API:
      const { item, category } = action.payload;

      const filteredData = category.filter(
        (value) => value._id === item.category
      );
      const matchedObject = filteredData.length > 0 ? filteredData[0] : null;

      const imageUrls = item.images.map((url) => ({ url }));

      return {
        ...state,
        editName: item.name || "",
        editcategoryName: matchedObject || "",
        editDescription: item.description || "",
        editprice: item.price || "",
        editadvanceAmount: item.advanceAmount || "",
        editselectedImages: imageUrls || [],
        editLocation: item.address || null,
        editAddons: item.addOns || [],
        editlinks: item.videos || [],
        editAmenities:
          item.amenitiesNames?.map((item) => item?.amenityId) || [],
        editcategoryQuestions: item.categoryQuestions || [],
        editslotType: item.slotType || "",
        editIntervals: item.daysWithIntervals || [],
        editcoordinates: item?.location,
        editeventType: item?.eventTypes?.map((item) => item?.eventTypeId) || [],
      };

    case EDIT_REGISTER_UPDATE_FORMS:
      return {
        ...state,
        [action.payload.key]: action.payload.value,
      };

    case EDIT_REGISTER_UPDATE_IMAGES:
      return {
        ...state,
        editselectedImages: [action.payload, ...state.editselectedImages],
      };

    case EDIT_REGISTER_REMOVE_IMAGES:
      return {
        ...state,
        editselectedImages: state.editselectedImages.filter(
          (item) => item.url !== action.payload
        ),
      };

    case EDIT_REGISTER_UPDATE_ADDONS:
      return {
        ...state,
        editAddons: [...state.editAddons, action.payload],
      };

    case EDIT_REGISTER_UPDATE_TEXTINPUT_ADDONS:
      return {
        ...state,
        editAddons: state.editAddons.map((addon, index) => {
          if (index === action.payload.index) {
            return {
              ...addon,
              [action.payload.key]: action.payload.value,
            };
          }
          return addon;
        }),
      };

    case EDIT_REMOVE_SELECTED_ADDONS:
      return {
        ...state,
        editAddons: state.editAddons.filter(
          (_, index) => index !== action.payload.index
        ),
      };

    //
    case EDIT_REGISTER_UPDATE_LINKS:
      return {
        ...state,
        editlinks: [...state.editlinks, action.payload],
      };

    case EDIT_REGISTER_UPDATE_TEXTINPUT_LINKS:
      return {
        ...state,
        editlinks: state.editlinks.map((addon, index) => {
          if (index === action.payload.index) {
            return {
              ...addon,
              [action.payload.key]: action.payload.value,
            };
          }
          return addon;
        }),
      };

    case EDIT_REMOVE_SELECTED_LINKS:
      return {
        ...state,
        editlinks: state.editlinks.filter(
          (_, index) => index !== action.payload.index
        ),
      };
    //
    case EDIT_REGISTER_UPDATE_AMENITIES:
      return {
        ...state,
        editAmenities: action.payload,
      };

    case EDIT_REGISTER_REMOVE_AMENITIES:
      return {
        ...state,
        editAmenities: state.editAmenities.filter(
          (_, index) => index !== action.payload.index
        ),
      };

    case EDIT_REGISTER_CATEGORY_ANSWERS:
      const { question, answer, type } = action.payload;

      const existingQuestionIndex = state.editcategoryQuestions.findIndex(
        (item) => item.question === question
      );

      if (existingQuestionIndex !== -1) {
        // If the question exists, update the answer
        return {
          ...state,
          editcategoryQuestions: state.editcategoryQuestions.map(
            (item, index) => {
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
            }
          ),
        };
      } else {
        // If the question doesn't exist, add a new entry
        return {
          ...state,
          editcategoryQuestions: [
            ...state.editcategoryQuestions,
            {
              question: question,
              answer: [answer],
            },
          ],
        };
      }

    case EDIT_CLEAR_CATEGORY_QUESTIONS:
      return {
        ...state,
        editcategoryQuestions: [],
      };

    //old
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

    case EDIT_REGISTER_UPDATE_EVENTTYPES:
      return {
        ...state,
        editeventType: action.payload,
      };

    default:
      return state;
  }
};

export default editListingreducer;
