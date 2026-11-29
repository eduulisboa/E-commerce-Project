import { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";

import { useAppSelector } from "../../redux/hooks";

// Sends logged-out users to the login page, then back here after login
export default function RequireAuth({ children }: { children: ReactNode }) {
  const user = useAppSelector((state) => state.users.userInformation);
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  return <>{children}</>;
}
