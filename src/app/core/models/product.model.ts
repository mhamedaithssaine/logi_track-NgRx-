export interface Product {
  id?: number;
  sku: string;
  name: string;
  category?: string;
  price?: number;
  active: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductQuery {
  page: number;
  size: number;
  sort?: string;
  search?: string;
  category?: string;
  active: boolean;
}

export interface ProductsResponse {
  content: Product[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
  categories?: string[];
}

export interface ErrorResponse {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  path: string;
  detail?: string;
}
