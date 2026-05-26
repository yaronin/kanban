import { describe, expect, it } from "vitest";
import { boardReducer } from "./board-reducer";
import { initialBoard } from "./dummy-data";

describe("boardReducer", () => {
  it("renames a column without affecting others", () => {
    const next = boardReducer(initialBoard, {
      type: "RENAME_COLUMN",
      columnId: "col-1",
      title: "Ideas",
    });

    expect(next.columns.find((c) => c.id === "col-1")?.title).toBe("Ideas");
    expect(next.columns.find((c) => c.id === "col-2")?.title).toBe("Ready");
    expect(next.cards).toEqual(initialBoard.cards);
  });

  it("adds a card to the specified column", () => {
    const next = boardReducer(initialBoard, {
      type: "ADD_CARD",
      columnId: "col-2",
      cardId: "card-new",
      title: "New task",
      details: "Some details",
    });

    expect(next.cards["card-new"]).toEqual({
      id: "card-new",
      title: "New task",
      details: "Some details",
    });
    expect(next.columns.find((c) => c.id === "col-2")?.cardIds).toContain(
      "card-new",
    );
  });

  it("deletes a card from cards and column cardIds", () => {
    const next = boardReducer(initialBoard, {
      type: "DELETE_CARD",
      cardId: "card-4",
    });

    expect(next.cards["card-4"]).toBeUndefined();
    expect(
      next.columns.every((col) => !col.cardIds.includes("card-4")),
    ).toBe(true);
  });

  it("reorders a card within the same column", () => {
    const board = {
      ...initialBoard,
      columns: initialBoard.columns.map((col) =>
        col.id === "col-3"
          ? { ...col, cardIds: ["card-4", "card-5"] }
          : col,
      ),
    };

    const next = boardReducer(board, {
      type: "MOVE_CARD",
      cardId: "card-4",
      toColumnId: "col-3",
      toIndex: 1,
    });

    expect(next.columns.find((c) => c.id === "col-3")?.cardIds).toEqual([
      "card-5",
      "card-4",
    ]);
  });

  it("moves a card to another column", () => {
    const next = boardReducer(initialBoard, {
      type: "MOVE_CARD",
      cardId: "card-1",
      toColumnId: "col-5",
      toIndex: 0,
    });

    const backlog = next.columns.find((c) => c.id === "col-1");
    const done = next.columns.find((c) => c.id === "col-5");

    expect(backlog?.cardIds).not.toContain("card-1");
    expect(done?.cardIds[0]).toBe("card-1");
    expect(next.cards["card-1"]).toBeDefined();
  });

  it("moves a card to an empty column at index 0", () => {
    const board = {
      ...initialBoard,
      columns: initialBoard.columns.map((col) =>
        col.id === "col-2" ? { ...col, cardIds: [] } : col,
      ),
    };

    const next = boardReducer(board, {
      type: "MOVE_CARD",
      cardId: "card-1",
      toColumnId: "col-2",
      toIndex: 0,
    });

    expect(next.columns.find((c) => c.id === "col-2")?.cardIds).toEqual([
      "card-1",
    ]);
  });

  it("appends a card at the end of the target column", () => {
    const next = boardReducer(initialBoard, {
      type: "MOVE_CARD",
      cardId: "card-3",
      toColumnId: "col-1",
      toIndex: 99,
    });

    const backlog = next.columns.find((c) => c.id === "col-1");
    expect(backlog?.cardIds[backlog.cardIds.length - 1]).toBe("card-3");
  });
});
