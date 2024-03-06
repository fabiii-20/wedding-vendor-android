import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";
import authService from "../../services/auth/authServices";
import { Toast } from "react-native-toast-notifications";
import { resetStore } from "../actions/resetStore";

export const userRegister = createAsyncThunk(
  "auth/userRegister",
  async (token, { rejectWithValue }) => {
    try {
      const { data } = await authService.userRegister(token);
      await AsyncStorage.setItem("userToken", JSON.stringify(data));
      return data;
    } catch (error) {
      Toast.show(error);
      return rejectWithValue(error);
    }
  }
);

export const userLoginwithId = createAsyncThunk(
  "auth/userLoginwithId",
  async (token, { rejectWithValue }) => {
    try {
      const { data } = await authService.LoginwithID(token);
      await AsyncStorage.setItem("userToken", JSON.stringify(data));
      return data;
    } catch (error) {
      Toast.show(error);
      return rejectWithValue(error);
    }
  }
);

export const getTokenFromAsyncStorage = createAsyncThunk(
  "auth/getTokenFromAsyncStorage",
  async () => {
    const result = await AsyncStorage.getItem("userToken");
    const token = JSON.parse(result);
    return token;
  }
);

export const logout = createAsyncThunk(
  "auth/logout",
  async (_, { dispatch }) => {
    await AsyncStorage.removeItem("userToken");
    dispatch(resetStore());
    return null;
  }
);

export const authSlice = createSlice({
  name: "auth",
  initialState: {
    token: null,
    isAuthenticated: false,
    isLoading: false,
    isAuthLoading: false,
    authError: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getTokenFromAsyncStorage.pending, (state) => {
        state.isAuthLoading = true;
      })
      .addCase(getTokenFromAsyncStorage.fulfilled, (state, action) => {
        state.token = action.payload;
        state.isAuthenticated = !!action.payload;
        state.isAuthLoading = false;
      })
      .addCase(getTokenFromAsyncStorage.rejected, (state, action) => {
        state.isAuthLoading = false;
        state.authError = action.error.message;
      })

      //register
      .addCase(userRegister.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(userRegister.fulfilled, (state, action) => {
        state.token = action.payload;
        state.isAuthenticated = !!action.payload;
        state.isLoading = false;
      })
      .addCase(userRegister.rejected, (state, action) => {
        state.authError = action.payload;
        state.isLoading = false;
      })

      //login
      .addCase(userLoginwithId.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(userLoginwithId.fulfilled, (state, action) => {
        state.token = action.payload;
        state.isAuthenticated = !!action.payload;
        state.isLoading = false;
      })
      .addCase(userLoginwithId.rejected, (state, action) => {
        state.authError = action.payload;
        state.isLoading = false;
      });

    //   .addCase(logout.pending, (state) => {
    //     state.isLoading = true;
    //   })
    //   .addCase(logout.fulfilled, (state) => {
    //     state.token = null;
    //     state.isAuthenticated = false;
    //     state.isLoading = false;
    //   })
    //   .addCase(logout.rejected, (state, action) => {
    //     state.authError = action.error.message;
    //     state.isLoading = false;
    //   });
    //
  },
});

export default authSlice.reducer;
