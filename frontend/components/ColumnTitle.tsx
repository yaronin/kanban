"use client";

import { useEffect, useRef, useState } from "react";

type ColumnTitleProps = {
  title: string;
  onRename: (title: string) => void;
};

export function ColumnTitle({ title, onRename }: ColumnTitleProps) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(title);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setValue(title);
  }, [title]);

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [editing]);

  function save() {
    const trimmed = value.trim();
    if (trimmed && trimmed !== title) {
      onRename(trimmed);
    } else {
      setValue(title);
    }
    setEditing(false);
  }

  if (editing) {
    return (
      <input
        ref={inputRef}
        className="w-full rounded border border-brand-pink bg-surface px-2 py-1 text-sm font-semibold text-navy outline-none focus:ring-2 focus:ring-brand-orange/40"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={save}
        onKeyDown={(e) => {
          if (e.key === "Enter") save();
          if (e.key === "Escape") {
            setValue(title);
            setEditing(false);
          }
        }}
        aria-label="Column title"
      />
    );
  }

  return (
    <button
      type="button"
      className="w-full truncate text-left text-sm font-semibold text-brand-magenta hover:text-brand-orange"
      onClick={() => setEditing(true)}
      title="Click to rename"
    >
      {title}
    </button>
  );
}
