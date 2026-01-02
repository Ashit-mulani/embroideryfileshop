export type UserSlice = {
  _id?: string;
  name?: string;
  email?: string;
  profilePhoto?: string;
  providers?: any[];
  devices?: any[];
  otp?: any;
  isAdmin?: boolean;
  createdAt?: Date | string;
  updatedAt?: Date | string;
};

export type CategorySlice = {
  _id?: string;
  name?: string;
  slug?: string;
  parentCategoryId?: {
    _id?: string;
    name?: string;
    slug?: string;
    image?: string;
  };
  image?: string;
  isActive?: boolean;
  sortOrder?: number;
  discount?: number;
  seo?: {
    title?: string;
    description?: string;
  };
  createdAt?: Date | string;
  updatedAt?: Date | string;
};

export type ProductSlice = {
  _id?: string;
  title?: string;
  slug?: string;
  description?: string;
  price?: number;
  discount?: number;
  categoryId?: {
    _id?: string;
    name?: string;
    slug?: string;
    image?: string;
  };
  images?: string[];
  productDetails?: string;
  isActive?: boolean;
  averageRating?: number;
  keywords?: string[];
  objectKey?: string;
  createdAt?: Date | string;
  updatedAt?: Date | string;
};
