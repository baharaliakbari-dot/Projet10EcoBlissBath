describe("Smoke Tests - Eco Bliss Bath", () => {
  it("Test 1 : Charge la page d'accueil et affiche les produits aléatoires", () => {
    cy.intercept("GET", "**/products/random").as("getRandomProducts");

    cy.visit("/#/");
    cy.wait("@getRandomProducts").its("response.statusCode").should("eq", 200);

    cy.get("body").should("be.visible");
    cy.contains("Il y en a pour tous les gouts").should("be.visible");
    cy.contains("Voir les produits").should("be.visible");
  });

  it("Test 2 : Vérifie la navigation vers le catalogue produits et la page de connexion", () => {
    cy.intercept("GET", "**/products").as("getProducts");

    cy.visit("/#/");
    cy.contains("Produits").click();
    cy.wait("@getProducts").its("response.statusCode").should("eq", 200);
    cy.url().should("include", "/products");

    cy.contains("Connexion").click();
    cy.url().should("include", "/login");
  });
});