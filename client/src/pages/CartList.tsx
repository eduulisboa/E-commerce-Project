import { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { Alert, Box, Button, Paper, Stack, Typography } from "@mui/material";
import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight";

import api, { formatPrice, getErrorMessage } from "../api";
import CartItem from "../components/products/CartItem";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { productActions } from "../redux/slice/products";

export default function CartList() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const cartList = useAppSelector((state) => state.products.cart);
  const user = useAppSelector((state) => state.users.userInformation);

  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const total = cartList.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  async function onCheckout() {
    if (!user) {
      navigate("/login", { state: { from: "/cart" } });
      return;
    }
    setError(null);
    setIsSubmitting(true);
    try {
      // Only send ids and quantities; the server looks up the real prices
      await api.post(`/orders/${user._id}`, {
        productList: cartList.map((item) => ({
          productId: item._id,
          quantity: item.quantity,
        })),
      });
      dispatch(productActions.clearCart());
      navigate("/orders", { state: { justOrdered: true } });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  }

  if (cartList.length === 0) {
    return (
      <>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Your cart
        </Typography>
        <Typography color="text.secondary" paragraph>
          Your cart is empty.
        </Typography>
        <Button component={RouterLink} to="/products" variant="contained">
          Start shopping
        </Button>
      </>
    );
  }

  return (
    <>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Your cart
      </Typography>
      <Box
        sx={{
          display: "grid",
          gap: 3,
          gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" },
          alignItems: "start",
        }}
      >
        <Stack spacing={2}>
          {cartList.map((item) => (
            <CartItem key={item._id} item={item} />
          ))}
        </Stack>
        <Paper variant="outlined" sx={{ p: 3, position: { md: "sticky" }, top: 90 }}>
          <Typography variant="h6" gutterBottom>
            Order summary
          </Typography>
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
            <Typography>Total</Typography>
            <Typography fontWeight={700}>{formatPrice(total)}</Typography>
          </Box>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}
          {!user && (
            <Alert severity="info" sx={{ mb: 2 }}>
              You'll need to sign in to check out.
            </Alert>
          )}
          <Button
            fullWidth
            size="large"
            variant="contained"
            color="secondary"
            endIcon={<KeyboardArrowRight />}
            onClick={onCheckout}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Placing order..." : user ? "Checkout" : "Sign in to checkout"}
          </Button>
        </Paper>
      </Box>
    </>
  );
}
