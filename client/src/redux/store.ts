import { configureStore } from "@reduxjs/toolkit";

import productReducer from "./slice/products";
import userReducer from "./slice/user";
import orderReducer from "./slice/orders";
import { saveToStorage } from "./storage";

const store = configureStore({
  reducer: {
    products: productReducer,
    users: userReducer,
    orders: orderReducer,
  },
});

// Save cart, favorites and user whenever they change
let previous = store.getState();
store.subscribe(() => {
  const state = store.getState();
  if (state.products.cart !== previous.products.cart) {
    saveToStorage("cart", state.products.cart);
  }
  if (state.products.favorites !== previous.products.favorites) {
    saveToStorage("favorites", state.products.favorites);
  }
  if (state.users.userInformation !== previous.users.userInformation) {
    saveToStorage("user", state.users.userInformation);
  }
  previous = state;
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
