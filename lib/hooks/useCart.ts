"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";
import { CartItem, ApiResponse } from "@/types";
import useAuthStore from "@/store/useAuthStore";
import { message } from "antd";

export const useCart = () => {
  const { isAuthenticated } = useAuthStore();
  const queryClient = useQueryClient();

  const cartQuery = useQuery({
    queryKey: ["cart"],
    queryFn: async () => {
      const { data } = await api.get<ApiResponse<{ items: CartItem[]; total: number }>>("/cart");
      return data.data;
    },
    enabled: isAuthenticated && typeof window !== "undefined",

  });

  const addToCartMutation = useMutation({
    mutationFn: async ({ product_id, quantity }: { product_id: number; quantity: number }) => {
      const { data } = await api.post<ApiResponse<any>>("/cart/add", { product_id, quantity });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      message.success("Product added to cart");
    },
    onError: (error: any) => {
      message.error(error.response?.data?.message || "Failed to add product to cart");
    },
  });

  const updateQuantityMutation = useMutation({
    mutationFn: async ({ cart_item_id, quantity }: { cart_item_id: number; quantity: number }) => {
      const { data } = await api.patch<ApiResponse<any>>(`/cart/${cart_item_id}`, { quantity });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });

  const removeFromCartMutation = useMutation({
    mutationFn: async (cart_item_id: number) => {
      await api.delete(`/cart/${cart_item_id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      message.success("Item removed from cart");
    },
  });

  return {
    cart: cartQuery.data,
    isLoading: cartQuery.isLoading,
    addToCart: addToCartMutation.mutate,
    isAdding: addToCartMutation.isPending,
    updateQuantity: updateQuantityMutation.mutate,
    removeFromCart: removeFromCartMutation.mutate,
  };
};
