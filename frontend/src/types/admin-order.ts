export type AdminOrderBuyer = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
};

export type AdminOrder = {
  id: number;
  orderNo: string;
  buyer: AdminOrderBuyer;
  status: string;
  orderedAt: string;
  paidAt: string | null;
  totalPremium: string;
};

export type AdminOrderQuery = {
  status?: string;
  paymentDateFrom?: string;
  paymentDateTo?: string;
  search?: string;
  page?: number;
  limit?: number;
};

export type AdminOrderResponse = {
  data: AdminOrder[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
};
