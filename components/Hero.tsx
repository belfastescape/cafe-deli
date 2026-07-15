import Image from "next/image";
import { brand } from "@/data/content";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center px-5 sm:px-16 pt-24 pb-12 overflow-hidden bg-[#f6efe0]"
    >
      <div className="max-w-[1180px] mx-auto grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-8 md:gap-16 items-center w-full">
        <div>
          <div className="animate-rise [animation-delay:.1s] inline-block font-[family-name:var(--font-archivo)] font-extrabold text-xs tracking-[0.14em] uppercase text-[#b5462f] bg-[#e0a52e] px-3.5 py-1.5 rounded-[3px] mb-6">
            {brand.eyebrow}
          </div>
          <h1 className="animate-rise [animation-delay:.2s] font-[family-name:var(--font-archivo)] font-black uppercase leading-[0.9] tracking-tight text-[clamp(48px,8vw,116px)]">
            {brand.heroLines[0]}
            <br />
            <span className="text-[#b5462f]">{brand.heroLines[1]}</span>
            <br />
            {brand.heroLines[2]}
          </h1>
          <p className="animate-rise [animation-delay:.35s] mt-6 max-w-[440px] text-[clamp(16px,1.4vw,18px)] leading-relaxed text-[#5a4a3c]">
            {brand.heroSub}
          </p>
          <div className="animate-rise [animation-delay:.5s] mt-8 flex gap-3.5 flex-wrap">
            <a
              href="#menu"
              className="font-[family-name:var(--font-archivo)] font-extrabold px-[30px] py-[15px] bg-[#2a1f18] text-[#f6efe0] rounded-[3px] text-xs tracking-[0.12em] uppercase transition-transform duration-200 hover:-translate-y-0.5"
            >
              See the menu
            </a>
            <a
              href="#contact"
              className="font-[family-name:var(--font-archivo)] font-extrabold px-[30px] py-[15px] border-2 border-[#2a1f18] rounded-[3px] text-xs tracking-[0.12em] uppercase transition-colors duration-200 hover:bg-[#2a1f18] hover:text-[#f6efe0]"
            >
              Find us
            </a>
          </div>
        </div>
        <div className="relative">
          <div className="relative aspect-square border-4 border-[#2a1f18] rounded overflow-hidden">
            <Image
              src="/images/pennylane-hero.jpg"
              alt="Penny Lane deli"
              fill
              priority
              className="object-cover saturate-[1.08] animate-kb"
            />
          </div>
          <div className="absolute -bottom-[26px] -right-[18px] w-[110px] h-[110px] rounded-full bg-[#e0a52e] text-[#2a1f18] flex items-center justify-center text-center font-[family-name:var(--font-archivo)] font-black text-sm leading-[1.1] uppercase border-[3px] border-[#2a1f18] -rotate-[8deg]">
            Baked<br />fresh<br />daily
          </div>
        </div>
      </div>
    </section>
  );
}
