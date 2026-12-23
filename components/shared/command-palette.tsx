"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { profile, projects } from "../../content/portfolio";
import { Icon } from "./icon";

type Action = {
  id: string;
  label: string;
  group: string;
  href: string;
  external?: boolean;
};

const actions: readonly Action[] = [
  { id: "top", label: "Hero / Top", group: "Navigate", href: "#top" },
  { id: "about", label: "About", group: "Navigate", href: "#about" },
  { id: "work", label: "Selected Work", group: "Navigate", href: "#work" },
  { id: "experience", label: "Experience", group: "Navigate", href: "#experience" },
  { id: "contact", label: "Contact", group: "Navigate", href: "#contact" },
  { id: "resume", label: "Resume (Print View)", group: "Navigate", href: "/resume" },
  ...projects.flatMap((p) =>
    p.links.map((link) => ({
      id: `${p.id}-${link.label.toLowerCase().replace(/\s+/g, "-")}`,
      label: `${p.name} — ${link.label}`,
      group: "Projects",
      href: link.href,
      external: true,
    })),
  ),
  { id: "email", label: profile.email, group: "Connect", href: `mailto:${profile.email}` },
  { id: "github", label: "GitHub", group: "Connect", href: profile.github, external: true },
  { id: "linkedin", label: "LinkedIn", group: "Connect", href: profile.linkedin, external: true },
];

export function CommandPalette() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q),
    );
  }, [query]);

  const safeIndex = filtered.length ? Math.min(activeIndex, filtered.length - 1) : -1;
  const activeItem = safeIndex >= 0 ? filtered[safeIndex] : null;
  const activeOptionId = activeItem ? `cmd-option-${activeItem.id}` : undefined;

  const announcement = !open
    ? ""
    : !filtered.length
      ? "No matches."
      : `${filtered.length} ${filtered.length === 1 ? "result" : "results"}. ${activeItem?.label}, ${activeItem?.group}, ${safeIndex + 1} of ${filtered.length}.`;

  function openPalette() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    lastFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setQuery("");
    setActiveIndex(0);
    setOpen(true);
    dialog.showModal();
    requestAnimationFrame(() => inputRef.current?.focus());
  }

  function closePalette() {
    dialogRef.current?.close();
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (dialog.open) dialog.close();
        else openPalette();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open || !activeOptionId) return;
    listRef.current?.querySelector(`#${CSS.escape(activeOptionId)}`)?.scrollIntoView({ block: "nearest" });
  }, [open, activeOptionId]);

  function handleInputKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (!filtered.length) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((current) => (current + 1) % filtered.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((current) => (current - 1 + filtered.length) % filtered.length);
    } else if (event.key === "Enter" && activeOptionId) {
      event.preventDefault();
      const link = listRef.current?.querySelector<HTMLAnchorElement>(`#${CSS.escape(activeOptionId)} a`);
      link?.click();
    }
  }

  function handleClose() {
    setOpen(false);
    const target = lastFocusRef.current;
    lastFocusRef.current = null;
    if (target?.isConnected) {
      requestAnimationFrame(() => target.focus({ preventScroll: true }));
    }
  }

  return (
    <>
      <button
        type="button"
        className="cmd-trigger"
        onClick={openPalette}
        aria-label="Open quick navigation (Ctrl+K)"
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <kbd>⌘K</kbd>
      </button>

      <dialog
        ref={dialogRef}
        className="cmd-dialog"
        aria-label="Quick navigation"
        onClose={handleClose}
        onClick={(e) => {
          if (e.target === e.currentTarget) closePalette();
        }}
      >
        <div className="cmd-head">
          <input
            ref={inputRef}
            type="search"
            role="combobox"
            aria-expanded={open}
            aria-controls="cmd-listbox"
            aria-autocomplete="list"
            aria-activedescendant={activeOptionId}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Jump to a section, project, or link..."
            aria-label="Filter quick navigation"
          />
          <button type="button" className="cmd-close" onClick={closePalette} aria-label="Close">
            <Icon name="close" />
          </button>
        </div>
        <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">
          {announcement}
        </span>
        <ul ref={listRef} id="cmd-listbox" className="cmd-list" role="listbox" aria-label="Quick navigation options">
          {filtered.map((item, index) => (
            <li
              key={item.id}
              id={`cmd-option-${item.id}`}
              role="option"
              aria-selected={index === safeIndex}
              onMouseMove={() => {
                if (activeIndex !== index) setActiveIndex(index);
              }}
            >
              <a
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noreferrer" : undefined}
                tabIndex={-1}
                onClick={() => closePalette()}
              >
                <span className="cmd-label">{item.label}</span>
                <span className="cmd-group">{item.group}</span>
              </a>
            </li>
          ))}
          {!filtered.length && <li className="cmd-empty">No matches</li>}
        </ul>
      </dialog>
    </>
  );
}
