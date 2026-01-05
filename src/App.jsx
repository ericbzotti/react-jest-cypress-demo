import React, { useState } from "react";
import { CartProvider, useCart } from "./cart/CartContext";
import CatalogPage from "./pages/CatalogPage";
import CartDrawer from "./components/CartDrawer";

function Header({ onOpenCart }) {
  const { items } = useCart();
  return (
    <div className="card">
      <div className="row">
        <div>
          <div style={{ fontSize: 18, fontWeight: 900 }}>Mini Shop</div>
          <div className="muted">React + Jest + Cypress (demo)</div>
        </div>

        <button className="btn" data-testid="open-cart" onClick={onOpenCart}>
          Panier <span className="badge" data-testid="cart-count">{items.length}</span>
        </button>
      </div>
    </div>
  );
}

function AppInner() {
  const [cartOpen, setCartOpen] = useState(false);
  const [status, setStatus] = useState("");

  async function checkout() {
    setStatus("");
    try {
      const r = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ok: true })
      });
      await r.json();
      setStatus("Paiement démarré ✅");
    } catch (e) {
      setStatus("Checkout impossible (mode démo) ❌");
    }
  }

  return (
    <div className="container">
      <Header onOpenCart={() => setCartOpen(true)} />

      <h2 style={{ margin: "18px 0 10px" }}>Catalogue</h2>
      <CatalogPage />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={checkout}
        status={status}
      />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppInner />
    </CartProvider>
  );
}
