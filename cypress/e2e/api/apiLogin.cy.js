import { faker } from '@faker-js/faker';

describe("API - Authentification", () => {
  const apiUrl = "http://localhost:8081";

  it("Test 1 : Retourne une erreur 400 ou 401 pour un utilisateur inconnu", () => {
    cy.request({
      method: "POST",
      url: `${apiUrl}/login`,
      failOnStatusCode: false,
      body: {
        username: faker.internet.email(),
        password: faker.internet.password(),
      },
    }).then((response) => {
      cy.log("Body:", JSON.stringify(response.body));
      expect(response.status).to.be.oneOf([400, 401]);
    });
  });

  it("Test 2 : Retourne un statut 200 et un token pour un utilisateur connu", () => {
    cy.request({
      method: "POST",
      url: `${apiUrl}/login`,
      failOnStatusCode: false,
      body: {
        username: "test2@test.fr",
        password: "testtest",
      },
    }).then((response) => {
      cy.log("Body:", JSON.stringify(response.body));
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property("token");
    });
  });
});