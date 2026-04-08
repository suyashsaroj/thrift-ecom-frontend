"use client";

import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { Product, ApiResponse } from "@/types";

interface GetProductsParams {
  category?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  limit?: number;
}

export const useProducts = (params: GetProductsParams = {}) => {
  return useQuery({
    queryKey: ["products", params],
    queryFn: async () => {
      const { data: response } = await api.get<ApiResponse<{ products: Product[] }>>("/products", {
        params,
      });
      return {
        products: response.data.products,
        results: response.results || 0,
        page: response.page || 1,
      };
    },
  });
};



export const useProduct = (id: number) => {
  return useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      const { data } = await api.get<ApiResponse<{ product: Product }>>(`/products/${id}`);
      return data.data.product;
    },
    enabled: !!id,
  });
};
