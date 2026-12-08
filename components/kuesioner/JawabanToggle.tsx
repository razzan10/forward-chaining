type Props = {
  nilai: boolean | undefined;
  onChange: (nilai: boolean) => void;
};

const base =
  "min-h-11 min-w-[92px] rounded-lg border px-4 text-[15px] font-semibold focus-visible:outline-3 focus-visible:outline-teal-300";
const off = "border-slate-300 bg-white text-slate-700 hover:bg-slate-50";

export default function JawabanToggle({ nilai, onChange }: Props) {
  return (
    <div className="flex gap-2">
      <button
        type="button"
        aria-pressed={nilai === true}
        onClick={() => onChange(true)}
        className={`${base} ${nilai === true ? "border-teal-700 bg-teal-700 text-white" : off}`}
      >
        Benar
      </button>
      <button
        type="button"
        aria-pressed={nilai === false}
        onClick={() => onChange(false)}
        className={`${base} ${nilai === false ? "border-slate-700 bg-slate-700 text-white" : off}`}
      >
        Salah
      </button>
    </div>
  );
}