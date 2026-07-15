import Image from "next/image";
import { gallery } from "@/data/content";

export default function Gallery() {
  return (
    <section id="gallery" className="py-[clamp(72px,11vw,150px)] px-5 sm:px-16 bg-[#e0a52e]">
      <div className="max-w-[1180px] mx-auto">
        <div className="flex justify-between items-end flex-wrap gap-5 mb-[clamp(36px,5vw,60px)]">
          <div>
            <div className="font-[family-name:var(--font-yellowtail)] text-[32px] text-[#b5462f] mb-1">
              {gallery.eyebrow}
            </div>
            <h2 className="font-[family-name:var(--font-archivo)] font-black uppercase leading-[0.95] tracking-tight text-[clamp(32px,4.8vw,64px)] text-[#2a1f18]">
              {gallery.heading[0]}
              <br />
              {gallery.heading[1]}
            </h2>
          </div>
          <p className="max-w-[340px] text-[15px] leading-relaxed text-[#3a2c22]">
            {gallery.caption}
          </p>
        </div>
        <div className="grid grid-cols-2 [@media(min-width:861px)]:grid-cols-4 auto-rows-[220px] gap-3.5">
          {gallery.images.map((img, i) => (
            <div
              key={i}
              className="relative border-[3px] border-[#2a1f18] rounded overflow-hidden"
              style={{
                gridColumn: `span ${img.colSpan}`,
                gridRow: `span ${img.rowSpan}`,
              }}
            >
              <Image
                src={img.src}
                alt="The neighbourhood"
                fill
                className="object-cover saturate-[1.08]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
