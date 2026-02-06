import { test as base, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { ProjectsPage } from "../pages/ProjectsPage";
import { PROJECT_CASES, TEST_USER, type TestUser } from "../data/schema";

type Fixtures = {
  loginPage: LoginPage;
  projectsPage: ProjectsPage;
  testUser: TestUser;
};

const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  testUser: async ({ }, use) => {
    await use(TEST_USER);
  },

  projectsPage: async ({ page, loginPage, testUser }, use) => {
    const projectsPage = new ProjectsPage(page);

    await loginPage.goto();
    await loginPage.login(testUser);

    await use(projectsPage);
  },
});

test.describe("Projects Page Tests", () => {
  PROJECT_CASES.forEach(({ expectedProject, expectedColumn, expectedCard, expectedTags }) => {
    test(`${expectedProject}: Should have ${expectedCard} in ${expectedColumn} with tags: ${expectedTags}`, async ({ projectsPage }) => {
      await projectsPage.selectProject(expectedProject);
      await expect(projectsPage.header).toHaveText(expectedProject);

      const column = projectsPage.getColumn(expectedColumn);
      await expect(column).toContainText(expectedCard);

      const card = projectsPage.getCard(column, expectedCard);
      await expect(card).toBeVisible();

      const tags = projectsPage.getTags(card);
      await expect(tags).toHaveText(expectedTags);
    });
  });
});
