import { useEffect } from "react";
import { Alert, Button, Grid, Typography } from "@mui/material";

import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { fetchProductData } from "../redux/thunk/product";
import ProductItem from "../components/products/ProductItem";
import Loading from "../components/loading/Loading";
import SearchProduct from "../components/products/SearchProduct";

export default function ProductList() {
  const { isLoading, error, filteredProduct, products } = useAppSelector(
    (state) => state.products
  );
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProductData());
    }
  }, [dispatch, products.length]);

  if (error) {
    return (
      <Alert
        severity="error"
        action={
          <Button color="inherit" onClick={() => dispatch(fetchProductData())}>
            Retry
          </Button>
        }
      >
        Could not load products: {error}
      </Alert>
    );
  }

  if (isLoading) {
    return <Loading />;
  }

  return (
    <>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Products
      </Typography>
      <SearchProduct />
      {filteredProduct.length === 0 ? (
        <Typography color="text.secondary">No products found.</Typography>
      ) : (
        <Grid container spacing={3}>
          {filteredProduct.map((item) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={item._id}>
              <ProductItem item={item} />
            </Grid>
          ))}
        </Grid>
      )}
    </>
  );
}
