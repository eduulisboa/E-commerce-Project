import { PayloadAction, createSlice } from "@reduxjs/toolkit";

import { User } from "../../types/type";
import { loadFromStorage } from "../storage";
import { TOKEN_KEY } from "../../api";

type InitialState = {
  userInformation: User | null;
};

const initialState: InitialState = {
  // Only restore the user if we still have a token for them
  userInformation: localStorage.getItem(TOKEN_KEY)
    ? loadFromStorage<User | null>("user", null)
    : null,
};

const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    setUserData: (state, action: PayloadAction<User>) => {
      state.userInformation = action.payload;
    },
    logout: (state) => {
      state.userInformation = null;
    },
  },
});

export const userActions = userSlice.actions;
const userReducer = userSlice.reducer;
export default userReducer;
