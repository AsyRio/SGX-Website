# Isi data lewat halaman yang hanya hidup di localhost

PRD menetapkan versi 1 tanpa panel admin dan tanpa login, tetapi pengurus perlu cara mengisi turnamen, mitra, profil, dan kontak tanpa menyunting JSON. Kami membuat `/kelola`, halaman yang hanya ada saat `npm run dev` (berkas `*.dev.tsx` tidak ikut ter-build) dan menyimpan isian ke berkas di repo. Diputuskan 5 Desember 2026.

## Considered Options

- Panel admin online dengan login dan penyimpanan online: bisa diisi dari HP, tetapi menambah akun, biaya, dan permukaan serangan, serta mengubah arsitektur situs statis.
- Menyunting JSON langsung: tanpa kode tambahan, tetapi mudah salah dan foto harus diolah manual.

## Consequences

Pengurus tidak bisa mengisi dari HP atau dari situs publik. Perubahan baru tampil setelah di-commit dan dipublikasikan ulang. Bila kebutuhan itu muncul, keputusan ini perlu ditinjau lagi.
