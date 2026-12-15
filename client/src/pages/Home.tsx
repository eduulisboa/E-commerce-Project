import { useEffect } from "react";
import { Link as RouterLink } from "react-router-dom";
import { Box, Button, Grid, Paper, Typography } from "@mui/material";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { fetchProductData } from "../redux/thunk/product";
import ProductItem from "../components/products/ProductItem";

const features = [
  { icon: <LocalShippingOutlinedIcon />, title: "Fast delivery", text: "Orders ship within 2 working days." },
  { icon: <LockOutlinedIcon />, title: "Secure checkout", text: "Your account and orders are protected." },
  { icon: <FavoriteBorderIcon />, title: "Save favorites", text: "Keep a list of the things you love." },
];

// This page used to be completely empty
export default function Home() {
  const dispatch = useAppDispatch();
  const products = useAppSelector((state) => state.products.products);

  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProductData());
    }
  }, [dispatch, products.length]);

  return (
    <>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 4, md: 8 },
          mb: 5,
          color: "white",
          background: "linear-gradient(135deg, #264653 0%, #2a9d8f 60%, #e9c46a 100%)",
        }}
      >
        <Typography variant="h3" fontWeight={800} gutterBottom>
          Bring your ideas to life
        </Typography>
        <Typography variant="h6" sx={{ opacity: 0.9, mb: 3, maxWidth: 560 }}>
          Paints, brushes and everything else you need for your next project,
          indoors or outdoors.
        </Typography>
        <Button
          component={RouterLink}
          to="/products"
          variant="contained"
          color="secondary"
          size="large"
        >
          Shop now
        </Button>
      </Paper>

      <Grid container spacing={3} sx={{ mb: 5 }}>
        {features.map((f) => (
          <Grid item xs={12} md={4} key={f.title}>
            <Box sx={{ display: "flex", gap: 2, alignItems: "flex-start" }}>
              <Box sx={{ color: "secondary.main" }}>{f.icon}</Box>
              <Box>
                <Typography fontWeight={700}>{f.title}</Typography>
                <Typography color="text.secondary">{f.text}</Typography>
              </Box>
            </Box>
          </Grid>
        ))}
      </Grid>

      {products.length > 0 && (
        <>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
            <Typography variant="h5" fontWeight={700}>
              Featured
            </Typography>
            <Button component={RouterLink} to="/products">
              See all
            </Button>
          </Box>
          <Grid container spacing={3}>
            {products.slice(0, 4).map((item) => (
              <Grid item xs={12} sm={6} md={3} key={item._id}>
                <ProductItem item={item} />
              </Grid>
            ))}
          </Grid>
        </>
      )}
    </>
  );
}
