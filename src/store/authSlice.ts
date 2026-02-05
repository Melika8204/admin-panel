import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import Cookies from "universal-cookie";

const cookies = new Cookies();



export interface User {
  name?: string;
  emailOrPhone: string;
  role: "admin" | "user";
  avatar?: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}



const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
};

const savedUser = cookies.get("user");
if (savedUser) {
  initialState.user = savedUser;
  initialState.isAuthenticated = true;
}


const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      state.isAuthenticated = true;

      cookies.set("user", action.payload, {
        path: "/",
        maxAge: 24 * 60 * 60, 
      });
    },

    updateProfile: (state, action: PayloadAction<Partial<User>>) => {
      if (!state.user) return;

      state.user = {
        ...state.user,
        ...action.payload,
      };

      cookies.set("user", state.user, {
        path: "/",
        maxAge: 24 * 60 * 60,
      });
    },

    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;

      cookies.remove("user", { path: "/" });
    },
  },
});


export const { loginSuccess, updateProfile, logout } = authSlice.actions;
export default authSlice.reducer;
