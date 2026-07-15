import Image from "next/image";
import { menu } from "@/data/content";

export default function Menu() {
  return (
    <section id="menu" className="py-[clamp(72px,11vw,150px)] px-5 sm:px-16">
      <div className="max-w-[1120px] mx-auto">
        <div className="text-center mb-[clamp(44px,6vw,72px)]">
          <div className="font-[family-name:var(--font-yellowtail)] text-[32px] text-[#b5462f] mb-1.5">
            a taste of what&apos;s on
          </div>
          <h2 className="font-[family-name:var(--font-archivo)] font-black uppercase leading-[0.95] tracking-tight text-[clamp(40px,6vw,80px)]">
            Sample Menu
          </h2>
          <div className="font-[family-name:var(--font-archivo)] font-semibold text-[13px] tracking-[0.1em] uppercase text-[#8a7563] mt-3">
            Updated seasonally · board changes with the bakes
          </div>
        </div>
        <div className="grid grid-cols-1 min-[521px]:grid-cols-2 [@media(min-width:861px)]:grid-cols-3 gap-4">
          {menu.map((item) => (
            <div
              key={item.name}
              className="flex flex-col bg-white border-2 border-[#2a1f18] rounded overflow-hidden"
            >
              <div className="relative aspect-square bg-[#e8dcc6] border-b-2 border-[#2a1f18]">
                <Image src={item.img} alt={item.name} fill className="object-cover" />
              </div>
              <div className="px-[18px] py-4">
                <div className="flex justify-between items-baseline gap-2.5">
                  <div className="font-[family-name:var(--font-archivo)] font-extrabold text-[17px] uppercase tracking-[0.01em] leading-tight">
                    {item.name}
                  </div>
                  <div className="font-[family-name:var(--font-archivo)] font-black text-lg text-[#b5462f] whitespace-nowrap">
                    {item.price}
                  </div>
                </div>
                <div className="mt-1.5 text-[13.5px] leading-relaxed text-[#6a5849]">
                  {item.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
