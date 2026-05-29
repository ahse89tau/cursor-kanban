import { test, expect } from "@playwright/test";

test.describe("Kanban board", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("loads five columns with seed cards", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Project Board" })).toBeVisible();
    await expect(page.getByTestId("column-col-backlog")).toBeVisible();
    await expect(page.getByTestId("column-col-discovery")).toBeVisible();
    await expect(page.getByTestId("column-col-progress")).toBeVisible();
    await expect(page.getByTestId("column-col-review")).toBeVisible();
    await expect(page.getByTestId("column-col-done")).toBeVisible();
    await expect(page.getByText("Research competitors")).toBeVisible();
    await expect(page.getByText("Implement drag and drop")).toBeVisible();
  });

  test("adds a card", async ({ page }) => {
    const doneColumn = page.getByTestId("column-col-done");
    await doneColumn.getByTestId("column-add-col-done").click();
    await page.getByTestId("add-card-title").fill("E2E task");
    await page.getByTestId("add-card-details").fill("Created by Playwright");
    await page
      .getByTestId("add-card-form")
      .getByRole("button", { name: "Add", exact: true })
      .click();
    await expect(doneColumn.getByText("E2E task")).toBeVisible();
  });

  test("deletes a card", async ({ page }) => {
    await page.getByTestId("card-delete-card-1").click();
    await expect(page.getByText("Research competitors")).not.toBeVisible();
  });

  test("renames a column", async ({ page }) => {
    await page.getByTestId("column-title-col-backlog").click();
    const input = page.getByTestId("column-rename-input-col-backlog");
    await input.fill("Ideas");
    await input.press("Enter");
    await expect(page.getByText("Ideas")).toBeVisible();
  });

  test("drags a card to another column", async ({ page }) => {
    const dragHandle = page.getByTestId("card-drag-card-1");
    const targetCard = page.getByTestId("card-card-3");

    const handleBox = await dragHandle.boundingBox();
    const targetBox = await targetCard.boundingBox();
    if (!handleBox || !targetBox) throw new Error("Missing drag targets");

    const startX = handleBox.x + handleBox.width / 2;
    const startY = handleBox.y + handleBox.height / 2;
    const endX = targetBox.x + targetBox.width / 2;
    const endY = targetBox.y + targetBox.height / 2;

    await page.mouse.move(startX, startY);
    await page.mouse.down();
    await page.mouse.move(startX, startY - 20, { steps: 5 });
    await page.mouse.move(endX, endY, { steps: 20 });
    await page.mouse.up();

    const discovery = page.getByTestId("column-col-discovery");
    const backlog = page.getByTestId("column-col-backlog");

    await expect(discovery.getByText("Research competitors")).toBeVisible({
      timeout: 10000,
    });
    await expect(backlog.getByText("Research competitors")).not.toBeVisible();
  });
});
