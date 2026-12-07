"use client";

import { useRef, type ReactNode } from "react";

// Satu tombol dengan dialognya sendiri; <dialog> bawaan mengurus fokus dan tombol Esc.
export function DialogButton({
  className,
  label,
  title,
  text,
  close,
  children,
}: {
  className: string;
  label: string;
  title: string;
  text: string;
  close: string;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className={className} aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        {label}
      </button>
      <dialog
        ref={dialog}
        className="join-dialog"
        aria-label={title}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="join-panel">
          <h2>{title}</h2>
          <p>{text}</p>
          {children}
          <form method="dialog">
            <button className="button button-plain">{close}</button>
          </form>
        </div>
      </dialog>
    </>
  );
}
