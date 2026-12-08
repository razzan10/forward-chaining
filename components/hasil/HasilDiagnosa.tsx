import Button from "@/components/ui/Button";
import type { Hasil } from "@/lib/inference";
import type { Biodata, Jawaban } from "@/lib/types";
import DiagnosaCard from "./DiagnosaCard";
import GejalaTerpilih from "./GejalaTerpilih";

type Props = {
  bio: Biodata;
  jawaban: Jawaban;
  hasil: Hasil;
  onUlang: () => void;
  onBeranda: () => void;
};

export default function HasilDiagnosa({ bio, jawaban, hasil, onUlang, onBeranda }: Props) {
  const identitas = [
    bio.nama.trim(),
    bio.usia ? `usia ${bio.usia}` : "",
    bio.asal.trim(),
    bio.jurusan.trim(),
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <section className="flex flex-col gap-6">
      <div>
        <h2 className="text-3xl font-bold">Hasil diagnosa</h2>
        {identitas && <p className="mt-2 text-[15px] text-slate-600">{identitas}</p>}
      </div>

      <div className="flex flex-wrap items-start gap-6">
        <div className="flex flex-[2_1_520px] flex-col gap-4">
          {hasil.fired.length === 0 && (
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="text-xl font-semibold">Tidak ada rule yang terpenuhi</h3>
              <p className="mt-2 leading-relaxed text-slate-700">
                Jawabanmu belum memenuhi seluruh gejala pada salah satu gangguan.
                Tetap jaga keseimbangan waktu bermain, dan bicarakan dengan
                psikolog bila ada yang mengganggu.
              </p>
            </div>
          )}

          {hasil.fired.map((d) => (
            <DiagnosaCard key={d.kode} diagnosa={d} />
          ))}

          {hasil.partial.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="mb-2.5 text-base font-semibold">
                Indikasi sebagian (belum memenuhi rule)
              </h3>
              {hasil.partial.map((p) => (
                <div key={p.id} className="flex justify-between gap-3 py-1.5 text-sm text-slate-700">
                  <span>{p.nama}</span>
                  <span>{p.skor}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <GejalaTerpilih jawaban={jawaban} />
      </div>

      <div className="flex flex-wrap gap-3">
        <Button onClick={onUlang}>Konsultasi ulang</Button>
        <Button variant="outline" onClick={onBeranda}>Kembali ke beranda</Button>
      </div>
    </section>
  );
}