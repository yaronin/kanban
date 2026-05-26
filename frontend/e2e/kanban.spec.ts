import { expect, test } from "@playwright/test";

async function waitForInteractiveBoard(page: import("@playwright/test").Page) {
  await page.getByRole("button", {
    name: "Drag Research competitors",
  }).waitFor({ timeout: 15_000 });
}

test("has no React hydration errors", async ({ page }) => {
  const hydrationErrors: string[] = [];

  page.on("console", (msg) => {
    const text = msg.text();
    if (
      msg.type() === "error" &&
      /hydration|Hydration|did not match|server rendered HTML/i.test(text)
    ) {
      hydrationErrors.push(text);
    }
  });

  await page.goto("/");
  await waitForInteractiveBoard(page);

  expect(hydrationErrors).toEqual([]);
});

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await waitForInteractiveBoard(page);
});

test("loads board with title and five columns", async ({ page }) => {
  await expect(page.getByTestId("board-title")).toHaveText("Product Launch");
  await expect(page.getByTestId("board-columns")).toBeVisible();

  for (const title of [
    "Backlog",
    "Ready",
    "In Progress",
    "Review",
    "Done",
  ]) {
    await expect(page.getByRole("button", { name: title })).toBeVisible();
  }

  await expect(page.getByTestId("card-card-1")).toBeVisible();
});

test("renames a column", async ({ page }) => {
  await page.getByRole("button", { name: "Backlog" }).click();
  const input = page.getByLabel("Column title");
  await input.fill("Ideas");
  await input.press("Enter");

  await expect(page.getByRole("button", { name: "Ideas" })).toBeVisible();
});

test("adds a card to a column", async ({ page }) => {
  const column = page.getByTestId("column-col-2");
  await column.getByRole("button", { name: "+ Add card" }).click();
  await column.getByPlaceholder("Card title").fill("E2E test card");
  await column.getByRole("button", { name: "Add" }).click();

  await expect(
    column.getByRole("heading", { name: "E2E test card" }),
  ).toBeVisible();
});

test("deletes a card", async ({ page }) => {
  const card = page.getByTestId("card-card-8");
  await card.hover();
  await card.getByRole("button", { name: "Delete Team kickoff" }).click();

  await expect(page.getByText("Team kickoff")).not.toBeVisible();
});

test("drags a card to another column", async ({ page }) => {
  const card = page.getByTestId("card-card-1");
  const dragHandle = card.getByRole("button", {
    name: "Drag Research competitors",
  });
  const targetColumn = page.getByTestId("column-col-5");

  const handleBox = await dragHandle.boundingBox();
  const columnBox = await targetColumn.boundingBox();
  if (!handleBox || !columnBox) {
    throw new Error("Could not resolve drag coordinates");
  }

  await page.mouse.move(
    handleBox.x + handleBox.width / 2,
    handleBox.y + handleBox.height / 2,
  );
  await page.mouse.down();
  await page.mouse.move(
    columnBox.x + columnBox.width / 2,
    columnBox.y + 120,
    { steps: 12 },
  );
  await page.mouse.up();

  await expect(targetColumn.getByTestId("card-card-1")).toBeVisible();
  await expect(
    page.getByTestId("column-col-1").getByTestId("card-card-1"),
  ).toHaveCount(0);
});
