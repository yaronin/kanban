"use client";

import { FormEvent, useState } from "react";

type AddCardFormProps = {
  onAdd: (title: string, details: string) => void;
};

export function AddCardForm({ onAdd }: AddCardFormProps) {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [open, setOpen] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;
    onAdd(trimmedTitle, details.trim());
    setTitle("");
    setDetails("");
    setOpen(false);
  }

  if (!open) {
    return (
      <button
        type="button"
        className="mt-2 w-full rounded-md border border-dashed border-brand-pink-muted px-3 py-2 text-sm font-medium text-brand-magenta transition-colors hover:border-brand-orange hover:bg-brand-orange-light hover:text-brand-orange"
        onClick={() => setOpen(true)}
      >
        + Add card
      </button>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-2 space-y-2 rounded-md border border-brand-pink-muted/60 bg-brand-pink-light/50 p-3 shadow-sm"
    >
      <label className="block text-xs font-medium text-brand-magenta">
        Title
        <input
          className="mt-1 w-full rounded border border-brand-pink-muted/60 bg-surface px-2 py-1.5 text-sm text-navy outline-none focus:border-brand-pink focus:ring-2 focus:ring-brand-pink/25"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Card title"
          autoFocus
          required
        />
      </label>
      <label className="block text-xs font-medium text-brand-magenta">
        Details
        <textarea
          className="mt-1 w-full resize-none rounded border border-brand-pink-muted/60 bg-surface px-2 py-1.5 text-sm text-navy outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/25"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Optional details"
          rows={2}
        />
      </label>
      <div className="flex gap-2">
        <button
          type="submit"
          className="brand-gradient-bg rounded-md px-3 py-1.5 text-sm font-medium text-white shadow-sm hover:opacity-90"
        >
          Add
        </button>
        <button
          type="button"
          className="rounded-md px-3 py-1.5 text-sm text-brand-magenta hover:bg-brand-pink-light"
          onClick={() => {
            setOpen(false);
            setTitle("");
            setDetails("");
          }}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
