import productReducer, { productActions } from "./redux/slice/products";

const paint = { _id: "1", title: "Acrylic Paint", price: 10, category: "Paint" };
const brush = { _id: "2", title: "Brush Set", price: 5, category: "Brushes" };

function stateWith(products = [paint, brush]) {
  const empty = productReducer(undefined, { type: "init" });
  return productReducer({ ...empty, cart: [], favorites: [] }, productActions.setProductData(products));
}

test("adding the same product twice toggles it out of the cart", () => {
  let state = stateWith();
  state = productReducer(state, productActions.updateCartList(paint));
  expect(state.cart).toHaveLength(1);
  expect(state.cart[0].quantity).toBe(1);
  state = productReducer(state, productActions.updateCartList(paint));
  expect(state.cart).toHaveLength(0);
});

test("quantity never goes below 1", () => {
  let state = productReducer(stateWith(), productActions.updateCartList(paint));
  state = productReducer(state, productActions.decrementQuantity("1"));
  expect(state.cart[0].quantity).toBe(1);
  state = productReducer(state, productActions.incrementQuantity("1"));
  expect(state.cart[0].quantity).toBe(2);
});

test("search uses the text just typed and also matches categories", () => {
  let state = productReducer(stateWith(), productActions.searchProducts("brush"));
  expect(state.filteredProduct.map((p) => p._id)).toEqual(["2"]);
  state = productReducer(state, productActions.searchProducts("PAINT"));
  expect(state.filteredProduct.map((p) => p._id)).toEqual(["1"]);
  state = productReducer(state, productActions.searchProducts(""));
  expect(state.filteredProduct).toHaveLength(2);
});
