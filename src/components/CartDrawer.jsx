import React from "react";
import { useCart } from "../cart/CartContext";
import { formatPrice } from "../utils/formatPrice";

export default function CartDrawer({ open, onClose, onCheckout, status }) {
  const { items, remove, clear } = useCart();

  if (!open) return null;

  const total = items.reduce((s, p) => s + (p.priceCents || 0), 0);

  return (
    <div className="card" style={{ marginTop: 12 }}>
      <div className="row">
        <div style={{ fontWeight: 800 }}>Panier</div>
        <button className="btn" onClick={onClose}>Fermer</button>
      </div>

      <div className="hr" />

      {items.length === 0 ? (
        <p className="muted">Votre panier est vide.</p>
      ) : (
        <>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {items.map(p => (
              <li
                key={p.id}
                data-testid="cart-item"
                style={{ display: "grid", gridTemplateColumns: "1fr auto auto", gap: 10, padding: "8px 0" }}
              >
                <span>{p.name}</span>
                <span className="muted">{formatPrice(p.priceCents)}</span>
                <button className="btn" onClick={() => remove(p.id)}>Retirer</button>
              </li>
            ))}
          </ul>

          <div className="hr" />

          <div className="row">
            <div>Total</div>
            <div style={{ fontWeight: 700 }}>{formatPrice(total)}</div>
          </div>

          <div className="row" style={{ marginTop: 10 }}>
            <button className="btn" onClick={clear}>Vider</button>
            <button className="btn" data-testid="checkout" onClick={onCheckout}>
              Checkout
            </button>
          </div>

          {status ? (
            <p data-testid="checkout-status" style={{ marginTop: 10 }}>{status}</p>
          ) : null}
        </>
      )}
    </div>
  );
}
