import api, { getErrorMessage } from "../../api";
import { productActions } from "../slice/products";
import { AppDispatch } from "../store";

export function fetchProductData() {
  return async (dispatch: AppDispatch) => {
    dispatch(productActions.setLoading());
    try {
      const response = await api.get("/products");
      dispatch(productActions.setProductData(response.data));
    } catch (error) {
      // Before, a failed request left the spinner running forever
      dispatch(productActions.setError(getErrorMessage(error)));
    }
  };
}
