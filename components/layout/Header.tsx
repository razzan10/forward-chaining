import Button from "@/components/ui/Button";
import type { Step } from "@/lib/types";

export default function Header({ onNavigate }: { onNavigate: (step: Step) => void }) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-6 py-2.5">
        <strong className="text-lg">Pakar Game</strong>
        <nav className="flex flex-wrap gap-1">
          <Button variant="ghost" onClick={() => onNavigate("home")}>Beranda</Button>
          <Button variant="ghost" onClick={() => onNavigate("form")}>Mulai Konsultasi</Button>
        </nav>
      </div>
    </header>
  );
}