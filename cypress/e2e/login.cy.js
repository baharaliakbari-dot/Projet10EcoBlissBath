import { faker } from "@faker-js/faker";

describe("Fonctionnalité Connexion (UI)", () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.clearCookies();
    cy.visit("/");
    cy.contains("Connexion").click();
  });

  it("Test 1 : Affiche un message d'erreur avec des identifiants invalides", () => {
    cy.intercept("POST", "**/login").as("loginRequest");

    cy.get("input").eq(0).type(faker.internet.email());
    cy.get("input").eq(1).type(faker.internet.password());
    cy.get('button[type="submit"], button').contains(/connexion|se connecter/i).click();

    cy.wait("@loginRequest").its("response.statusCode").should("be.oneOf", [400, 401]);
    cy.url().should("include", "/login");
  });

  it("Test 2 : Connecte l'utilisateur avec des identifiants valides", () => {
    cy.intercept("POST", "**/login").as("loginRequest");

    cy.get("input").eq(0).type("test2@test.fr");
    cy.get("input").eq(1).type("testtest");
    cy.get('button[type="submit"], button').contains(/connexion|se connecter/i).click();

    cy.wait("@loginRequest").its("response.statusCode").should("eq", 200);
    cy.url().should("not.include", "/login");
    cy.contains(/déconnexion|mon panier/i).should("be.visible");
  });
});