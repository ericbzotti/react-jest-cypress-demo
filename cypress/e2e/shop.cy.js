describe("Mini shop E2E", () => {
  it("charge le catalogue (mock), ajoute au panier, checkout (mock)", () => {
    cy.intercept("GET", "/api/products", [
      { id: "p1", name: "Casquette", priceCents: 1999 },
      { id: "p2", name: "T-shirt", priceCents: 2999 }
    ]).as("getProducts");

    cy.intercept("POST", "/api/checkout", { ok: true, sessionId: "sess_123" }).as("checkout");

    cy.visit("/");
    cy.wait("@getProducts");

    cy.get('[data-testid="product-card"]').should("have.length", 2);

    cy.get('[data-testid="add-to-cart"][data-id="p1"]').click();
    cy.get('[data-testid="cart-count"]').should("contain", "1");

    cy.get('[data-testid="open-cart"]').click();
    cy.get('[data-testid="cart-item"]').should("have.length", 1);

    cy.get('[data-testid="checkout"]').click();
    cy.wait("@checkout");

    cy.get('[data-testid="checkout-status"]').should("contain", "Paiement démarré");
  });
});
