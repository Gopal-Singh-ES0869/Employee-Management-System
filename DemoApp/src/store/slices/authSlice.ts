import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AuthState } from "../../types";
import { authService } from "../../services/api";

const getInitialState = (): AuthState => {
  if (typeof window !== "undefined") {
    const currentUser = authService.getCurrentUser();
    if (currentUser) {
      return {
        isAuthenticated: true,
        user: currentUser.user,
        token: currentUser.token,
      };
    }
  }
  return {
    isAuthenticated: false,
    user: null,
    token: null,
  };
};

const authSlice = createSlice({
  name: "auth",
  initialState: getInitialState(),
  reducers: {
    loginStart: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;
    },
    loginSuccess: (
      state,
      action: PayloadAction<{
        user: { email: string; name: string };
        token: string;
      }>
    ) => {
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token;

      if (typeof window !== "undefined") {
        localStorage.setItem(
          "app_current_user",
          JSON.stringify(action.payload)
        );
      }
    },

    loginFailure: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;

      if (typeof window !== "undefined") {
        localStorage.removeItem("app_current_user");
      }
    },
  },
});

export const { loginStart, loginSuccess, loginFailure, logout } =
  authSlice.actions;
export default authSlice.reducer;
