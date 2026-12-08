import Button from "@/components/ui/Button";
import { RULES } from "@/lib/knowledge";
import type { Jawaban } from "@/lib/types";
import BagianKuesioner from "@/components/kuesioner/BagianKuesioner";
import ProgressBar from "./ProgressBar";

type Props = {
  jawaban: Jawaban;
  terjawab: number;
  total: number;
  persen: number;
  semuaTerjawab: boolean;
  onJawab: (kode: string, nilai: boolean) => void;
  onKembali: () => void;
  onSelesai: () => void;
};

export default function Kuesioner({
  jawaban, terjawab, total, persen, semuaTerjawab, onJawab, onKembali, onSelesai,
}: Props) {
  return (
    <section className="mx-auto flex max-w-3xl flex-col gap-6">
      <div>
        <h2 className="text-3xl font-bold">Kuesioner gejala</h2>
        <p className="mt-2 text-[15px] leading-normal text-slate-600">
          Pilih Benar atau Salah untuk setiap pernyataan sesuai kondisimu
          belakangan ini. Jawab jujur, tidak ada jawaban yang salah.
        </p>
      </div>

      <ProgressBar terjawab={terjawab} total={total} persen={persen} />

      {RULES.map((rule, i) => (
        <BagianKuesioner
          key={rule.id}
          nomor={i + 1}
          jumlahBagian={RULES.length}
          rule={rule}
          jawaban={jawaban}
          onJawab={onJawab}
        />
      ))}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button variant="ghost" onClick={onKembali}>← Ubah data diri</Button>
        <div className="flex flex-wrap items-center gap-4">
          {!semuaTerjawab && (
            <span className="text-sm text-slate-600">
              Jawab semua pernyataan untuk melihat hasil.
            </span>
          )}
          <Button disabled={!semuaTerjawab} onClick={onSelesai}>
            Lihat hasil diagnosa
          </Button>
        </div>
      </div>
    </section>
  );
}