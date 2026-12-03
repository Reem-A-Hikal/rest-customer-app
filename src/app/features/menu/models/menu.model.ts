export enum CategoryStatus {
  Active = 0,
  Inactive = 1,
  Archived = 2,
}

export enum ProductStatus {
  Available = 0,
  Unavailable = 1,
  Archived = 2,
}

export enum ServingStyle {
  None = 0,
  Hot = 1,
  Cold = 2,
  Sweet = 3,
}

export interface Category {
  categoryId: number;
  name: string;
  nameAr?: string | null;
  status: CategoryStatus;
  totalItems: number;
  displayOrder: number;
}

export interface Product {
  productId: number;
  name: string;
  nameAr?: string | null;
  price: number;
  description: string | null;
  descriptionAr?: string | null;
  imageUrl: string | null;
  preparationTime: number;
  calories: number | null;
  status: ProductStatus;
  servingStyle?: ServingStyle;
  isPromoted: boolean;
  discountPercent: number;
  discountedPrice: number;
  allowedDiscountPercent: number;
  categoryId: number;
}

export interface MenuGroup {
  category: Category;
  products: Product[];
}
