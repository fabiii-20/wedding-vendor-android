import { combineReducers } from "@reduxjs/toolkit";
import signUpreducer from "./auth/signupForm";
import authSlice from "./auth/authSlice";
import listingApiSlice from "./listings/fetchListings";
import reverseGeoCodeslice from "./location/reverseGeocode";
import catergoryListslice from "./categories/catergoryListslice";
import categoryQuestionsApiSlice from "./categories/categoryQuestionslice";
import fileManagerSlice from "./auth/auth_uploadImg";
import createlistingApiSlice from "./listings/createListing";
import fetchlistingDetailsapiSlice from "./listings/fetchListingDetails";

const appReducer = combineReducers({
  auth: authSlice,
  signupForm: signUpreducer,
  Listings: listingApiSlice,
  reverseGeocoding: reverseGeoCodeslice,
  CategoryList: catergoryListslice,
  CategoryQuestions: categoryQuestionsApiSlice,
  fileManager: fileManagerSlice,
  createListings: createlistingApiSlice,
  ListingDetails: fetchlistingDetailsapiSlice,
});

const rootReducer = (state, action) => {
  if (action.type === "RESET_STORE") {
    state = undefined;
  }
  return appReducer(state, action);
};

export default rootReducer;
