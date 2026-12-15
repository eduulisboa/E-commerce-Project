import { Link as RouterLink } from "react-router-dom";
import {
  Card,
  CardActionArea,
  CardActions,
  CardContent,
  CardMedia,
  IconButton,
  Tooltip,
  Typography,
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import RemoveShoppingCartIcon from "@mui/icons-material/RemoveShoppingCart";

import { productActions } from "../../redux/slice/products";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { Product } from "../../types/type";
import { formatPrice } from "../../api";

type Prop = {
  item: Product;
};

// Used on the product list, home page and favorites page (it replaces the
// separate FavoriteItem component, which was a copy of this one)
export default function ProductItem({ item }: Prop) {
  const dispatch = useAppDispatch();
  const isFavorite = useAppSelector((state) =>
    state.products.favorites.some((f) => f._id === item._id)
  );
  const isInCart = useAppSelector((state) =>
    state.products.cart.some((c) => c._id === item._id)
  );

  return (
    <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <CardActionArea component={RouterLink} to={`/products/${item._id}`}>
        <CardMedia
          component="img"
          image={item.image}
          alt={item.title}
          sx={{ aspectRatio: "3 / 4", objectFit: "cover" }}
        />
        <CardContent>
          {item.category && (
            <Typography variant="overline" color="text.secondary">
              {item.category}
            </Typography>
          )}
          <Typography variant="subtitle1" fontWeight={600} lineHeight={1.3}>
            {item.title}
          </Typography>
          <Typography variant="h6" color="primary">
            {formatPrice(item.price)}
          </Typography>
        </CardContent>
      </CardActionArea>
      <CardActions sx={{ mt: "auto", justifyContent: "space-between" }}>
        <Tooltip title={isFavorite ? "Remove from favorites" : "Add to favorites"}>
          <IconButton
            onClick={() => dispatch(productActions.updateFavoriteList(item))}
            color="secondary"
          >
            {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          </IconButton>
        </Tooltip>
        <Tooltip title={isInCart ? "Remove from cart" : "Add to cart"}>
          <IconButton
            onClick={() => dispatch(productActions.updateCartList(item))}
            color={isInCart ? "secondary" : "primary"}
          >
            {isInCart ? <RemoveShoppingCartIcon /> : <AddShoppingCartIcon />}
          </IconButton>
        </Tooltip>
      </CardActions>
    </Card>
  );
}
