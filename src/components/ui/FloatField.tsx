import { useState, type ChangeEvent } from "react";

interface FloatFieldProps {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "date" | "time" | "textarea" | "select";
  options?: string[];
  required?: boolean;
}

export function FloatField({
  name,
  label,
  type = "text",
  options,
  required = false,
}: FloatFieldProps) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");
  const alwaysActive = type === "select" || type === "date" || type === "time";
  const active = alwaysActive || focused || value.length > 0;

  const shared = {
    id: name,
    name,
    required,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    onChange: (
      e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    ) => setValue(e.target.value),
    className:
      "peer w-full bg-transparent border-b border-gold/30 focus:border-gold outline-none py-2 text-cream font-body transition-colors",
  };

  return (
    <div className="relative">
      <label
        htmlFor={name}
        className={`absolute left-0 font-body transition-all duration-200 pointer-events-none ${
          active
            ? "-top-4 text-xs tracking-wider text-gold"
            : "top-2 text-sm text-muted"
        }`}
      >
        {label}
      </label>
      {type === "textarea" ? (
        <textarea rows={4} {...shared} />
      ) : type === "select" ? (
        <select {...shared} defaultValue="">
          <option value="" disabled hidden />
          {options?.map((opt) => (
            <option key={opt} value={opt} className="bg-panel text-cream">
              {opt}
            </option>
          ))}
        </select>
      ) : (
        <input type={type} {...shared} />
      )}
    </div>
  );
}
