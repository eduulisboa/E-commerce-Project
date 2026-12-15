export type Product = {
  _id: string;
  title: string;
  price: number;
  image?: string;
  description?: string;
  category?: string;
};

export type CartProduct = Product & {
  quantity: number;
};

export type User = {
  _id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role?: "customer" | "admin";
};

export type OrderLine = {
  productId: string;
  title: string;
  price: number;
  image?: string;
  quantity: number;
};

// The backend sends "products", the old type said "productList", so the
// orders page crashed with "Cannot read properties of undefined (map)".
export type Order = {
  _id: string;
  userId: string;
  products: OrderLine[];
  total: number;
  createdAt: string;
};
