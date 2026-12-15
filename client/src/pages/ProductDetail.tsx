import { useEffect, useState } from "react";
import { Link as RouterLink, useParams } from "react-router-dom";
import { Alert, Box, Button, Grid, Typography } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";

import api, { formatPrice, getErrorMessage } from "../api";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { productActions } from "../redux/slice/products";
import { Product } from "../types/type";
import Loading from "../components/loading/Loading";

export default function ProductDetail() {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const fromList = useAppSelector((state) =>
    state.products.products.find((p) => p._id === id)
  );
  const isFavorite = useAppSelector((state) =>
    state.products.favorites.some((f) => f._id === id)
  );
  const isInCart = useAppSelector((state) =>
    state.products.cart.some((c) => c._id === id)
  );

  const [product, setProduct] = useState<Product | null>(fromList ?? null);
  const [error, setError] = useState<string | null>(null);

  // Before, this page only worked if you clicked a product first; a refresh
  // or a shared link showed "no data". Now it loads the product by its id.
  useEffect(() => {
    if (fromList) {
      setProduct(fromList);
      return;
    }
    api
      .get(`/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => setError(getErrorMessage(err)));
  }, [id, fromList]);

  if (error) return <Alert severity="error">{error}</Alert>;
  if (!product) return <Loading />;

  return (
    <>
      <Button component={RouterLink} to="/products" startIcon={<ArrowBackIcon />} sx={{ mb: 2 }}>
        Back to products
      </Button>
      <Grid container spacing={4}>
        <Grid item xs={12} md={5}>
          <Box
            component="img"
            src={product.image}
            alt={product.title}
            sx={{ width: "100%", borderRadius: 2, aspectRatio: "3 / 4", objectFit: "cover" }}
          />
        </Grid>
        <Grid item xs={12} md={7}>
          {product.category && (
            <Typography variant="overline" color="text.secondary">
              {product.category}
            </Typography>
          )}
          <Typography variant="h4" fontWeight={700} gutterBottom>
            {product.title}
          </Typography>
          <Typography variant="h5" color="primary" gutterBottom>
            {formatPrice(product.price)}
          </Typography>
          <Typography color="text.secondary" paragraph>
            {product.description || "No description available."}
          </Typography>
          <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
            <Button
              variant="contained"
              size="large"
              startIcon={<AddShoppingCartIcon />}
              onClick={() => dispatch(productActions.updateCartList(product))}
              color={isInCart ? "secondary" : "primary"}
            >
              {isInCart ? "Remove from cart" : "Add to cart"}
            </Button>
            <Button
              variant="outlined"
              size="large"
              color="secondary"
              startIcon={isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
              onClick={() => dispatch(productActions.updateFavoriteList(product))}
            >
              {isFavorite ? "Favorited" : "Add to favorites"}
            </Button>
          </Box>
        </Grid>
      </Grid>
    </>
  );
}
