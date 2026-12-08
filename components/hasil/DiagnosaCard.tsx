import type { Hasil } from "@/lib/inference";

type Diagnosa = Hasil["fired"][number];

export default function DiagnosaCard({ diagnosa }: { diagnosa: Diagnosa }) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-teal-300 bg-white p-6">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-[22px] font-semibold">{diagnosa.nama}</h3>
        <span className="rounded-md bg-teal-100 px-2.5 py-1 text-[13px] font-semibold text-teal-800">
          {diagnosa.kode}
        </span>
      </div>
      <p className="text-[15px] leading-relaxed text-slate-700">
        Terdeteksi karena gejala {diagnosa.syarat.join(", ")} semuanya kamu jawab Benar.
      </p>
      <div className="border-t border-slate-200 pt-3 text-[15px] leading-relaxed">
        <div className="mb-1.5 text-[13px] font-semibold text-slate-600">Saran awal</div>
        {diagnosa.solusi}
      </div>
    </div>
  );
}