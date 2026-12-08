import { RULES, DIAGNOSA, SOLUSI } from "@/lib/knowledge";

export type Hasil = {
  fired: { kode: string; nama: string; syarat: string[]; solusi: string }[];
  partial: { id: number; nama: string; skor: string }[];
};

export function forwardChain(initialFacts: string[]): Hasil {
  const memory = new Set(initialFacts);
  const done = new Set<number>();
  const fired: Hasil["fired"] = [];

  let changed = true;
  while (changed) {
    changed = false;
    for (const rule of RULES) {
      if (done.has(rule.id)) continue;
      if (rule.jika.every((g) => memory.has(g))) {
        memory.add(rule.maka);
        done.add(rule.id);
        fired.push({
          kode: rule.maka,
          nama: DIAGNOSA[rule.maka] ?? rule.maka,
          syarat: rule.jika,
          solusi: SOLUSI[rule.maka] ?? "",
        });
        changed = true;
      }
    }
  }

  const partial: Hasil["partial"] = [];
  for (const rule of RULES) {
    if (done.has(rule.id)) continue;
    const cocok = rule.jika.filter((g) => memory.has(g)).length;
    if (cocok > 0) {
      partial.push({
        id: rule.id,
        nama: DIAGNOSA[rule.maka] ?? rule.maka,
        skor: `${cocok} dari ${rule.jika.length} gejala`,
      });
    }
  }
  return { fired, partial };
}