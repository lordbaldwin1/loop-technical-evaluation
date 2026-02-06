import { Locator, Page } from "@playwright/test";
import { TestUser } from "../data/schema";


export class LoginPage {
  private readonly page: Page;
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly signInButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = this.page.getByLabel("Username");
    this.passwordInput = this.page.getByLabel("Password");
    this.signInButton = this.page.getByRole("button", { name: "Sign in" });
  }

  async goto() {
    await this.page.goto("/");
  }

  async login(testUser: TestUser) {
    await this.usernameInput.fill(testUser.username);
    await this.passwordInput.fill(testUser.password);
    await this.signInButton.click();
  }
}