export interface CreateInsuredPerson {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  nationalId: string;
}

export interface CreateOrderItem {
  planId: number;
  insuredPersons: CreateInsuredPerson[];
}

export interface CreateOrderRequest {
  buyerFirstName: string;
  buyerLastName: string;
  email: string;
  phone: string;
  shippingAddress: string;
  items: CreateOrderItem[];
}

export interface OrderInsuredPerson {
  nationalId: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
}

export interface OrderItem {
  planId: number;
  planName: string;
  insurerName: string;
  premiumSnapshot: string;
  insuredPersons: OrderInsuredPerson[];
}

export interface OrderResponse {
  id: number;
  orderNo: string;
  buyer: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
  shippingAddress: string;
  status: string;
  orderedAt: string;
  totalPremium: string;
  items: OrderItem[];
}
