describe("API - Produits", () => {
  const apiUrl = Cypress.expose("apiUrl") || "http://localhost:8081";

  it("Test 1 : Récupération de la liste des produits (GET /products)", () => {
    cy.request("GET", `${apiUrl}/products`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.be.an("array");
      expect(response.body.length).to.be.greaterThan(7);
    });
  });

  it("Test 2 : Récupération des détails d'un produit spécifique (GET /products/:id)", () => {
    cy.request("GET", `${apiUrl}/products/4`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property("id", 4);
      expect(response.body).to.have.property("name");
    });
  });
});