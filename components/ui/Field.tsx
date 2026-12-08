import type { InputHTMLAttributes, SelectHTMLAttributes } from "react";

const control =
  "min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-[15px] text-slate-900 focus:outline-3 focus:outline-offset-1 focus:outline-teal-300";

const wrapper = "flex flex-col gap-1.5 text-sm font-medium";

export function TextField({
  label,
  ...props
}: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={wrapper}>
      {label}
      <input className={control} {...props} />
    </label>
  );
}

export function SelectField({
  label,
  children,
  ...props
}: { label: string } & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <label className={wrapper}>
      {label}
      <select className={control} {...props}>
        {children}
      </select>
    </label>
  );
}