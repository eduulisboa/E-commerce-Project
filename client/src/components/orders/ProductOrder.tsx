import { Box, Typography } from "@mui/material";

import { OrderLine } from "../../types/type";
import { formatPrice } from "../../api";

type Prop = {
  product: OrderLine;
};

export default function ProductOrderList({ product }: Prop) {
  return (
    <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
      <Box
        component="img"
        src={product.image}
        alt={product.title}
        sx={{ width: 48, height: 64, objectFit: "cover", borderRadius: 1 }}
      />
      <Typography sx={{ flex: 1 }}>{product.title}</Typography>
      <Typography color="text.secondary">
        {product.quantity} x {formatPrice(product.price)}
      </Typography>
    </Box>
  );
}
