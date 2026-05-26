import { initialBoard } from "@/lib/dummy-data";
import { BoardHeader } from "./BoardHeader";

/** SSR-safe placeholder; no @dnd-kit or client-only APIs. */
export function BoardStatic() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <BoardHeader title={initialBoard.title} />
      <div
        className="flex flex-1 gap-4 overflow-x-auto p-5 sm:p-6"
        data-testid="board-columns"
      >
        {initialBoard.columns.map((column) => (
          <section
            key={column.id}
            data-testid={`column-${column.id}`}
            className="flex w-72 shrink-0 flex-col overflow-hidden rounded-lg border-2 border-brand-pink-muted/50 bg-column-bg shadow-sm"
          >
            <header className="column-header-bg border-b border-brand-pink-muted/40 px-3 py-3">
              <div className="brand-gradient-bar mb-2 h-1 w-full rounded-full" />
              <p className="text-sm font-semibold text-brand-magenta">
                {column.title}
              </p>
              <p className="mt-1 text-xs font-medium text-brand-coral">
                {column.cardIds.length} card
                {column.cardIds.length === 1 ? "" : "s"}
              </p>
            </header>
            <div className="flex flex-col gap-2 bg-gradient-to-b from-brand-pink-light/30 to-transparent p-3">
              {column.cardIds.map((cardId) => {
                const card = initialBoard.cards[cardId];
                if (!card) return null;
                return (
                  <article
                    key={card.id}
                    data-testid={`card-${card.id}`}
                    className="rounded-md border border-gray-border border-l-4 border-l-brand-pink bg-surface p-3 shadow-sm"
                  >
                    <h3 className="text-sm font-semibold text-navy">
                      {card.title}
                    </h3>
                    {card.details ? (
                      <p className="mt-1 text-xs leading-relaxed text-gray-text">
                        {card.details}
                      </p>
                    ) : null}
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
