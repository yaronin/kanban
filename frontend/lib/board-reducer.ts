import type { Board } from "./types";

export type BoardAction =
  | { type: "RENAME_COLUMN"; columnId: string; title: string }
  | {
      type: "ADD_CARD";
      columnId: string;
      cardId: string;
      title: string;
      details: string;
    }
  | { type: "DELETE_CARD"; cardId: string }
  | {
      type: "MOVE_CARD";
      cardId: string;
      toColumnId: string;
      toIndex: number;
    };

function findColumnWithCard(board: Board, cardId: string): string | null {
  for (const column of board.columns) {
    if (column.cardIds.includes(cardId)) {
      return column.id;
    }
  }
  return null;
}

export function boardReducer(state: Board, action: BoardAction): Board {
  switch (action.type) {
    case "RENAME_COLUMN": {
      return {
        ...state,
        columns: state.columns.map((col) =>
          col.id === action.columnId ? { ...col, title: action.title } : col,
        ),
      };
    }
    case "ADD_CARD": {
      const card = {
        id: action.cardId,
        title: action.title,
        details: action.details,
      };
      return {
        ...state,
        cards: { ...state.cards, [action.cardId]: card },
        columns: state.columns.map((col) =>
          col.id === action.columnId
            ? { ...col, cardIds: [...col.cardIds, action.cardId] }
            : col,
        ),
      };
    }
    case "DELETE_CARD": {
      const { [action.cardId]: _removed, ...remainingCards } = state.cards;
      return {
        ...state,
        cards: remainingCards,
        columns: state.columns.map((col) => ({
          ...col,
          cardIds: col.cardIds.filter((id) => id !== action.cardId),
        })),
      };
    }
    case "MOVE_CARD": {
      const fromColumnId = findColumnWithCard(state, action.cardId);
      if (!fromColumnId) return state;

      const columns = state.columns.map((col) => {
        if (col.id === fromColumnId) {
          return {
            ...col,
            cardIds: col.cardIds.filter((id) => id !== action.cardId),
          };
        }
        return col;
      });

      return {
        ...state,
        columns: columns.map((col) => {
          if (col.id !== action.toColumnId) return col;
          const nextIds = [...col.cardIds];
          const insertAt = Math.min(
            Math.max(action.toIndex, 0),
            nextIds.length,
          );
          nextIds.splice(insertAt, 0, action.cardId);
          return { ...col, cardIds: nextIds };
        }),
      };
    }
    default:
      return state;
  }
}
