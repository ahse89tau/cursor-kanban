import { describe, it, expect } from "vitest";
import {
  addCard,
  deleteCard,
  moveCard,
  renameColumn,
  findColumnIdForCard,
} from "../boardActions";
import { initialBoard } from "../dummyData";

describe("renameColumn", () => {
  it("renames a column", () => {
    const result = renameColumn(initialBoard, "col-backlog", "Ideas");
    expect(result.columns[0].title).toBe("Ideas");
  });

  it("ignores empty rename", () => {
    const result = renameColumn(initialBoard, "col-backlog", "   ");
    expect(result).toBe(initialBoard);
  });
});

describe("addCard", () => {
  it("adds a card to a column", () => {
    const result = addCard(
      initialBoard,
      "col-done",
      "New task",
      "Some details",
      "card-new",
    );
    const done = result.columns.find((c) => c.id === "col-done")!;
    expect(done.cards.some((c) => c.id === "card-new")).toBe(true);
  });

  it("ignores empty title", () => {
    const result = addCard(initialBoard, "col-done", "  ", "details");
    expect(result).toBe(initialBoard);
  });
});

describe("deleteCard", () => {
  it("removes a card", () => {
    const result = deleteCard(initialBoard, "col-backlog", "card-1");
    const backlog = result.columns.find((c) => c.id === "col-backlog")!;
    expect(backlog.cards).toHaveLength(1);
    expect(backlog.cards[0].id).toBe("card-2");
  });

  it("handles deleting last card in column", () => {
    const result = deleteCard(initialBoard, "col-discovery", "card-3");
    const discovery = result.columns.find((c) => c.id === "col-discovery")!;
    expect(discovery.cards).toHaveLength(0);
  });
});

describe("moveCard", () => {
  it("moves a card to another column", () => {
    const result = moveCard(initialBoard, "card-1", "col-done", 0);
    const done = result.columns.find((c) => c.id === "col-done")!;
    expect(done.cards[0].id).toBe("card-1");
    const backlog = result.columns.find((c) => c.id === "col-backlog")!;
    expect(backlog.cards.some((c) => c.id === "card-1")).toBe(false);
  });

  it("reorders within the same column", () => {
    const result = moveCard(initialBoard, "card-1", "col-backlog", 1);
    const backlog = result.columns.find((c) => c.id === "col-backlog")!;
    expect(backlog.cards[0].id).toBe("card-2");
    expect(backlog.cards[1].id).toBe("card-1");
  });
});

describe("findColumnIdForCard", () => {
  it("finds the column containing a card", () => {
    expect(findColumnIdForCard(initialBoard, "card-5")).toBe("col-progress");
  });
});
