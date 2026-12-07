import contacts from "@/data/contacts.json";
import { dict } from "@/lib/i18n";
import type { Locale } from "@/lib/paths";
import { Icon } from "./icons";

export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contacts.address)}`;

export function ContactLinks({ className, lang, notes = false }: { className: string; lang: Locale; notes?: boolean }) {
  const t = dict(lang).channels;
  const all = [
    { name: "whatsapp", label: "WhatsApp", note: t.whatsapp, href: contacts.whatsapp },
    { name: "discord", label: "Discord", note: t.discord, href: contacts.discord },
    { name: "instagram", label: "Instagram", note: "@sgxesports", href: contacts.instagram },
    { name: "youtube", label: "YouTube", note: "@tk_sgxesports", href: contacts.youtube },
    { name: "tiktok", label: "TikTok", note: "TikTok", href: contacts.tiktok },
    { name: "email", label: "Email", note: contacts.email, href: contacts.email && `mailto:${contacts.email}` },
  ] as const;
  const channels = all.filter((c) => c.href);
  return (
    <ul className={className}>
      {channels.map(({ name, label, note, href }) => (
        <li key={name}>
          <a href={href} {...(name !== "email" && { target: "_blank", rel: "noopener noreferrer" })}>
            <Icon name={name} />
            <span>
              {label}
              {notes && <span className="contact-note">{note}</span>}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
