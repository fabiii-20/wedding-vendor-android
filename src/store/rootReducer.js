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
import CartItemsApiSlice from "./cart/fetchCartItems";
import deleteCartItemsApiSlice from "./cart/deleteCartItems";
import CustomerApiSlice from "./customers/fetchCustomer";
import createBookingsApiSlice from "./bookings/createBooking";
import updatecustomPricesApiSlice from "./listings/updateCustomprice";
import createTransactionsApiSlice from "./transactions/createTranactions";
import changePasswordsApiSlice from "./profiles/changePassword";
import userProfileApiSlice from "./profiles/getuserProfile";
import changeuserProfileDetailsApiSlice from "./profiles/changeProfileDetails";
import CreatecustomerApiSlice from "./customers/createCustomer";
import fetchBookingReportsapiSlice from "./bookings/fetchbookingReports";
import fetchTransactionsApiSlice from "./transactions/fetchTransaction";
import fetcheventTypesApiSlice from "./constants/eventTypes";
import fetchamenitiesApiSlice from "./constants/amenities";
import updateCartItemsApiSlice from "./cart/updateCart";
import clearCartItemsApiSlice from "./cart/clearAllcartItems";
import updateBookingstatusApiSlice from "./bookings/updateBookingStatus";
import EnquiriesApiSlice from "./enquiries/fetchenquiries";
import EnquiriesDetailsApiSlice from "./enquiries/fetchEnquiresDetails";
import updateEnquiriesStatus from "./enquiries/updateEnquiryStatus";
import EnquiryFiltersreducer from "./enquiries/filterEnquiry";
import createEnquiryApiSlice from "./enquiries/createEnquires";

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
  CartItems: CartItemsApiSlice,
  deleteCartItems: deleteCartItemsApiSlice,
  CustomerData: CustomerApiSlice,
  createBookings: createBookingsApiSlice,
  updateCustomPrices: updatecustomPricesApiSlice,
  createTransactions: createTransactionsApiSlice,
  changePassword: changePasswordsApiSlice,
  userProfile: userProfileApiSlice,
  changeUserProfileDetails: changeuserProfileDetailsApiSlice,
  createCustomer: CreatecustomerApiSlice,
  BookingReports: fetchBookingReportsapiSlice,
  FetchTransactions: fetchTransactionsApiSlice,
  FetchEventTypes: fetcheventTypesApiSlice,
  FetchAmenities: fetchamenitiesApiSlice,
  updateCartItems: updateCartItemsApiSlice,
  clearCartAllItems: clearCartItemsApiSlice,
  updateBookingStatus: updateBookingstatusApiSlice,
  Enquiries: EnquiriesApiSlice,
  EnquiriesDetails: EnquiriesDetailsApiSlice,
  updateEnquiries: updateEnquiriesStatus,
  filterEnquires: EnquiryFiltersreducer,
  createEnquiries: createEnquiryApiSlice,
});

const rootReducer = (state, action) => {
  if (action.type === "RESET_STORE") {
    state = undefined;
  }
  return appReducer(state, action);
};

export default rootReducer;
