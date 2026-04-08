"use client";

import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { Category, ApiResponse } from "@/types";

export const useCategories = () => {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const { data } = await api.get<ApiResponse<{ categories: Category[] }>>("/products/categories");
      return data.data.categories;
    },
  });
};
