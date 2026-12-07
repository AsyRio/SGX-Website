import { siDiscord, siInstagram, siTiktok, siWhatsapp, siYoutube } from "simple-icons";

const paths = {
  whatsapp: siWhatsapp.path,
  discord: siDiscord.path,
  instagram: siInstagram.path,
  youtube: siYoutube.path,
  tiktok: siTiktok.path,
  // Amplop biasa, karena alamat email tidak terikat satu merek.
  email: "M2 5h20v14H2V5zm2 3.2V17h16V8.2l-8 5.3-8-5.3zM5.2 7l6.8 4.5L18.8 7H5.2z",
};

export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
