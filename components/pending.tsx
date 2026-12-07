// Penanda data yang belum diisi. Hanya dipakai saat pengembangan; situs publik tidak merendernya.
export function Pending({ label, detail }: { label: string; detail?: string }) {
  return (
    <p className="pending">
      <strong>[{label}]</strong> Belum diisi. {detail} <a href="/kelola">Isi di halaman kelola</a>.
      <span>Kotak ini hanya terlihat di localhost.</span>
    </p>
  );
}
