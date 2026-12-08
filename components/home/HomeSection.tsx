import Link from "next/link";
import Button from "@/components/ui/Button";

const STATISTIK = [
  { angka: "18", ket: "gejala" },
  { angka: "6", ket: "jenis gangguan" },
  { angka: "6", ket: "rule IF-THEN" },
  { angka: "5 menit", ket: "perkiraan waktu" },
];

export default function HomeSection({ onMulai }: { onMulai?: () => void }) {
  return (
    <section className="flex flex-wrap items-center gap-10">
      <div className="flex flex-[1_1_440px] flex-col items-start gap-5">
        <span className="text-[13px] font-semibold tracking-wider text-teal-800">
          SISTEM PAKAR · FORWARD CHAINING
        </span>
        <h1 className="text-4xl font-bold leading-[1.1] sm:text-5xl">
          Cek apakah kebiasaan main game sudah mengganggu hidupmu
        </h1>
        <p className="text-[17px] leading-relaxed text-slate-700">
          Jawab 18 pernyataan singkat. Sistem mencocokkan jawabanmu dengan aturan
          dari psikolog untuk melihat gangguan yang mungkin muncul, lalu memberi
          saran awal.
        </p>
        {onMulai ? (
          <Button onClick={onMulai}>Mulai Konsultasi</Button>
        ) : (
          <Link
            href="/konsultasi"
            className="inline-flex min-h-11 items-center rounded-lg bg-teal-700 px-5 text-[15px] font-semibold text-white hover:bg-teal-800 focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-teal-300"
          >
            Mulai Konsultasi
          </Link>
        )}
        <p className="text-[13px] leading-normal text-slate-600">
          Hasil bersifat skrining awal, bukan diagnosis medis. Jika merasa
          terganggu, konsultasikan dengan psikolog.
        </p>
      </div>

      <div className="grid flex-[1_1_320px] grid-cols-2 gap-4">
        {STATISTIK.map((s) => (
          <div key={s.ket} className="rounded-xl border border-slate-200 bg-white p-5">
            <b className="block text-3xl text-teal-700">{s.angka}</b>
            <span className="text-sm text-slate-600">{s.ket}</span>
          </div>
        ))}
      </div>
    </section>
  );
}