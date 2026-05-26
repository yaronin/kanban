"use client";

import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useDroppable } from "@dnd-kit/core";
import type { Board, Column } from "@/lib/types";
import { AddCardForm } from "./AddCardForm";
import { ColumnTitle } from "./ColumnTitle";
import { KanbanCard } from "./KanbanCard";

type KanbanColumnProps = {
  column: Column;
  cards: Board["cards"];
  onRename: (title: string) => void;
  onAddCard: (title: string, details: string) => void;
  onDeleteCard: (cardId: string) => void;
};

export function KanbanColumn({
  column,
  cards,
  onRename,
  onAddCard,
  onDeleteCard,
}: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  return (
    <section
      data-testid={`column-${column.id}`}
      className={`flex w-72 shrink-0 flex-col overflow-hidden rounded-lg border-2 bg-column-bg shadow-sm ${
        isOver
          ? "border-brand-orange bg-brand-orange-light/40 ring-2 ring-brand-pink/30"
          : "border-brand-pink-muted/50"
      }`}
    >
      <header className="column-header-bg border-b border-brand-pink-muted/40 px-3 py-3">
        <div className="brand-gradient-bar mb-2 h-1 w-full rounded-full" />
        <ColumnTitle title={column.title} onRename={onRename} />
        <p className="mt-1 text-xs font-medium text-brand-coral">
          {column.cardIds.length} card{column.cardIds.length === 1 ? "" : "s"}
        </p>
      </header>
      <div
        ref={setNodeRef}
        className="flex min-h-[140px] flex-1 flex-col gap-2 overflow-y-auto bg-gradient-to-b from-brand-pink-light/30 to-transparent p-3"
      >
        <SortableContext
          items={column.cardIds}
          strategy={verticalListSortingStrategy}
        >
          {column.cardIds.map((cardId) => {
            const card = cards[cardId];
            if (!card) return null;
            return (
              <KanbanCard
                key={card.id}
                card={card}
                onDelete={() => onDeleteCard(card.id)}
              />
            );
          })}
        </SortableContext>
        <AddCardForm onAdd={onAddCard} />
      </div>
    </section>
  );
}
