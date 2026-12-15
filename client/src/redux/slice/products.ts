import { PayloadAction, createSlice } from "@reduxjs/toolkit";

import { CartProduct, Product } from "../../types/type";
import { loadFromStorage } from "../storage";

type InitialState = {
  products: Product[];
  filteredProduct: Product[];
  searchQuery: string;
  isLoading: boolean;
  error: string | null;
  favorites: Product[];
  cart: CartProduct[];
};

const initialState: InitialState = {
  products: [],
  filteredProduct: [],
  searchQuery: "",
  isLoading: true,
  error: null,
  favorites: loadFromStorage<Product[]>("favorites", []),
  cart: loadFromStorage<CartProduct[]>("cart", []),
};

function filterProducts(products: Product[], query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return products;
  return products.filter(
    (item) =>
      item.title.toLowerCase().includes(q) ||
      (item.category ?? "").toLowerCase().includes(q)
  );
}

const productSlice = createSlice({
  name: "products",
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
    setProductData: (state, action: PayloadAction<Product[]>) => {
      state.products = action.payload;
      state.filteredProduct = filterProducts(action.payload, state.searchQuery);
      state.isLoading = false;
      state.error = null;
    },
    searchProducts: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      state.filteredProduct = filterProducts(state.products, action.payload);
    },
    updateFavoriteList: (state, action: PayloadAction<Product>) => {
      const exists = state.favorites.some(
        (item) => item._id === action.payload._id
      );
      if (exists) {
        state.favorites = state.favorites.filter(
          (item) => item._id !== action.payload._id
        );
      } else {
        state.favorites.push(action.payload);
      }
    },
    updateCartList: (state, action: PayloadAction<Product>) => {
      const exists = state.cart.some((item) => item._id === action.payload._id);
      if (exists) {
        state.cart = state.cart.filter(
          (item) => item._id !== action.payload._id
        );
      } else {
        state.cart.push({ ...action.payload, quantity: 1 });
      }
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.cart = state.cart.filter((item) => item._id !== action.payload);
    },
    clearCart: (state) => {
      state.cart = [];
    },
    incrementQuantity: (state, action: PayloadAction<string>) => {
      const item = state.cart.find((item) => item._id === action.payload);
      if (item && item.quantity < 99) {
        item.quantity += 1;
      }
    },
    decrementQuantity: (state, action: PayloadAction<string>) => {
      const item = state.cart.find((item) => item._id === action.payload);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },
  },
});

export const productActions = productSlice.actions;
const productReducer = productSlice.reducer;
export default productReducer;
