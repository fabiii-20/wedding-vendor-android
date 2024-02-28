import { combineReducers } from "@reduxjs/toolkit";
import signUpreducer from "./auth/signupForm";
import authSlice from "./auth/authSlice";
import listingApiSlice from "./listings/fetchListings";
import reverseGeoCodeslice from "./location/reverseGeocode";
import catergoryListslice from "./categories/catergoryListslice";
import categoryQuestionsApiSlice from "./categories/categoryQuestionslice";

const appReducer = combineReducers({
  auth: authSlice,
  signupForm: signUpreducer,
  Listings: listingApiSlice,
  reverseGeocoding: reverseGeoCodeslice,
  CategoryList: catergoryListslice,
  CategoryQuestions: categoryQuestionsApiSlice,
});

const rootReducer = (state, action) => {
  if (action.type === "RESET_STORE") {
    state = undefined;
  }
  return appReducer(state, action);
};

export default rootReducer;
