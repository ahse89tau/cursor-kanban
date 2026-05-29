"use client";

import { useState, useRef, useEffect, type KeyboardEvent } from "react";
import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import type { Column as ColumnType } from "@/lib/types";
import { Card } from "./Card";
import { AddCardForm } from "./AddCardForm";

type ColumnProps = {
  column: ColumnType;
  onRename: (columnId: string, title: string) => void;
  onAddCard: (columnId: string, title: string, details: string) => void;
  onDeleteCard: (columnId: string, cardId: string) => void;
};

export function Column({
  column,
  onRename,
  onAddCard,
  onDeleteCard,
}: ColumnProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(column.title);
  const [showAddForm, setShowAddForm] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  useEffect(() => {
    if (isEditing) inputRef.current?.focus();
  }, [isEditing]);

  useEffect(() => {
    if (!isEditing) setEditTitle(column.title);
  }, [column.title, isEditing]);

  function saveTitle() {
    onRename(column.id, editTitle);
    setIsEditing(false);
  }

  function handleTitleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") saveTitle();
    if (e.key === "Escape") {
      setEditTitle(column.title);
      setIsEditing(false);
    }
  }

  return (
    <section
      className="flex h-full max-h-[calc(100dvh-7.5rem)] w-full flex-col rounded-xl border border-[var(--primary)]/25 bg-[#f8fafc] shadow-sm sm:max-h-[calc(100dvh-8.5rem)] xl:w-72 xl:flex-shrink-0 xl:max-h-[calc(100dvh-9rem)]"
      data-testid={`column-${column.id}`}
    >
      <header className="border-b border-[var(--primary)]/20 px-3 py-3">
        {isEditing ? (
          <input
            ref={inputRef}
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onBlur={saveTitle}
            onKeyDown={handleTitleKeyDown}
            className="w-full rounded border border-[var(--primary)] bg-white px-2 py-1 text-sm font-semibold text-[var(--navy)] outline-none"
            data-testid={`column-rename-input-${column.id}`}
          />
        ) : (
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="w-full text-left text-sm font-semibold text-[var(--navy)] hover:text-[var(--primary)]"
            data-testid={`column-title-${column.id}`}
          >
            {column.title}
            <span className="ml-2 text-xs font-normal text-[var(--gray)]">
              {column.cards.length}
            </span>
          </button>
        )}
      </header>

      <div
        ref={setNodeRef}
        className={`flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto overscroll-y-contain p-3 transition-colors ${
          isOver ? "bg-[var(--primary)]/5" : ""
        }`}
        data-testid={`column-drop-${column.id}`}
      >
        <SortableContext
          items={column.cards.map((c) => c.id)}
          strategy={verticalListSortingStrategy}
        >
          {column.cards.map((card) => (
            <Card
              key={card.id}
              card={card}
              columnId={column.id}
              onDelete={onDeleteCard}
            />
          ))}
        </SortableContext>

        {showAddForm ? (
          <AddCardForm
            onAdd={(title, details) => {
              onAddCard(column.id, title, details);
              setShowAddForm(false);
            }}
            onCancel={() => setShowAddForm(false)}
          />
        ) : (
          <button
            type="button"
            onClick={() => setShowAddForm(true)}
            className="mt-1 rounded-lg border border-dashed border-[var(--secondary)]/40 px-3 py-2 text-xs font-medium text-[var(--secondary)] hover:border-[var(--secondary)] hover:bg-[var(--secondary)]/5"
            data-testid={`column-add-${column.id}`}
          >
            + Add card
          </button>
        )}
      </div>
    </section>
  );
}
