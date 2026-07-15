"use client";

import { useEffect, useState } from "react";
import { brand, navLinks } from "@/data/content";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const ids = [...navLinks.map((l) => l.id), "contact"];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) setActive(en.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const s = document.getElementById(id);
      if (s) obs.observe(s);
    });
    return () => obs.disconnect();
  }, []);

  const linkClass = (id: string) =>
    `font-[family-name:var(--font-archivo)] font-extrabold text-xs tracking-[0.1em] uppercase transition-opacity duration-200 ${
      active === id ? "opacity-100" : "opacity-70"
    }`;

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 sm:px-16 h-[72px] bg-[#b5462f] text-[#f6efe0]">
        <a
          href="#home"
          className="font-[family-name:var(--font-yellowtail)] text-[30px] leading-none"
        >
          {brand.name}
        </a>
        <div className="hidden [@media(min-width:861px)]:flex items-center gap-4 lg:gap-8">
          {navLinks.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={linkClass(l.id)}>
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="font-[family-name:var(--font-archivo)] font-extrabold text-xs tracking-[0.08em] uppercase px-[18px] py-[9px] bg-[#e0a52e] text-[#2a1f18] rounded-[3px] transition-transform duration-200 hover:-translate-y-0.5"
          >
            Visit
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener"
            aria-label="Instagram"
            className="flex items-center text-[#f6efe0] opacity-60 hover:opacity-100 transition-opacity"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>
        </div>
        <button
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
          className="flex [@media(min-width:861px)]:hidden items-center justify-center w-[42px] h-[42px] border-2 border-[#f6efe0] text-[#f6efe0] text-lg leading-none cursor-pointer rounded-[3px]"
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>
      <div
        className={`${
          open ? "flex" : "hidden"
        } [@media(min-width:861px)]:hidden flex-col fixed top-[72px] left-0 right-0 z-40 bg-[#b5462f] text-[#f6efe0] px-6 pb-[22px] pt-1.5`}
      >
        {navLinks.map((l) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            onClick={() => setOpen(false)}
            className="font-[family-name:var(--font-archivo)] font-extrabold py-[15px] border-b border-[#f6efe0]/25 text-[13px] tracking-[0.1em] uppercase"
          >
            {l.label}
          </a>
        ))}
        <a
          href="#contact"
          onClick={() => setOpen(false)}
          className="font-[family-name:var(--font-archivo)] font-extrabold mt-4 px-5 py-[15px] text-center bg-[#e0a52e] text-[#2a1f18] rounded-[3px] text-[13px] tracking-[0.08em] uppercase"
        >
          Visit
        </a>
      </div>
    </>
  );
}
