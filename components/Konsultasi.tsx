"use client";

import { useRouter } from "next/navigation";
import { useKonsultasi } from "@/hooks/useKonsultasi";
import HomeSection from "@/components/home/HomeSection";
import BiodataForm from "@/components/form/BiodataForm";
import Kuesioner from "@/components/kuesioner/Kuesioner";
import HasilDiagnosa from "@/components/hasil/HasilDiagnosa";

export default function Konsultasi() {
  const router = useRouter();
  const k = useKonsultasi("form");

  return (
    <div className="mx-auto max-w-6xl px-6 pb-14 pt-10">
      {k.step === "home" && <HomeSection onMulai={() => k.setStep("form")} />}

      {k.step === "form" && (
        <BiodataForm
          bio={k.bio}
          error={k.bioError}
          onChange={k.ubahBio}
          onSubmit={k.mulaiKuesioner}
        />
      )}

      {k.step === "tanya" && (
        <Kuesioner
          jawaban={k.jawaban}
          terjawab={k.terjawab}
          total={k.total}
          persen={k.persen}
          semuaTerjawab={k.semuaTerjawab}
          onJawab={k.jawab}
          onKembali={() => k.setStep("form")}
          onSelesai={k.lihatHasil}
        />
      )}

      {k.step === "hasil" && (
        <HasilDiagnosa
          bio={k.bio}
          jawaban={k.jawaban}
          hasil={k.hasil}
          onUlang={k.ulangKonsultasi}
          onBeranda={() => router.push("/")}
        />
      )}
    </div>
  );
}