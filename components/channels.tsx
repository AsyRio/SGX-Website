import contacts from "@/data/contacts.json";
import { dict } from "@/lib/i18n";
import type { Locale } from "@/lib/paths";
import { Icon } from "./icons";
import { DialogButton } from "./join";

export function JoinChannels({ lang }: { lang: Locale }) {
  const t = dict(lang).join;
  return (
    <div className="channels">
      <a className="button button-red" href={contacts.whatsapp} target="_blank" rel="noopener noreferrer">
        <Icon name="whatsapp" /> {t.whatsapp}
      </a>
      <a className="button button-line" href={contacts.discord} target="_blank" rel="noopener noreferrer">
        <Icon name="discord" /> {t.discord}
      </a>
    </div>
  );
}

// Jalur kerja sama. Kanal yang belum punya tautan di data/contacts.json tidak ditampilkan.
export function CollabChannels({ lang }: { lang: Locale }) {
  const t = dict(lang).collab;
  return (
    <div className="channels">
      {contacts.email && (
        <a className="button button-red" href={`mailto:${contacts.email}`}>
          <Icon name="email" /> {t.email}
        </a>
      )}
      {contacts.instagram && (
        <a className="button button-line" href={contacts.instagram} target="_blank" rel="noopener noreferrer">
          <Icon name="instagram" /> Instagram
        </a>
      )}
      {contacts.tiktok && (
        <a className="button button-line" href={contacts.tiktok} target="_blank" rel="noopener noreferrer">
          <Icon name="tiktok" /> TikTok
        </a>
      )}
    </div>
  );
}

export function Join({ className, lang }: { className: string; lang: Locale }) {
  const t = dict(lang).join;
  return (
    <DialogButton className={className} label={t.button} title={t.title} text={t.text} close={t.close}>
      <JoinChannels lang={lang} />
    </DialogButton>
  );
}

export function Collab({ className, lang }: { className: string; lang: Locale }) {
  const t = dict(lang).collab;
  return (
    <DialogButton className={className} label={t.button} title={t.title} text={t.text} close={dict(lang).join.close}>
      <CollabChannels lang={lang} />
    </DialogButton>
  );
}
