export interface IUser {
  _id: string;
  email: string;
  password: string;
  role: "admin";
  createdAt: Date;
  updatedAt: Date;
}

export interface ICategory {
  _id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  isActive: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface IProduct {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  discountPrice?: number;
  images: string[];
  category: string | ICategory;
  sizes: string[];
  colors: string[];
  stock: number;
  isFeatured: boolean;
  isTrending: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ICartItem {
  product: string | IProduct;
  quantity: number;
  size: string;
}

export interface ICart {
  _id: string;
  sessionId: string;
  items: ICartItem[];
  createdAt: Date;
  updatedAt: Date;
}

export interface IWishlist {
  _id: string;
  sessionId: string;
  products: string[] | IProduct[];
  createdAt: Date;
  updatedAt: Date;
}

export interface IOrderItem {
  product: string | IProduct;
  name: string;
  price: number;
  quantity: number;
  size: string;
  image: string;
}

export interface ICustomerInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface IOrder {
  _id: string;
  orderNumber: string;
  items: IOrderItem[];
  totalAmount: number;
  customerInfo: ICustomerInfo;
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
  paymentMethod: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CartContextType {
  items: ICartItem[];
  addItem: (product: IProduct, size: string, quantity?: number) => void;
  removeItem: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

export interface WishlistContextType {
  items: IProduct[];
  addItem: (product: IProduct) => void;
  removeItem: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
  totalItems: number;
}

export interface ICustomer {
  _id: string;
  firebaseUid: string;
  email: string;
  displayName: string;
  photoURL: string;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  orders: string[] | IOrder[];
  createdAt: Date;
  updatedAt: Date;
}
