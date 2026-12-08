import { GEJALA, type Rule } from "@/lib/knowledge";
import type { Jawaban } from "@/lib/types";
import PertanyaanItem from "./PertanyaanItem";

type Props = {
  nomor: number;
  jumlahBagian: number;
  rule: Rule;
  jawaban: Jawaban;
  onJawab: (kode: string, nilai: boolean) => void;
};

export default function BagianKuesioner({ nomor, jumlahBagian, rule, jawaban, onJawab }: Props) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="bg-teal-50 px-6 py-3.5 text-[13px] font-semibold tracking-wide text-teal-800">
        BAGIAN {nomor} DARI {jumlahBagian}
      </div>
      {rule.jika.map((kode) => {
        const gejala = GEJALA.find((g) => g.kode === kode);
        if (!gejala) return null;
        return (
          <PertanyaanItem
            key={kode}
            gejala={gejala}
            nilai={jawaban[kode]}
            onJawab={(nilai) => onJawab(kode, nilai)}
          />
        );
      })}
    </div>
  );
}