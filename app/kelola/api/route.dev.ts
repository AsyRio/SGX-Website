// Penerima formulir /kelola. Berkas *.dev.ts tidak ikut ter-build ke situs publik.
import { deletePartner, deleteTournament, InputError, saveContacts, savePartner, saveProfile, saveTournament } from "@/lib/kelola/store";

const actions: Record<string, (form: FormData) => Promise<void>> = {
  saveTournament,
  deleteTournament,
  savePartner,
  deletePartner,
  saveProfile,
  saveContacts,
};

const fail = (error: string, status: number) => Response.json({ ok: false, error }, { status });

// Server pengembangan bisa dijangkau dari jaringan yang sama, dan situs lain di browser bisa mencoba
// mengirim formulir ke localhost. Hanya halaman di komputer ini yang boleh menulis.
function fromThisComputer(request: Request) {
  const host = request.headers.get("host") ?? "";
  const local = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host);
  return local && request.headers.get("origin") === `http://${host}`;
}

export async function POST(request: Request) {
  if (process.env.NODE_ENV !== "development") return fail("Tidak tersedia.", 404);
  if (!fromThisComputer(request)) return fail("Buka halaman ini lewat http://localhost untuk menyimpan.", 403);
  try {
    const form = await request.formData();
    const name = String(form.get("action"));
    if (!Object.hasOwn(actions, name)) return fail("Perintah tidak dikenal.", 400);
    await actions[name](form);
    return Response.json({ ok: true });
  } catch (error) {
    if (error instanceof InputError) return fail(error.message, 400);
    console.error(error);
    return fail("Gagal menyimpan. Lihat pesan di terminal yang menjalankan npm run dev.", 500);
  }
}
