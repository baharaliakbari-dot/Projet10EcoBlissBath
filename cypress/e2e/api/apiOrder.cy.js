describe("API - Commandes et Panier", () => {
  const apiUrl = Cypress.expose("apiUrl") || "http://localhost:8081";
  let token;

  before(() => {
    // Si vous avez besoin d'un token ou d'une route inexistante, adaptez ici
    cy.request({
      method: "POST",
      url: `${apiUrl}/login`,
      failOnStatusCode: false,
      headers: {
        "Content-Type": "application/json",
      },
      body: {
        email: "test2@test.fr",
        password: "testtest",
      },
    }).then((response) => {
      token = response.body?.token;
    });
  });

  it("Test 1 : Vérifie la réponse de la route commande / panier sur l'API", () => {
    cy.request({
      method: "GET",
      url: `${apiUrl}/orders`,
      failOnStatusCode: false,
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    }).then((response) => {
      cy.log("Status:", response.status);
      cy.log("Body:", JSON.stringify(response.body));

      expect(response.status).to.eq(401);
    });
  });
});