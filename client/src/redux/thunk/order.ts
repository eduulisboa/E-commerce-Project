import api, { getErrorMessage } from "../../api";
import { orderActions } from "../slice/orders";
import { AppDispatch } from "../store";

export function fetchOrderData(userId: string) {
  return async (dispatch: AppDispatch) => {
    dispatch(orderActions.setLoading());
    try {
      const response = await api.get(`/orders/${userId}`);
      dispatch(orderActions.setOrderList(response.data));
    } catch (error) {
      dispatch(orderActions.setError(getErrorMessage(error)));
    }
  };
}
