"use client";

import { useState, type FormEvent } from "react";

type AddCardFormProps = {
  onAdd: (title: string, details: string) => void;
  onCancel: () => void;
};

export function AddCardForm({ onAdd, onCancel }: AddCardFormProps) {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title, details);
    setTitle("");
    setDetails("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-2 space-y-2 rounded-lg border border-[var(--primary)]/20 bg-white p-3 shadow-sm"
      data-testid="add-card-form"
    >
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full rounded border border-gray-200 px-2 py-1.5 text-sm text-[var(--navy)] outline-none focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)]"
        autoFocus
        data-testid="add-card-title"
      />
      <textarea
        placeholder="Details"
        value={details}
        onChange={(e) => setDetails(e.target.value)}
        rows={2}
        className="w-full resize-none rounded border border-gray-200 px-2 py-1.5 text-sm text-[var(--gray)] outline-none focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)]"
        data-testid="add-card-details"
      />
      <div className="flex gap-2">
        <button
          type="submit"
          className="min-h-9 rounded bg-[var(--secondary)] px-4 py-2 text-xs font-medium text-white hover:opacity-90"
        >
          Add
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="min-h-9 rounded px-4 py-2 text-xs text-[var(--gray)] hover:bg-gray-100"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
