export type Step = "home" | "form" | "tanya" | "hasil";

export type Biodata = {
  nama: string;
  email: string;
  usia: string;
  telp: string;
  asal: string;
  jurusan: string;
  jk: string;
};

export const BIODATA_KOSONG: Biodata = {
  nama: "",
  email: "",
  usia: "",
  telp: "",
  asal: "",
  jurusan: "",
  jk: "",
};

export type Jawaban = Record<string, boolean>;