describe("OrangeHRM Login", () => {
  beforeEach(() => {
    cy.visit("/web/index.php/auth/login", { waitUntil: "domcontentloaded" });
    cy.get('input[name="username"]', { timeout: 15000 }).should("be.visible");
  });

  it("berhasil login dengan username dan password yang valid", () => {
    cy.get('input[name="username"]').type("Admin");
    cy.get('input[name="password"]').type("admin123");
    cy.get('button[type="submit"]').click();

    cy.url().should("include", "/dashboard/index");
    cy.contains("h6", "Dashboard").should("be.visible");
  });

  it("menampilkan pesan error jika password salah", () => {
    cy.get('input[name="username"]').type("Admin");
    cy.get('input[name="password"]').type("password-salah");
    cy.get('button[type="submit"]').click();

    cy.get(".oxd-alert-content-text")
      .should("be.visible")
      .and("contain", "Invalid credentials");
  });

  it("menampilkan pesan error jika username salah", () => {
    cy.get('input[name="username"]').type("username-salah");
    cy.get('input[name="password"]').type("admin123");
    cy.get('button[type="submit"]').click();

    cy.get(".oxd-alert-content-text")
      .should("be.visible")
      .and("contain", "Invalid credentials");
  });

  it("menampilkan pesan error jika username dan password salah", () => {
    cy.get('input[name="username"]').type("username-salah");
    cy.get('input[name="password"]').type("password-salah");
    cy.get('button[type="submit"]').click();

    cy.get(".oxd-alert-content-text")
      .should("be.visible")
      .and("contain", "Invalid credentials");
  });

  it("menampilkan pesan Required jika username kosong", () => {
    cy.get('input[name="password"]').type("admin123");
    cy.get('button[type="submit"]').click();

    cy.get(".oxd-input-field-error-message")
      .should("be.visible")
      .and("contain", "Required");
  });

  it("menampilkan pesan Required jika password kosong", () => {
    cy.get('input[name="username"]').type("Admin");
    cy.get('button[type="submit"]').click();

    cy.get(".oxd-input-field-error-message")
      .should("be.visible")
      .and("contain", "Required");
  });

  it("menampilkan pesan Required di kedua kolom jika username dan password kosong", () => {
    cy.get('button[type="submit"]').click();

    cy.get(".oxd-input-field-error-message")
      .should("have.length", 2)
      .and("contain", "Required");
  });

  it("menyamarkan password yang diketik", () => {
    cy.get('input[name="password"]')
      .should("have.attr", "type", "password")
      .type("admin123");
  });

  it("berhasil login dengan username huruf kecil", () => {
    cy.get('input[name="username"]').type("admin");
    cy.get('input[name="password"]').type("admin123");
    cy.get('button[type="submit"]').click();

    cy.url().should("include", "/dashboard/index");
    cy.contains("h6", "Dashboard").should("be.visible");
  });

  it("menampilkan judul Login dan tombol Login", () => {
    cy.contains("h5", "Login").should("be.visible");
    cy.get('button[type="submit"]').should("be.visible").and("contain", "Login");
  });

  it("membuka halaman reset password dari link Forgot your password?", () => {
    cy.contains("Forgot your password?").click();

    cy.url().should("include", "/auth/requestPasswordResetCode");
    cy.contains("h6", "Reset Password").should("be.visible");
  });

  it("kembali ke halaman login setelah logout dari Dashboard", () => {
    cy.on("uncaught:exception", (error) => {
      if (error.message.includes("Cannot read properties of undefined (reading 'response')")) {
        Cypress.log({
          name: "Dashboard API warning",
          message: error.message,
        });
        return false;
      }
    });

    cy.get('input[name="username"]').type("Admin");
    cy.get('input[name="password"]').type("admin123");
    cy.get('button[type="submit"]').click();

    cy.contains("h6", "Dashboard").should("be.visible");
    cy.get(".oxd-userdropdown-tab").click();
    cy.contains("a", "Logout").click();

    cy.url().should("include", "/auth/login");
    cy.contains("h5", "Login").should("be.visible");
  });
});
