import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProductCard from "./ProductCard";

test("clic sur Ajouter appelle onAdd(product)", async () => {
  const user = userEvent.setup();
  const onAdd = jest.fn();
  const product = { id: "p1", name: "Casquette", priceCents: 1999 };

  render(<ProductCard product={product} onAdd={onAdd} />);

  await user.click(screen.getByTestId("add-to-cart"));
  expect(onAdd).toHaveBeenCalledWith(product);
});
