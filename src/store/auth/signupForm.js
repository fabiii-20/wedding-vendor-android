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
} from "../actions/actiontypes";

const initialState = {
  name: "",
  email: "",
  phoneNo: "",
  password: "",
  confirmPassword: "",

  selectedImages: [],
  location: null,
  selectedAddons: [
    {
      price: "",
      remarks: "",
      focused: true,
    },
  ],
  links: [
    {
      title: "",
      link: "",
      focused: true,
    },
  ],
  amenities: [],
  schedulePricing: [
    {
      date: new Date(),
      formatedDate: "",
      price: "",
    },
  ],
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
        selectedImages: [...state.selectedImages, action.payload],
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
        amenities: [...state.amenities, action.payload],
      };

    case REGISTER_REMOVE_AMENITIES:
      return {
        ...state,
        amenities: state.amenities.filter(
          (_, index) => index !== action.payload.index
        ),
      };

    //
    case REGISTER_UPDATE_SCHEDULE:
      return {
        ...state,
        schedulePricing: [...state.schedulePricing, action.payload],
      };

    case REGISTER_UPDATE_TEXTINPUT_SCHEDULE:
      return {
        ...state,
        schedulePricing: state.schedulePricing.map((addon, index) => {
          if (index === action.payload.index) {
            return {
              ...addon,
              [action.payload.key]: action.payload.value,
            };
          }
          return addon;
        }),
      };

    case REMOVE_SELECTED_SCHEDULE:
      return {
        ...state,
        schedulePricing: state.schedulePricing.filter(
          (_, index) => index !== action.payload.index
        ),
      };

    default:
      return state;
  }
};

export default signUpreducer;
