import { useEffect } from "react";
import { Link as RouterLink, useLocation } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  Divider,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { fetchOrderData } from "../../redux/thunk/order";
import { formatPrice } from "../../api";
import ProductOrderList from "./ProductOrder";
import Loading from "../loading/Loading";

export default function OrderList() {
  const { orderList, isLoading, error } = useAppSelector(
    (state) => state.orders
  );
  const user = useAppSelector((state) => state.users.userInformation);
  const dispatch = useAppDispatch();
  const location = useLocation();
  const justOrdered = Boolean(
    (location.state as { justOrdered?: boolean } | null)?.justOrdered
  );

  useEffect(() => {
    if (user) {
      dispatch(fetchOrderData(user._id));
    }
  }, [dispatch, user]);

  return (
    <>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Your orders
      </Typography>

      {justOrdered && (
        <Alert severity="success" sx={{ mb: 3 }}>
          Thanks for shopping with us! Your order has been placed.
        </Alert>
      )}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {isLoading ? (
        <Loading />
      ) : orderList.length === 0 && !error ? (
        <>
          <Typography color="text.secondary" paragraph>
            You haven't placed any orders yet.
          </Typography>
          <Button component={RouterLink} to="/products" variant="contained">
            Start shopping
          </Button>
        </>
      ) : (
        <Stack spacing={3}>
          {orderList.map((order) => (
            <Paper key={order._id} variant="outlined" sx={{ p: 2 }}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 1,
                  mb: 1,
                }}
              >
                <Typography fontWeight={600}>
                  {new Date(order.createdAt).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </Typography>
                <Typography color="text.secondary" variant="body2">
                  Order #{order._id.slice(-6).toUpperCase()}
                </Typography>
              </Box>
              <Divider sx={{ mb: 1 }} />
              <Stack spacing={1}>
                {order.products.map((product) => (
                  <ProductOrderList key={product.productId} product={product} />
                ))}
              </Stack>
              <Divider sx={{ my: 1 }} />
              <Typography textAlign="right" fontWeight={700}>
                Total: {formatPrice(order.total)}
              </Typography>
            </Paper>
          ))}
        </Stack>
      )}
    </>
  );
}
