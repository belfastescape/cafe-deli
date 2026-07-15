"use client";

import { useState, FormEvent } from "react";
import { hours, location, contact } from "@/data/content";

export default function HoursContact() {
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="hours-contact" className="bg-[#f6efe0]">
      <div className="max-w-[1180px] mx-auto grid grid-cols-1 [@media(min-width:861px)]:grid-cols-[0.85fr_1.15fr]">
        <div
          id="hours"
          className="px-6 sm:px-14 py-[clamp(56px,8vw,110px)] border-b-[3px] [@media(min-width:861px)]:border-b-0 [@media(min-width:861px)]:border-r-[3px] border-[#2a1f18]"
        >
          <div className="font-[family-name:var(--font-archivo)] font-black text-[13px] tracking-[0.14em] uppercase text-[#b5462f] mb-6">
            Opening hours
          </div>
          <div className="flex flex-col">
            {hours.map((row) => (
              <div
                key={row.day}
                className="flex justify-between gap-4 py-[15px] border-b-2 border-[#2a1f18]/10 text-base"
              >
                <span className="font-semibold">{row.day}</span>
                <span className="text-[#6a5849]">{row.time}</span>
              </div>
            ))}
          </div>
          <div className="mt-[34px] text-[15px] leading-relaxed text-[#5a4a3c]">
            <div className="font-[family-name:var(--font-archivo)] font-black text-lg uppercase text-[#2a1f18]">
              {location.heading}
            </div>
            <div className="mt-2">
              {location.lines.map((l, i) => (
                <span key={i}>
                  {l}
                  {i < location.lines.length - 1 && <br />}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div id="contact" className="px-6 sm:px-16 py-[clamp(56px,8vw,110px)]">
          <div className="font-[family-name:var(--font-yellowtail)] text-[30px] text-[#b5462f] mb-1.5">
            {contact.eyebrow}
          </div>
          <h2 className="font-[family-name:var(--font-archivo)] font-black uppercase leading-[1] tracking-tight text-[clamp(28px,3.8vw,48px)] mb-2">
            {contact.heading[0]}
            <br />
            {contact.heading[1]}
          </h2>
          {sent ? (
            <div className="mt-[30px] p-[30px] bg-[#2a1f18] text-[#f6efe0] font-[family-name:var(--font-archivo)] font-extrabold text-xl uppercase rounded">
              {contact.thanks}
            </div>
          ) : (
            <form
              onSubmit={submit}
              className="mt-[30px] flex flex-col gap-4 max-w-[520px]"
            >
              <div className="grid grid-cols-2 gap-4">
                <input
                  required
                  placeholder="Name"
                  className="px-4 py-[15px] bg-white border-2 border-[#2a1f18] rounded-[3px] text-[15px] text-[#2a1f18] outline-none"
                />
                <input
                  required
                  type="email"
                  placeholder="Email"
                  className="px-4 py-[15px] bg-white border-2 border-[#2a1f18] rounded-[3px] text-[15px] text-[#2a1f18] outline-none"
                />
              </div>
              <textarea
                rows={4}
                placeholder="Your message"
                className="px-4 py-[15px] bg-white border-2 border-[#2a1f18] rounded-[3px] text-[15px] text-[#2a1f18] outline-none resize-y"
              />
              <button
                type="submit"
                className="self-start font-[family-name:var(--font-archivo)] font-extrabold px-[34px] py-[15px] bg-[#b5462f] text-[#f6efe0] rounded-[3px] text-xs tracking-[0.12em] uppercase cursor-pointer transition-transform duration-200 hover:-translate-y-0.5"
              >
                Send message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
