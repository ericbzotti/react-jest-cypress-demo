import React, { createContext, useContext, useMemo, useReducer } from "react";
import { cartReducer } from "./cartReducer";

const CartCtx = createContext(null);

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });

  const api = useMemo(() => ({
    items: state.items,
    add: (product) => dispatch({ type: "ADD", product }),
    remove: (id) => dispatch({ type: "REMOVE", id }),
    clear: () => dispatch({ type: "CLEAR" })
  }), [state.items]);

  return <CartCtx.Provider value={api}>{children}</CartCtx.Provider>;
}

export function useCart() {
  const v = useContext(CartCtx);
  if (!v) throw new Error("useCart must be used inside CartProvider");
  return v;
}
