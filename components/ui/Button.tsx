import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "outline" | "ghost";

const base =
  "min-h-11 rounded-lg text-[15px] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-teal-300 disabled:cursor-not-allowed";

const variants: Record<Variant, string> = {
  primary: "bg-teal-700 px-5 font-semibold text-white hover:bg-teal-800 disabled:bg-slate-400",
  outline: "border border-teal-700 bg-white px-[18px] font-semibold text-teal-800 hover:bg-teal-50",
  ghost: "px-3.5 font-medium text-slate-700 hover:bg-slate-100",
};

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant };

export default function Button({
  variant = "primary",
  type = "button",
  className = "",
  ...props
}: Props) {
  return <button type={type} className={`${base} ${variants[variant]} ${className}`} {...props} />;
}