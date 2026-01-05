import { cartReducer } from "./cartReducer";

test("ADD ajoute un produit", () => {
  const state = { items: [] };
  const product = { id: "p1", name: "Casquette" };

  const next = cartReducer(state, { type: "ADD", product });

  expect(next.items).toHaveLength(1);
  expect(next.items[0]).toEqual(product);
});

test("ADD ne duplique pas si déjà présent", () => {
  const product = { id: "p1", name: "Casquette" };
  const state = { items: [product] };

  const next = cartReducer(state, { type: "ADD", product });

  expect(next.items).toHaveLength(1);
});

test("REMOVE enlève par id", () => {
  const state = { items: [{ id: "p1" }, { id: "p2" }] };

  const next = cartReducer(state, { type: "REMOVE", id: "p1" });

  expect(next.items.map(x => x.id)).toEqual(["p2"]);
});
