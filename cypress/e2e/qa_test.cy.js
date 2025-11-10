describe("Login Page Tests", () => {
  beforeEach(() => {
    cy.visit("http://localhost:3000"); // Replace with the hosted URL if necessary
  });

  it("Valid login", () => {
    cy.get("#username").type("testuser");
    cy.get("#password").type("password123");
    cy.get("#loginButton").click();
    cy.get("#message").should("contain", "Welcome testuser!");
  });

  it("Invalid login", () => {
    cy.get("#username").type("invaliduser");
    cy.get("#password").type("wrongpassword");
    cy.get("#loginButton").click();
    cy.get("#message").should("contain", "Invalid credentials");
  });

  it("Verify drop-down options", () => {
    cy.get("#roleDropdown").should("exist");
    cy.get("#roleDropdown option").should("have.length", 3);
    cy.get("#roleDropdown").select("admin").should("have.value", "admin");
    cy.get("#roleDropdown").select("user").should("have.value", "user");
    cy.get("#roleDropdown").select("guest").should("have.value", "guest");
  });

  it("Verify checkboxes", () => {
    cy.get(".feature").should("have.length", 3); // Verify number of checkboxes
    cy.get(".feature").each(($el) => {
      cy.wrap($el).check().should("be.checked"); // Check each checkbox
    });
  });

  it("Verify radio buttons", () => {
    cy.get('input[name="plan"]').should("have.length", 3); // Verify number of radio buttons
    cy.get('input[name="plan"]').each(($el) => {
      cy.wrap($el).check().should("be.checked"); // Select each radio button
    });
  });
});
