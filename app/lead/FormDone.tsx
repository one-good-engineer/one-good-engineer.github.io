"use client";

import { type ReactNode, useEffect, useRef } from "react";

/** A one-line status under the submit button reads as nothing happening, so the confirmation takes
 *  the place of the fields, moves focus and scrolls itself into view. Because the fields go away,
 *  it also has to carry the way back: without it a second enquiry needs a page reload. */
export default function FormDone({
  title,
  children,
  again,
}: {
  title: string;
  children: ReactNode;
  again: { label: string; onClick: () => void };
}) {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    panel.current?.focus({ preventScroll: true });
    panel.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, []);

  return (
    <div className="form-done" ref={panel} tabIndex={-1} role="status">
      <p className="form-done-title">{title}</p>
      <p>{children}</p>
      <button type="button" className="button button-ghost" onClick={again.onClick}>
        {again.label}
      </button>
    </div>
  );
}
