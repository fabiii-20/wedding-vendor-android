import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { ToastAndroid, Platform } from "react-native";
// import { Toast } from "react-native-toast-notifications";
// import { resetStore } from "../Store/actions/resetStore";

let store;

export const injectStore = (_store) => {
  store = _store;
};

const TOKEN_PAYLOAD_KEY = "authorization";
let showToast = false;

const axiosInstance = axios.create({
  baseURL: "https://weddingtestapi.riolabz.com/api/v1",
  timeout: 60000,
});

// const axiosInstance = axios.create({
//   baseURL: "https://auction.riolabz.com/v1",
//   timeout: 60000,
// });

axiosInstance.interceptors.request.use(
  async (config) => {
    showToast = false;
    const token = await getToken();
    if (token) {
      config.headers[TOKEN_PAYLOAD_KEY] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.message.includes("Network Error")) {
      const msg = "Network Error";
      if (!showToast) {
        // Toast.show("Network Error! Please Turn On Network Connection");
        showToast = true;
      }
      return Promise.reject(msg);
    }

    if (error.response) {
      const customError = error.response;
      if (Array.isArray(customError.data.message)) {
        const msg = customError.data.message.join(", ");
        return Promise.reject(msg);
      } else if (typeof customError.data.message === "string") {
        const msg = customError.data.message;
        if (msg === "Unauthorized") {
          //   logoutUser();
          //   Toast.show("Session expired");
        }

        return Promise.reject(msg);
      } else {
        return Promise.reject("An error occurred! try again");
      }
    }
    return Promise.reject(error);
  }
);

const getToken = async () => {
  const token = await AsyncStorage.getItem("userToken");
  const parsedToken = JSON.parse(token);
  if (parsedToken && parsedToken.sessionToken) {
    return parsedToken.sessionToken;
  }

  return null;
};

const logoutUser = async () => {
  if (store) {
    store?.dispatch(resetStore());
    console.log("sesion ends");
  }
  await AsyncStorage.removeItem("userToken");
  console.log("async aslo removed");
};

export default axiosInstance;
