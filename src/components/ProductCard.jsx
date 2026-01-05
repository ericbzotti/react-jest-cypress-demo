import React from "react";
import { formatPrice } from "../utils/formatPrice";

export default function ProductCard({ product, onAdd }) {
  return (
    <article className="card" data-testid="product-card">
      <div className="row">
        <div>
          <div style={{ fontWeight: 700 }}>{product.name}</div>
          <div className="muted">{formatPrice(product.priceCents)}</div>
        </div>
        <button
          className="btn"
          data-testid="add-to-cart"
          data-id={product.id}
          onClick={() => onAdd(product)}
        >
          Ajouter
        </button>
      </div>
    </article>
  );
}
