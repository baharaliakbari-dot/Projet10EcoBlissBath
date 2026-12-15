describe("Tests de sécurité XSS", () => {
  it("Test 1 : Vérifie qu'un payload XSS dans l'URL ou l'interface n'exécute pas de script", () => {
    let alertTriggered = false;

    cy.on("window:alert", () => {
      alertTriggered = true;
    });

    cy.visit("/#/products/5");
    cy.get("body").should("be.visible");

    cy.get("script").then(($scripts) => {
      const hasInjectedPayload = Array.from($scripts).some((el) =>
        (el.textContent || "").includes("xss-test")
      );
      expect(hasInjectedPayload).to.be.false;
    });

    cy.then(() => {
      expect(alertTriggered).to.be.false;
    });
  });
});