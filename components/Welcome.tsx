import Image from "next/image";
import { welcome } from "@/data/content";

export default function Welcome() {
  return (
    <section
      id="welcome"
      className="py-[clamp(72px,11vw,150px)] px-5 sm:px-16 bg-[#2a1f18] text-[#f6efe0]"
    >
      <div className="max-w-[1180px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-9 md:gap-[90px] items-center">
        <div className="relative aspect-[4/5] border-4 border-[#e0a52e] rounded overflow-hidden">
          <Image
            src={welcome.image}
            alt="Inside Penny Lane"
            fill
            className="object-cover saturate-[1.05]"
          />
        </div>
        <div>
          <div className="font-[family-name:var(--font-yellowtail)] text-[34px] text-[#e0a52e] mb-2.5">
            {welcome.eyebrow}
          </div>
          <h2 className="font-[family-name:var(--font-archivo)] font-black uppercase leading-[1] tracking-tight text-[clamp(30px,4.2vw,54px)]">
            {welcome.heading[0]}
            <br />
            {welcome.heading[1]}
          </h2>
          {welcome.paragraphs.map((p, i) => (
            <p
              key={i}
              className={`${
                i === 0 ? "mt-6" : "mt-[18px]"
              } text-[17px] leading-[1.75] text-[#f6efe0]/80 max-w-[500px]`}
            >
              {p}
            </p>
          ))}
          <div className="mt-[30px] font-[family-name:var(--font-yellowtail)] text-[30px] text-[#e0a52e]">
            {welcome.signature}
          </div>
        </div>
      </div>
    </section>
  );
}
