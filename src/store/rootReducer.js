import { combineReducers } from "@reduxjs/toolkit";
import signUpreducer from "./auth/signupForm";
import authSlice from "./auth/authSlice";
import listingApiSlice from "./listings/fetchListings";

const appReducer = combineReducers({
  auth: authSlice,
  signupForm: signUpreducer,
  Listings: listingApiSlice,
});

const rootReducer = (state, action) => {
  if (action.type === "RESET_STORE") {
    state = undefined;
  }
  return appReducer(state, action);
};

export default rootReducer;
