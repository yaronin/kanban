"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Card } from "@/lib/types";

type KanbanCardProps = {
  card: Card;
  onDelete: () => void;
};

export function KanbanCard({ card, onDelete }: KanbanCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: card.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <article
      ref={setNodeRef}
      style={style}
      data-testid={`card-${card.id}`}
      className={`group rounded-md border border-l-4 bg-surface p-3 ${
        isDragging
          ? "border-brand-orange border-l-brand-pink shadow-lg ring-2 ring-brand-orange/40"
          : "border-gray-border border-l-brand-pink shadow-sm hover:border-brand-coral/60 hover:border-l-brand-orange hover:bg-brand-orange-light/50"
      }`}
    >
      <div className="flex items-start gap-2">
        <button
          type="button"
          className="mt-0.5 cursor-grab touch-none text-brand-pink/70 hover:text-brand-orange active:cursor-grabbing"
          aria-label={`Drag ${card.title}`}
          {...attributes}
          {...listeners}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="currentColor"
            aria-hidden
          >
            <circle cx="4" cy="3" r="1.2" />
            <circle cx="10" cy="3" r="1.2" />
            <circle cx="4" cy="7" r="1.2" />
            <circle cx="10" cy="7" r="1.2" />
            <circle cx="4" cy="11" r="1.2" />
            <circle cx="10" cy="11" r="1.2" />
          </svg>
        </button>
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-semibold text-navy group-hover:text-brand-magenta">
            {card.title}
          </h3>
          {card.details ? (
            <p className="mt-1 text-xs leading-relaxed text-gray-text">
              {card.details}
            </p>
          ) : null}
        </div>
        <button
          type="button"
          className="shrink-0 rounded p-1 text-gray-text opacity-0 transition-opacity hover:bg-brand-pink-light hover:text-brand-magenta group-hover:opacity-100"
          onClick={onDelete}
          aria-label={`Delete ${card.title}`}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden
          >
            <path d="M2 4h10M5 4V2.5h4V4M5.5 6.5v4M8.5 6.5v4M3.5 4l.5 8h6l.5-8" />
          </svg>
        </button>
      </div>
    </article>
  );
}
