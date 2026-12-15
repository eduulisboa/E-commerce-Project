import { useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { Box, Container } from "@mui/material";

import "./App.css";
import Nav from "./components/nav/Nav";
import Footer from "./components/footer/Footer";
import RequireAuth from "./components/users/RequireAuth";
import Home from "./pages/Home";
import ProductList from "./pages/ProductList";
import ProductDetail from "./pages/ProductDetail";
import FavoriteList from "./pages/FavoriteList";
import CartList from "./pages/CartList";
import NotFound from "./pages/NotFound";
import RegisterForm from "./components/users/RegisterForm";
import LogInForm from "./components/users/LogInForm";
import UserInformation from "./components/users/UserInformation";
import OrderList from "./components/orders/OrderList";
import { useAppDispatch } from "./redux/hooks";
import { restoreSession } from "./redux/thunk/user";

function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(restoreSession());
  }, [dispatch]);

  return (
    <Box className="App">
      <Nav />
      <Container component="main" maxWidth="lg" sx={{ flex: 1, py: 4 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/favorites" element={<FavoriteList />} />
          <Route path="/cart" element={<CartList />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/login" element={<LogInForm />} />
          <Route
            path="/profile"
            element={
              <RequireAuth>
                <UserInformation />
              </RequireAuth>
            }
          />
          <Route
            path="/orders"
            element={
              <RequireAuth>
                <OrderList />
              </RequireAuth>
            }
          />
          {/* old URLs, kept so existing links still work */}
          <Route path="/users" element={<Navigate to="/profile" replace />} />
          <Route path="/order" element={<Navigate to="/orders" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Container>
      <Footer />
    </Box>
  );
}

export default App;
