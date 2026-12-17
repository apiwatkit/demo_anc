import type { CreateOrderRequest, OrderResponse } from "../types/order";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000";
const ORDERS_ENDPOINT = import.meta.env.VITE_ORDERS_ENDPOINT ?? "/orders";

export async function createOrder(
  payload: CreateOrderRequest,
): Promise<OrderResponse> {
  const response = await fetch(`${API_BASE_URL}${ORDERS_ENDPOINT}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      Array.isArray(result.message)
        ? result.message.join(", ")
        : result.message || "ไม่สามารถสร้างคำสั่งซื้อได้",
    );
  }

  return result as OrderResponse;
}
