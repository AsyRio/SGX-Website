// Angka ringkas untuk halaman Dashboard, dihitung dari data pemain saat build.
import characters from "@/data/characters.json";
import { players } from "@/lib/players";

type Row = { label: string; count: number; names: string[] };

const rated = players.filter((p) => p.rating);

export const summary = {
  players: players.length,
  ranked: players.filter((p) => p.rank).length,
  top: rated[0] ? { value: rated[0].rating!.value, name: rated[0].name } : null,
  charactersPlayed: new Set(players.flatMap((p) => p.ratings.map((r) => r.chara))).size,
  charactersTotal: characters.length,
};

// Banyak pemain SGX yang punya rating dengan tiap karakter, terbanyak di atas.
const byCharacter = new Map<string, string[]>();
for (const p of players) {
  for (const r of p.ratings) byCharacter.set(r.chara, [...(byCharacter.get(r.chara) ?? []), p.name]);
}
export const characterRows: Row[] = [...byCharacter]
  .map(([label, names]) => ({ label, count: names.length, names }))
  .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));

// Rank tertinggi Season 3 tiap pemain, dikelompokkan dari rank paling tinggi.
const byRank = new Map<number, Row>();
for (const p of players) {
  if (!p.rank) continue;
  const row = byRank.get(p.rank.id) ?? { label: p.rank.name, count: 0, names: [] };
  row.count += 1;
  row.names.push(p.name);
  byRank.set(p.rank.id, row);
}
export const rankRows: Row[] = [...byRank].sort((a, b) => b[0] - a[0]).map(([, row]) => row);

export type { Row };
