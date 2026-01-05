import { render, screen } from "@testing-library/react";
import { CartProvider } from "../cart/CartContext";
import CatalogPage from "./CatalogPage";

beforeEach(() => {
  global.fetch = jest.fn();
});

test("affiche les produits reçus de l’API", async () => {
  fetch.mockResolvedValueOnce({
    json: async () => [{ id: "p1", name: "Chaussures", priceCents: 9999 }]
  });

  render(
    <CartProvider>
      <CatalogPage />
    </CartProvider>
  );

  expect(await screen.findByText("Chaussures")).toBeInTheDocument();
});

test("fallback si l’API échoue", async () => {
  fetch.mockRejectedValueOnce(new Error("down"));

  render(
    <CartProvider>
      <CatalogPage />
    </CartProvider>
  );

  expect(await screen.findByText(/Démo:/i)).toBeInTheDocument();
});
