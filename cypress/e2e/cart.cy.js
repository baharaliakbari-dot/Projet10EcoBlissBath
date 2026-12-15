describe("Fonctionnalité Panier", () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.clearCookies();
  });

  it("Test 1 : Ajoute un produit disponible et l'affiche dans le panier", () => {
    cy.intercept("POST", "**/login").as("loginRequest");
    cy.visit("/");
    cy.contains("Connexion").click();

    cy.get("input").eq(0).type("test2@test.fr");
    cy.get("input").eq(1).type("testtest");
    cy.get('button[type="submit"], button').contains(/connexion|se connecter/i).click();

    cy.wait("@loginRequest");
    cy.url().should("not.include", "/login");

    // Accès à un produit disponible
    cy.intercept("GET", "**/products/5").as("getProduct5");
    cy.visit("/#/products/5");
    cy.wait("@getProduct5");

    cy.contains("button", "Ajouter au panier").click();
    cy.url().should("include", "/cart");
  });

  it("Test 2 : Empêche l'ajout au panier d'un produit en rupture de stock", () => {
    cy.intercept("POST", "**/login").as("loginRequest");
    cy.visit("/");
    cy.contains("Connexion").click();

    cy.get("input").eq(0).type("test2@test.fr");
    cy.get("input").eq(1).type("testtest");
    cy.get('button[type="submit"], button').contains(/connexion|se connecter/i).click();

    cy.wait("@loginRequest");
    cy.url().should("not.include", "/login");

    // Accès à un produit en rupture de stock (stock <= 0)
    cy.intercept("GET", "**/products/3").as("getProduct3");
    cy.visit("/#/products/3");
    cy.wait("@getProduct3").then((interception) => {
      expect(interception.response.body.availableStock).to.be.at.most(0);
    });

    // Vérification : le bouton devrait être désactivé (échoue si le bug est présent sur le site)
    cy.contains("button", "Ajouter au panier").should("be.disabled");
  });
});