"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";
import { Order, OrderDetail, ApiResponse } from "@/types";
import useAuthStore from "@/store/useAuthStore";
import { message } from "antd";

export const useOrders = () => {
  const { isAuthenticated } = useAuthStore();

  return useQuery({
    queryKey: ["orders-history"],
    queryFn: async () => {
      const { data } = await api.get<ApiResponse<{ orders: Order[] }>>("/orders/history");
      return data.data.orders;
    },
    enabled: isAuthenticated,
  });
};

export const useOrderDetails = (id: number) => {
  const { isAuthenticated } = useAuthStore();

  return useQuery({
    queryKey: ["order", id],
    queryFn: async () => {
      const { data } = await api.get<ApiResponse<{ order: Order; items: any[] }>>(`/orders/${id}`);
      return data.data;
    },
    enabled: isAuthenticated && !!id,
  });
};

export const useCheckout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (shipping_address: string) => {
      const { data } = await api.post<ApiResponse<{ orderId: number }>>("/orders/checkout", {
        shipping_address,
      });
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      queryClient.invalidateQueries({ queryKey: ["orders-history"] });
      message.success("Order placed successfully!");
    },
    onError: (error: any) => {
      message.error(error.response?.data?.message || "Checkout failed");
    },
  });
};
