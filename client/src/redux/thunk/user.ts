import api, { TOKEN_KEY } from "../../api";
import { User } from "../../types/type";
import { orderActions } from "../slice/orders";
import { userActions } from "../slice/user";
import { AppDispatch } from "../store";

export function login(user: User, token: string) {
  return (dispatch: AppDispatch) => {
    localStorage.setItem(TOKEN_KEY, token);
    dispatch(userActions.setUserData(user));
  };
}

export function logout() {
  return (dispatch: AppDispatch) => {
    localStorage.removeItem(TOKEN_KEY);
    dispatch(userActions.logout());
    dispatch(orderActions.clearOrders());
  };
}

// On app start: check that the saved token is still valid
export function restoreSession() {
  return async (dispatch: AppDispatch) => {
    if (!localStorage.getItem(TOKEN_KEY)) return;
    try {
      const response = await api.get("/users/me");
      dispatch(userActions.setUserData(response.data));
    } catch (error: any) {
      if (error?.response?.status === 401) {
        dispatch(logout());
      }
    }
  };
}
