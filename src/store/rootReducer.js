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
import updateBlockedDatesapislice from "./listings/updateBlockedDates";
import editListingreducer from "./listings/editListings";
import updateScheduledDatesApiSlice from "./listings/scheduleListing_slice";
import updatelistingApiSlice from "./listings/updateListings";
import deleteListingsapiSlice from "./listings/deleteListings";
import bookingsApiSlice from "./bookings/bookings";
import fetchBookingDetailsapiSlice from "./bookings/fetchBookingdetails";
import bookingFiltersreducer from "./bookings/filterBookings";
import createCartApiSlice from "./cart/createCart";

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
  updateblockedDates: updateBlockedDatesapislice,
  editListings: editListingreducer,
  updateScheduledListings: updateScheduledDatesApiSlice,
  updateListings: updatelistingApiSlice,
  DeleteListings: deleteListingsapiSlice,
  BookingsList: bookingsApiSlice,
  BookingDetails: fetchBookingDetailsapiSlice,
  filtersBookings: bookingFiltersreducer,
  createCart: createCartApiSlice,
});

const rootReducer = (state, action) => {
  if (action.type === "RESET_STORE") {
    state = undefined;
  }
  return appReducer(state, action);
};

export default rootReducer;
