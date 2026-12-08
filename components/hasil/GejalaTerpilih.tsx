import { GEJALA } from "@/lib/knowledge";
import type { Jawaban } from "@/lib/types";

export default function GejalaTerpilih({ jawaban }: { jawaban: Jawaban }) {
  const terpilih = GEJALA.filter((g) => jawaban[g.kode]);

  return (
    <aside className="flex flex-[1_1_300px] flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5">
      <h3 className="text-base font-semibold">Gejala yang kamu pilih</h3>
      {terpilih.length === 0 && <p className="text-sm text-slate-600">Tidak ada.</p>}
      {terpilih.map((g) => (
        <div key={g.kode} className="flex gap-2 text-sm leading-normal">
          <b className="min-w-[34px] text-teal-800">{g.kode}</b>
          <span className="text-slate-700">{g.text}</span>
        </div>
      ))}
    </aside>
  );
}