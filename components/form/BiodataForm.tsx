import Button from "@/components/ui/Button";
import { SelectField, TextField } from "@/components/ui/Field";
import type { Biodata } from "@/lib/types";

type Props = {
  bio: Biodata;
  error: string | null;
  onChange: (field: keyof Biodata, nilai: string) => void;
  onSubmit: () => void;
};

export default function BiodataForm({ bio, error, onChange, onSubmit }: Props) {
  const bind = (field: keyof Biodata) => ({
    value: bio[field],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      onChange(field, e.target.value),
  });

  return (
    <section className="mx-auto flex max-w-xl flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-8">
      <div>
        <h2 className="text-3xl font-bold">Data diri</h2>
        <p className="mt-2 text-[15px] text-slate-600">
          Isi dulu data dirimu sebelum menjawab pernyataan.
        </p>
      </div>

      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
        className="flex flex-col gap-5"
      >
        <TextField label="Nama lengkap" required {...bind("nama")} />
        <TextField label="Email" type="email" {...bind("email")} />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField label="Usia" type="number" min={1} max={120} required {...bind("usia")} />
          <TextField label="Nomor telepon" type="tel" {...bind("telp")} />
          <TextField label="Asal universitas / instansi" {...bind("asal")} />
          <TextField label="Jurusan" {...bind("jurusan")} />
        </div>

        <SelectField label="Jenis kelamin" {...bind("jk")}>
          <option value="">Pilih</option>
          <option>Laki-Laki</option>
          <option>Perempuan</option>
        </SelectField>

        {error && (
          <div role="alert" className="text-sm font-medium text-orange-800">
            {error}
          </div>
        )}

        <div className="flex justify-end">
          <Button type="submit">Lanjut ke kuesioner</Button>
        </div>
      </form>
    </section>
  );
}