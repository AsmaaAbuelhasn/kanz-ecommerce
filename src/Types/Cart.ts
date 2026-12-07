
export type CartProduct = {
  _id: string;
  title: string;
  slug: string;
  quantity: number;
  imageCover: string;
  category: {
    _id: string;
    name: string;
    slug: string;
    image: string;
  };
  brand: {
    _id: string;
    name: string;
    slug: string;
    image: string;
  };
  ratingsAverage: number;
  id: string;
};

export type CartItem = {
  _id: string;
  count: number;
  price: number;
  product: CartProduct;
};

export type CartData = {
  _id: string;
  cartOwner: string;
  products: CartItem[];
  totalCartPrice: number;
  createdAt: string;
  updatedAt: string;
  __v: number;
};

export type CartResponse = {
  status: string;
  message: string;
  numOfCartItems: number;
  cartId: string;
  data: CartData;
};
