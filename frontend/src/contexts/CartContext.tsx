import { createContext, useContext, useState, type ReactNode } from "react";
import type { Plan } from "../types/plan";

interface CartContextType {
  cartItems: Plan[];
  addToCart: (plan: Plan) => void;
  removeFromCart: (planId: number) => void;
  isInCart: (planId: number) => boolean;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<Plan[]>([]);

  const addToCart = (plan: Plan) => {
    setCartItems((prev) => {
      if (prev.some((item) => item.id === plan.id)) {
        return prev;
      }

      return [...prev, plan];
    });
  };

  const removeFromCart = (planId: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== planId));
  };

  const isInCart = (planId: number) => {
    return cartItems.some((item) => item.id === planId);
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        isInCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
}
