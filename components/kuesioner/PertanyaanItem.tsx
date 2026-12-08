import type { Gejala } from "@/lib/knowledge";
import JawabanToggle from "./JawabanToggle";

type Props = {
  gejala: Gejala;
  nilai: boolean | undefined;
  onJawab: (nilai: boolean) => void;
};

export default function PertanyaanItem({ gejala, nilai, onJawab }: Props) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 px-6 py-5">
      <div className="flex flex-[1_1_380px] items-start gap-3.5 text-base leading-normal">
        <span className="flex size-[34px] shrink-0 items-center justify-center rounded-full bg-slate-100 text-[13px] font-semibold text-slate-700">
          {Number(gejala.kode.slice(1))}
        </span>
        <span className="pt-1">{gejala.text}</span>
      </div>
      <JawabanToggle nilai={nilai} onChange={onJawab} />
    </div>
  );
}