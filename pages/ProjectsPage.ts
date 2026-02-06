import { Locator, Page } from "@playwright/test";

// Task: Login Automation

// TODO: use data-driven techniques
// Drive test scenarios from a JSON object
// Minimize code duplication

export class ProjectsPage {
  private readonly page: Page;
  readonly header: Locator;
  private readonly navbar: Locator;
  private readonly board: Locator;

  private readonly columnSelector = "div.flex.flex-col";
  private readonly cardSelector = "div.bg-white.p-4";
  private readonly tagsSelector = "span.px-2.py-1";


  constructor(page: Page) {
    this.page = page;
    this.header = this.page.getByRole("banner").locator("h1");
    this.navbar = this.page.getByRole("navigation");
    this.board = this.page.locator("main");
  }

  async selectProject(project: string) {
    const navButton = this.navbar.getByRole("button", { name: project });
    await navButton.click();
  }

  getColumn(name: string) {
    return this.board
      .locator(this.columnSelector)
      .filter({ 
        has: this.page.getByRole("heading", { name }) 
      });
  }

  getCard(column: Locator, cardName: string) {
    return column.locator(this.cardSelector).filter({
      has: this.page.getByRole("heading", { name: cardName })
    })
  }

  getTags(card: Locator) {
    return card.locator(this.tagsSelector);
  }
}