type Props = { terjawab: number; total: number; persen: number };

export default function ProgressBar({ terjawab, total, persen }: Props) {
  return (
    <div className="sticky top-[73px] z-10 flex flex-col gap-2 bg-gray-50 py-2.5 text-sm font-semibold text-slate-700">
      <div className="flex justify-between">
        <span>{terjawab} dari {total} terjawab</span>
        <span>{persen}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded bg-slate-200">
        <div className="h-2 bg-teal-700 transition-all" style={{ width: `${persen}%` }} />
      </div>
    </div>
  );
}