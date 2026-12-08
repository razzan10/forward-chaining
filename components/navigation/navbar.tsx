"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Home, MessageCircle, Gamepad2 } from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white shadow-md">
      <div className="w-full px-6 py-4 md:px-10">
        <div className="flex items-center justify-between">
          <Link href="/" onClick={() => setMenuOpen(false)}>
            <div className="flex items-center gap-2">
              <div className="rounded-xl bg-indigo-600 p-2">
                <Gamepad2 className="text-white" size={24} />
              </div>
              <span className="text-xl font-bold text-gray-900">
                Pakar<span className="text-indigo-600">Game</span>
              </span>
            </div>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <Link
              href="/"
              className="flex items-center gap-2 font-medium text-gray-600 transition duration-300 hover:text-indigo-600"
            >
              <Home size={18} />
              Beranda
            </Link>

            <Link
              href="/konsultasi"
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 font-medium text-white shadow-sm transition duration-300 hover:bg-indigo-700"
            >
              <MessageCircle size={18} />
              Mulai Konsultasi
            </Link>
          </div>

          <button
            type="button"
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="text-gray-700 hover:text-indigo-600 md:hidden"
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {menuOpen && (
          <div className="mt-4 flex flex-col gap-3 border-t border-gray-100 pt-4 md:hidden">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 rounded-lg px-2 py-2 font-medium text-gray-700 hover:bg-gray-50 hover:text-indigo-600"
            >
              <Home size={18} />
              Beranda
            </Link>
            <Link
              href="/konsultasi"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 font-medium text-white shadow-sm hover:bg-indigo-700"
            >
              <MessageCircle size={18} />
              Mulai Konsultasi
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;