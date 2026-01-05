import { formatPrice } from "./formatPrice";

test("formatPrice convertit cents -> dollars", () => {
  expect(formatPrice(1999)).toBe("19.99 $");
});

test("formatPrice gère les valeurs invalides", () => {
  expect(formatPrice("abc")).toBe("0.00 $");
});
