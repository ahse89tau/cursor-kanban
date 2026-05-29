"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Card as CardType } from "@/lib/types";

type CardProps = {
  card: CardType;
  columnId: string;
  onDelete: (columnId: string, cardId: string) => void;
};

export function Card({ card, columnId, onDelete }: CardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: card.id, data: { columnId } });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <article
      ref={setNodeRef}
      style={style}
      className={`group rounded-lg border bg-white p-3 shadow-sm transition-shadow hover:shadow-md ${
        isDragging
          ? "border-[var(--accent)] opacity-40"
          : "border-gray-200 hover:border-[var(--primary)]/40"
      }`}
      data-testid={`card-${card.id}`}
    >
      <div className="flex items-start gap-2">
        <button
          type="button"
          className="-m-1 mt-0.5 cursor-grab touch-none rounded p-2 text-[var(--gray)] active:cursor-grabbing sm:-m-0 sm:p-0.5"
          aria-label={`Drag ${card.title}`}
          {...attributes}
          {...listeners}
          data-testid={`card-drag-${card.id}`}
        >
          <GripIcon />
        </button>
        <div className="min-w-0 flex-1">
          <CardContent card={card} />
        </div>
        <button
          type="button"
          onClick={() => onDelete(columnId, card.id)}
          className="-m-1 shrink-0 rounded p-2 text-[var(--gray)] opacity-100 transition-opacity hover:bg-red-50 hover:text-red-600 sm:-m-0 sm:p-1 sm:opacity-0 sm:group-hover:opacity-100"
          aria-label={`Delete ${card.title}`}
          data-testid={`card-delete-${card.id}`}
        >
          <TrashIcon />
        </button>
      </div>
    </article>
  );
}

export function CardOverlay({ card }: { card: CardType }) {
  return (
    <article
      className="w-[min(18rem,85vw)] rounded-lg border border-[var(--accent)] bg-white p-3 shadow-lg ring-2 ring-[var(--accent)]"
      data-testid={`card-overlay-${card.id}`}
    >
      <CardContent card={card} />
    </article>
  );
}

function CardContent({ card }: { card: CardType }) {
  return (
    <>
      <h3 className="text-sm font-semibold text-[var(--navy)]">{card.title}</h3>
      {card.details ? (
        <p className="mt-1 text-xs leading-relaxed text-[var(--gray)]">
          {card.details}
        </p>
      ) : null}
    </>
  );
}

function GripIcon() {
  return (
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
  );
}

function TrashIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden
    >
      <path d="M2 4h10M5 4V2.5h4V4M5.5 6v4M8.5 6v4M3.5 4l.5 7.5h6L10.5 4" />
    </svg>
  );
}
