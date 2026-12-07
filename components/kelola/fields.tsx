import type { Localized } from "@/lib/i18n";

export function Field({
  label,
  name,
  value,
  type = "text",
  required,
  hint,
  wide,
  placeholder,
}: {
  label: string;
  name: string;
  value?: string;
  type?: string;
  required?: boolean;
  hint?: string;
  wide?: boolean;
  placeholder?: string;
}) {
  return (
    <label className={wide ? "field field-wide" : "field"}>
      <span>
        {label}
        {required && " (wajib)"}
      </span>
      <input name={name} type={type} defaultValue={value} required={required} placeholder={placeholder} />
      {hint && <small>{hint}</small>}
    </label>
  );
}

// Sepasang isian Indonesia dan Inggris. Inggris boleh dikosongkan.
export function TwoLanguages({ label, name, value }: { label: string; name: string; value?: Localized }) {
  const id = typeof value === "string" ? value : value?.id;
  const en = typeof value === "string" ? "" : value?.en;
  return (
    <>
      <label className="field">
        <span>{label}</span>
        <textarea name={`${name}_id`} rows={2} defaultValue={id} />
      </label>
      <label className="field">
        <span>{label} (Inggris, opsional)</span>
        <textarea name={`${name}_en`} rows={2} defaultValue={en} lang="en" />
      </label>
    </>
  );
}
