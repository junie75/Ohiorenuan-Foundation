"use client";

import { siteConfig } from "@/data/siteConfig";
import Image from "next/image";
import { useRef } from "react";

export default function Header() {
  const menuRef = useRef<HTMLDetailsElement>(null);

  function closeMenu() {
    menuRef.current?.removeAttribute("open");
  }
  return (
    <header
      className={`sticky top-0 z-50 ${"border-b border-slate-200"} bg-white/95 backdrop-blur`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-5">
        <a href="/" className="flex items-center ">
          <Image
            src="/images/FullLogo_v2.png"
            alt="Ohiorenuan Foundation Logo"
            width={220}
            height={120}
            priority
            className="h-auto w-40 sm:w-52 md:w-56"
            // style={{ backgroundColor: "blue" }}
          />
        </a>

        {/* destok nav */}
        <nav className="hidden items-center gap-8 text-sm font-semibold text-slate-800 md:flex">
          {siteConfig.nav.map((val) => (
            <a
              key={val.href}
              href={val.href}
              className={`transition hover:text-red-600 ${/*val.label === "Home" ? "text-red-600" : ""*/ ""}`}
            >
              {val.label}
            </a>
          ))}
        </nav>

        {/* mobile nav */}
        <details ref={menuRef} className="group relative md:hidden">
          <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center text-slate-900">
            <span className="sr-only">Open navigation menu</span>

            <div className="flex flex-col gap-1">
              <span className="block h-0.5 w-5 bg-slate-900 transition group-open:translate-y-1.5 group-open:rotate-45" />
              <span className="block h-0.5 w-5 bg-slate-900 transition group-open:opacity-0" />
              <span className="block h-0.5 w-5 bg-slate-900 transition group-open:-translate-y-1.5 group-open:-rotate-45" />
            </div>
          </summary>

          <nav className="absolute right-0 mt-3 w-56 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl">
            <div className="flex flex-col gap-1">
              {siteConfig.nav.map((val) => (
                <a
                  key={val.href}
                  href={val.href}
                  onClick={closeMenu}
                  className={`rounded-xl px-4 py-3 text-sm font-semibold transition hover:bg-slate-100 hover:text-red-600 focus:bg-red-50 focus:text-red-600 ${/*val.label === "Home" ? "bg-red-50 text-red-600" : "text-slate-800"*/ ""}`}
                >
                  {val.label}
                </a>
              ))}
            </div>
          </nav>
        </details>
      </div>
    </header>
  );
}
