import { Link as RouterLink } from "react-router-dom";
import { Button, Grid, Typography } from "@mui/material";

import { useAppSelector } from "../redux/hooks";
import ProductItem from "../components/products/ProductItem";

export default function FavoriteList() {
  const favoriteList = useAppSelector((state) => state.products.favorites);

  return (
    <>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Favorites
      </Typography>
      {favoriteList.length === 0 ? (
        <>
          <Typography color="text.secondary" paragraph>
            You haven't added any favorites yet.
          </Typography>
          <Button component={RouterLink} to="/products" variant="contained">
            Browse products
          </Button>
        </>
      ) : (
        <Grid container spacing={3}>
          {favoriteList.map((item) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={item._id}>
              <ProductItem item={item} />
            </Grid>
          ))}
        </Grid>
      )}
    </>
  );
}
