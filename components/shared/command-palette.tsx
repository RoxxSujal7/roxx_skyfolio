"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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
      id: `${p.id}-${link.label}`,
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
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q),
    );
  }, [query]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (dialog.open) {
          dialog.close();
        } else {
          setQuery("");
          setOpen(true);
          dialog.showModal();
          requestAnimationFrame(() => inputRef.current?.focus());
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function openPalette() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    setQuery("");
    setOpen(true);
    dialog.showModal();
    requestAnimationFrame(() => inputRef.current?.focus());
  }

  function closePalette() {
    dialogRef.current?.close();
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
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) closePalette();
        }}
      >
        <div className="cmd-head">
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a section, project, or link..."
            aria-label="Filter quick navigation"
          />
          <button type="button" className="cmd-close" onClick={closePalette} aria-label="Close">
            <Icon name="close" />
          </button>
        </div>
        <ul className="cmd-list" role="listbox">
          {filtered.map((item) => (
            <li key={item.id} role="option" aria-selected={false}>
              <a
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noreferrer" : undefined}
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
