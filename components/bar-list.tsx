import type { Row } from "@/lib/stats";

// Diagram batang mendatar. Setiap baris memuat nama, batang, dan angka sebagai teks,
// jadi isinya tetap terbaca tanpa melihat batangnya. Baris bisa dibuka untuk melihat nama pemain.
export function BarList({ rows, unit }: { rows: Row[]; unit: string }) {
  const max = Math.max(1, ...rows.map((r) => r.count));
  return (
    <ol className="bars">
      {rows.map((row) => (
        <li key={row.label}>
          <details>
            <summary>
              <span className="bar-label">{row.label}</span>
              <span className="bar-track" aria-hidden="true">
                <span className="bar-fill" style={{ inlineSize: `${(row.count / max) * 100}%` }} />
              </span>
              <span className="bar-value">
                {row.count}
                <span className="sr-only"> {unit}</span>
              </span>
            </summary>
            <p className="bar-names">{row.names.join(", ")}</p>
          </details>
        </li>
      ))}
    </ol>
  );
}
