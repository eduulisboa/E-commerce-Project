import { PayloadAction, createSlice } from "@reduxjs/toolkit";

import { Order } from "../../types/type";

type InitialState = {
  orderList: Order[];
  isLoading: boolean;
  error: string | null;
};

const initialState: InitialState = {
  orderList: [],
  isLoading: false,
  error: null,
};

const orderSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    setLoading: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    setOrderList: (state, action: PayloadAction<Order[]>) => {
      state.orderList = action.payload;
      state.isLoading = false;
    },
    clearOrders: (state) => {
      state.orderList = [];
    },
  },
});

export const orderActions = orderSlice.actions;
const orderReducer = orderSlice.reducer;
export default orderReducer;
