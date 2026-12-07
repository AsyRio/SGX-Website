"use client";

import { useRouter } from "next/navigation";
import { type FormEvent, type ReactNode, useState } from "react";

type Status = { state: "idle" | "saving" | "saved" } | { state: "error"; message: string };

async function send(body: FormData): Promise<string | null> {
  try {
    const response = await fetch("/kelola/api", { method: "POST", body });
    const result = (await response.json()) as { ok: boolean; error?: string };
    return result.ok ? null : (result.error ?? "Gagal menyimpan.");
  } catch {
    return "Server tidak menjawab. Pastikan npm run dev masih berjalan, lalu coba lagi.";
  }
}

// Satu formulir data: tombol simpan, status, dan tombol hapus bila ada.
// "version" berubah saat data di berkas berubah, supaya isian memuat nilai terbaru.
export function DataForm({
  action,
  itemKey = "",
  version,
  resetOnSave = false,
  remove,
  children,
}: {
  action: string;
  itemKey?: string;
  version: string;
  resetOnSave?: boolean;
  remove?: { action: string; question: string };
  children: ReactNode;
}) {
  const router = useRouter();
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const busy = status.state === "saving";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus({ state: "saving" });
    const error = await send(new FormData(form));
    if (error) return setStatus({ state: "error", message: error });
    setStatus({ state: "saved" });
    if (resetOnSave) form.reset();
    else form.querySelectorAll<HTMLInputElement>('input[type="file"]').forEach((input) => (input.value = ""));
    router.refresh();
  }

  async function destroy() {
    if (!remove || !window.confirm(remove.question)) return;
    setStatus({ state: "saving" });
    const body = new FormData();
    body.set("action", remove.action);
    body.set("key", itemKey);
    const error = await send(body);
    if (error) return setStatus({ state: "error", message: error });
    window.location.reload();
  }

  return (
    <form className="data-form" onSubmit={submit}>
      <input type="hidden" name="action" value={action} />
      <input type="hidden" name="key" value={itemKey} />
      <div className="form-fields" key={version}>
        {children}
      </div>
      <div className="form-actions">
        <button type="submit" className="button button-red button-small" disabled={busy}>
          {busy ? "Menyimpan..." : "Simpan"}
        </button>
        {remove && (
          <button type="button" className="button button-line button-small" disabled={busy} onClick={destroy}>
            Hapus
          </button>
        )}
        <p role="status" className="form-status">
          {status.state === "saved" && "Tersimpan."}
        </p>
      </div>
      {status.state === "error" && (
        <p role="alert" className="form-error">
          {status.message}
        </p>
      )}
    </form>
  );
}
