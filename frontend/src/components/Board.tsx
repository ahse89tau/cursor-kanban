"use client";

import { useState } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  TouchSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  closestCorners,
  type DragStartEvent,
  type DragEndEvent,
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { initialBoard } from "@/lib/dummyData";
import type { BoardState, Card } from "@/lib/types";
import {
  addCard,
  deleteCard,
  moveCard,
  renameColumn,
  findColumnIdForCard,
} from "@/lib/boardActions";
import { Column } from "./Column";
import { CardOverlay } from "./Card";

export function Board() {
  const [board, setBoard] = useState<BoardState>(initialBoard);
  const [activeCard, setActiveCard] = useState<Card | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 200, tolerance: 6 },
    }),
    useSensor(KeyboardSensor),
  );

  function handleDragStart(event: DragStartEvent) {
    const cardId = String(event.active.id);
    for (const col of board.columns) {
      const card = col.cards.find((c) => c.id === cardId);
      if (card) {
        setActiveCard(card);
        break;
      }
    }
  }

  function handleDragEnd(event: DragEndEvent) {
    setActiveCard(null);
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const cardId = String(active.id);
    const overId = String(over.id);

    setBoard((prev) => {
      const sourceColumnId = findColumnIdForCard(prev, cardId);
      if (!sourceColumnId) return prev;

      const sourceColumn = prev.columns.find((c) => c.id === sourceColumnId)!;
      const sourceIndex = sourceColumn.cards.findIndex((c) => c.id === cardId);

      let destColumnId: string;
      let destIndex: number;

      const overColumn = prev.columns.find((c) => c.id === overId);
      if (overColumn) {
        destColumnId = overColumn.id;
        destIndex = overColumn.cards.length;
      } else {
        const destColumn = prev.columns.find((c) =>
          c.cards.some((card) => card.id === overId),
        );
        if (!destColumn) return prev;
        destColumnId = destColumn.id;
        destIndex = destColumn.cards.findIndex((c) => c.id === overId);
      }

      if (sourceColumnId === destColumnId) {
        return {
          columns: prev.columns.map((col) => {
            if (col.id !== sourceColumnId) return col;
            return {
              ...col,
              cards: arrayMove(col.cards, sourceIndex, destIndex),
            };
          }),
        };
      }

      return moveCard(prev, cardId, destColumnId, destIndex);
    });
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
        <header className="shrink-0 border-b border-gray-200 bg-white px-4 py-3 sm:px-6 sm:py-4">
          <h1 className="text-xl font-bold tracking-tight text-[var(--navy)] sm:text-2xl">
            Project Board
          </h1>
          <p className="mt-1 hidden text-sm text-[var(--gray)] sm:block">
            Drag cards between columns. Click a column title to rename.
          </p>
          <p className="mt-1 text-xs text-[var(--gray)] sm:hidden">
            Swipe columns. Tap title to rename.
          </p>
        </header>

        <div
          className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overflow-x-hidden p-3 sm:grid sm:grid-cols-2 sm:gap-4 sm:p-4 md:grid-cols-3 md:gap-4 md:p-4 xl:flex xl:flex-row xl:flex-nowrap xl:items-start xl:gap-4 xl:overflow-x-auto xl:overflow-y-hidden xl:p-6"
          data-testid="board-columns"
        >
          {board.columns.map((column) => (
            <Column
              key={column.id}
              column={column}
              onRename={(id, title) =>
                setBoard((prev) => renameColumn(prev, id, title))
              }
              onAddCard={(id, title, details) =>
                setBoard((prev) => addCard(prev, id, title, details))
              }
              onDeleteCard={(id, cardId) =>
                setBoard((prev) => deleteCard(prev, id, cardId))
              }
            />
          ))}
        </div>
      </div>

      <DragOverlay>
        {activeCard ? <CardOverlay card={activeCard} /> : null}
      </DragOverlay>
    </DndContext>
  );
}
