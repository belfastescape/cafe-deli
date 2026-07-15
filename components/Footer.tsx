import { brand } from "@/data/content";

export default function Footer() {
  return (
    <footer className="bg-[#b5462f] text-[#f6efe0] px-5 sm:px-16 py-[clamp(48px,7vw,80px)]">
      <div className="max-w-[1180px] mx-auto flex justify-between items-end flex-wrap gap-6">
        <div className="font-[family-name:var(--font-yellowtail)] leading-[0.9] text-[clamp(44px,8vw,92px)]">
          {brand.name}
        </div>
        <div className="flex flex-col gap-1.5 font-[family-name:var(--font-archivo)] font-semibold text-[13px] tracking-[0.06em] uppercase text-right">
          <a
            href={brand.instagram}
            target="_blank"
            rel="noopener"
            className="opacity-90"
          >
            Instagram
          </a>
          <a href={`mailto:${brand.email}`} className="opacity-90">
            {brand.email}
          </a>
          <span className="mt-2 opacity-60">© 2026 · Deli · Bakery · Coffee</span>
        </div>
      </div>
    </footer>
  );
}
