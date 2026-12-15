import { InputAdornment, TextField } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

import { productActions } from "../../redux/slice/products";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";

export default function SearchProduct() {
  const dispatch = useAppDispatch();
  const query = useAppSelector((state) => state.products.searchQuery);

  // Before, this dispatched the OLD state value (setState is async), so the
  // search was always one letter behind what you typed.
  function onChangeHandler(event: React.ChangeEvent<HTMLInputElement>) {
    dispatch(productActions.searchProducts(event.target.value));
  }

  return (
    <TextField
      fullWidth
      value={query}
      onChange={onChangeHandler}
      placeholder="Search products or categories..."
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon />
          </InputAdornment>
        ),
      }}
      sx={{ mb: 3, bgcolor: "background.paper" }}
    />
  );
}
