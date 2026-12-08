"use client";

import { useMemo, useState } from "react";
import { GEJALA } from "@/lib/knowledge";
import { forwardChain } from "@/lib/inference";
import { BIODATA_KOSONG, type Biodata, type Jawaban, type Step } from "@/lib/types";

export function useKonsultasi(initialStep: Step = "form") {
  const [step, setStep] = useState<Step>(initialStep);
  const [bio, setBio] = useState<Biodata>(BIODATA_KOSONG);
  const [bioError, setBioError] = useState<string | null>(null);
  const [jawaban, setJawaban] = useState<Jawaban>({});

  const total = GEJALA.length;
  const terjawab = Object.keys(jawaban).length;
  const persen = total === 0 ? 0 : Math.round((terjawab / total) * 100);
  const semuaTerjawab = total > 0 && terjawab === total;

  const hasil = useMemo(
    () => forwardChain(Object.keys(jawaban).filter((k) => jawaban[k])),
    [jawaban]
  );

  const ubahBio = (field: keyof Biodata, nilai: string) => {
    setBio((b) => ({ ...b, [field]: nilai }));
    if (bioError) setBioError(null);
  };

  const jawab = (kode: string, nilai: boolean) =>
    setJawaban((j) => ({ ...j, [kode]: nilai }));

  const mulaiKuesioner = () => {
    const namaValid = bio.nama.trim().length > 0;
    const usiaNum = Number(bio.usia);
    const usiaValid =
      bio.usia.trim().length > 0 &&
      Number.isInteger(usiaNum) &&
      usiaNum >= 1 &&
      usiaNum <= 120;

    if (!namaValid && !usiaValid) {
      setBioError("Nama lengkap dan usia yang valid (1–120) wajib diisi.");
      return;
    }
    if (!namaValid) {
      setBioError("Nama lengkap wajib diisi.");
      return;
    }
    if (!usiaValid) {
      setBioError("Usia wajib diisi dengan angka bulat antara 1 hingga 120.");
      return;
    }

    setBioError(null);
    setStep("tanya");
  };

  const lihatHasil = () => {
    if (semuaTerjawab) setStep("hasil");
  };

  const ulangKonsultasi = () => {
    setJawaban({});
    setBioError(null);
    setStep("form");
  };

  return {
    step, setStep,
    bio, ubahBio, bioError,
    jawaban, jawab,
    total, terjawab, persen, semuaTerjawab,
    hasil,
    mulaiKuesioner, lihatHasil, ulangKonsultasi,
  };
}