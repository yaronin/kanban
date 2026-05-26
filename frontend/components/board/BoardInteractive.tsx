"use client";

import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { useReducer, useState } from "react";
import { boardReducer } from "@/lib/board-reducer";
import { initialBoard } from "@/lib/dummy-data";
import type { Board as BoardState, Card } from "@/lib/types";
import { KanbanCard } from "../KanbanCard";
import { KanbanColumn } from "../KanbanColumn";
import { BoardHeader } from "./BoardHeader";

function findColumnForCard(board: BoardState, cardId: string) {
  return board.columns.find((col) => col.cardIds.includes(cardId));
}

function resolveDropTarget(board: BoardState, overId: string) {
  const column = board.columns.find((col) => col.id === overId);
  if (column) {
    return { columnId: column.id, index: column.cardIds.length };
  }

  const overColumn = findColumnForCard(board, overId);
  if (overColumn) {
    const index = overColumn.cardIds.indexOf(overId);
    return { columnId: overColumn.id, index };
  }

  return null;
}

let nextCardId = 0;
function createCardId() {
  nextCardId += 1;
  return `card-${nextCardId}`;
}

export function BoardInteractive() {
  const [board, dispatch] = useReducer(boardReducer, initialBoard);
  const [activeCard, setActiveCard] = useState<Card | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 6 },
    }),
  );

  function handleDragStart(event: DragStartEvent) {
    const card = board.cards[String(event.active.id)];
    setActiveCard(card ?? null);
  }

  function handleDragEnd(event: DragEndEvent) {
    setActiveCard(null);
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const cardId = String(active.id);
    const target = resolveDropTarget(board, String(over.id));
    if (!target) return;

    const sourceColumn = findColumnForCard(board, cardId);
    if (!sourceColumn) return;

    let toIndex = target.index;
    if (sourceColumn.id === target.columnId) {
      const fromIndex = sourceColumn.cardIds.indexOf(cardId);
      if (fromIndex < toIndex) toIndex -= 1;
    }

    dispatch({
      type: "MOVE_CARD",
      cardId,
      toColumnId: target.columnId,
      toIndex,
    });
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <BoardHeader title={board.title} />

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div
          className="flex flex-1 gap-4 overflow-x-auto p-5 sm:p-6"
          data-testid="board-columns"
        >
          {board.columns.map((column) => (
            <KanbanColumn
              key={column.id}
              column={column}
              cards={board.cards}
              onRename={(title) =>
                dispatch({
                  type: "RENAME_COLUMN",
                  columnId: column.id,
                  title,
                })
              }
              onAddCard={(title, details) =>
                dispatch({
                  type: "ADD_CARD",
                  columnId: column.id,
                  cardId: createCardId(),
                  title,
                  details,
                })
              }
              onDeleteCard={(cardId) =>
                dispatch({ type: "DELETE_CARD", cardId })
              }
            />
          ))}
        </div>

        <DragOverlay>
          {activeCard ? (
            <div className="w-72 rotate-1 opacity-95">
              <KanbanCard card={activeCard} onDelete={() => {}} />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}
