import { CategorySlice, ProductSlice } from "./slice-type";

export type TokenData = {
  _id?: string;
  email?: string;
  isAdmin?: boolean;
};

export type SuccessResponse<T = any> = {
  success?: true;
  data?: T | null;
  message: string;
};

export type AuthMode = "admin" | "user" | "guest";

export type ResponseData<T = any> = SuccessResponse<T>;

export type SafeData<T = any> = {
  user?: T | null | undefined;
  cart?: T | null | undefined;
  wishList?: T | null | undefined;
};

export type CategoryInput = {
  name?: string;
  parentCategoryId?: string | null;
  image?: File;
  isActive?: boolean;
  sortOrder?: number;
  descount?: number;
  seo: {
    title?: string;
    description?: string;
  };
};

export type ProductInput = {
  title?: string;
  slug?: string;
  description?: string;
  price?: number;
  discount?: number;
  categoryId?: string;
  images?: File[];
  productDetails?: string;
  isActive?: boolean;
  averageRating?: number;
  keywords?: string[];
  objectKey?: string;
  file?: File;
};

type DiscountRange = {
  max: number;
};

type PriceRange = {
  minPrice: number;
  maxPrice: number;
};

export type CategoryProductDataRes = {
  category: CategorySlice;
  chiledCategories: CategorySlice[];
  products: ProductSlice[];
  price: PriceRange;
  discount: DiscountRange;
};

export type ProductDataRes = {
  product: ProductSlice;
  relatedProduct: ProductSlice[] | any[];
};

type LayoutCategoryShowcase = {
  category: CategorySlice;
  products: ProductSlice[];
};

export type LayoutDataRes = {
  layout: {
    banner?: string;
    productsIds: ProductSlice[];
  };
  categoryShowcase: LayoutCategoryShowcase[];
};

export type CartProduct = {
  _id: string;
  title: string;
  price: number;
  discount: number;
  images: string[];
  slug: string;
};

export type CartDataRes = {
  productIds?: any[];
};

export type OrderType = {
  _id: string;
  userId: string;
  productIds: string[];
  currency: string;
  subtotal: number;
  discount?: number;
  total: number;
  paymentProvider?: "PAYPAL";
  paypal?: {
    orderId?: string;
    captureId?: string;
    payerId?: string;
  };
  transactionId?: string;
  status: "PENDING" | "SUCCESS" | "FAILED";
  isFromCart?: boolean;
};

export interface PayPalDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  paypalOrderId?: string | null;
  currency?: string | null;
  order?: OrderType;
}


export type PaypalOrderType = {
  amount: {
    currency_code: string;
    value: string;
  };
  captureId: string;
  captureStatus: string;
  createTime: string;
  orderId: string;
  payer: {
    name: string;
    email: string;
    payerId: string;
    country: string;
  };
  paypalOrderId: string;
  purchaseReferenceId: string;
  status: string;
  updateTime: string;
};

export type RecheckOrderStatusResponseData = {
  order: OrderType,
  paypalOrder: PaypalOrderType
}