import axios from "axios";
import type { AdminOrderQuery, AdminOrderResponse } from "../types/admin-order";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000";

const ADMIN_ORDERS_ENDPOINT =
  import.meta.env.VITE_ADMIN_ORDERS_ENDPOINT ?? "/admin/orders";

export async function getAdminOrders(
  params: AdminOrderQuery = {},
): Promise<AdminOrderResponse> {
  const response = await axios.get<AdminOrderResponse>(
    `${API_BASE_URL}${ADMIN_ORDERS_ENDPOINT}`,
    { params },
  );

  return response.data;
}
