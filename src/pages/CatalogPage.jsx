import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { useCart } from "../cart/CartContext";

const FALLBACK = [
  { id: "d1", name: "Démo: Hoodie", priceCents: 4999 },
  { id: "d2", name: "Démo: Sac", priceCents: 2599 }
];

export default function CatalogPage() {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const { add } = useCart();

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const r = await fetch("/api/products");
        const data = await r.json();
        if (alive) setProducts(Array.isArray(data) ? data : FALLBACK);
      } catch (e) {
        if (alive) setProducts(FALLBACK);
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => { alive = false; };
  }, []);

  if (loading) return <p className="muted">Chargement du catalogue…</p>;

  return (
    <div className="grid">
      {products.map(p => (
        <ProductCard key={p.id} product={p} onAdd={add} />
      ))}
    </div>
  );
}
