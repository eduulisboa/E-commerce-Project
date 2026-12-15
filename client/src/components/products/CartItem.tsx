import { Link as RouterLink } from "react-router-dom";
import { Box, IconButton, Paper, Tooltip, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";

import { CartProduct } from "../../types/type";
import { useAppDispatch } from "../../redux/hooks";
import { productActions } from "../../redux/slice/products";
import { formatPrice } from "../../api";

type Prop = {
  item: CartProduct;
};

export default function CartItem({ item }: Prop) {
  const dispatch = useAppDispatch();

  return (
    <Paper variant="outlined" sx={{ p: 2, display: "flex", gap: 2, alignItems: "center" }}>
      <Box
        component={RouterLink}
        to={`/products/${item._id}`}
        sx={{ flexShrink: 0 }}
      >
        <Box
          component="img"
          src={item.image}
          alt={item.title}
          sx={{ width: 80, height: 106, objectFit: "cover", borderRadius: 1 }}
        />
      </Box>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography fontWeight={600}>{item.title}</Typography>
        <Typography color="text.secondary">{formatPrice(item.price)}</Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 1 }}>
          <IconButton
            size="small"
            aria-label="decrease quantity"
            disabled={item.quantity <= 1}
            onClick={() => dispatch(productActions.decrementQuantity(item._id))}
          >
            <RemoveIcon fontSize="small" />
          </IconButton>
          <Typography sx={{ minWidth: 24, textAlign: "center" }}>
            {item.quantity}
          </Typography>
          <IconButton
            size="small"
            aria-label="increase quantity"
            onClick={() => dispatch(productActions.incrementQuantity(item._id))}
          >
            <AddIcon fontSize="small" />
          </IconButton>
        </Box>
      </Box>
      <Box sx={{ textAlign: "right" }}>
        <Typography fontWeight={700}>
          {formatPrice(item.price * item.quantity)}
        </Typography>
        <Tooltip title="Remove">
          <IconButton
            aria-label="remove from cart"
            onClick={() => dispatch(productActions.removeFromCart(item._id))}
          >
            <DeleteOutlineIcon />
          </IconButton>
        </Tooltip>
      </Box>
    </Paper>
  );
}
