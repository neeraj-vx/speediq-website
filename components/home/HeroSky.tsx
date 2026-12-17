import Image from "next/image";

import { PillButton } from "@/components/site/pills";
import { Container } from "@/components/site/primitives";
import { SIGN_UP_URL } from "@/lib/landing/links";

import type { PanelShot } from "./ShotPanel";

/* A full-bleed sky. The site header is transparent over it (see Navbar), so the
   section pulls up under the header with a negative margin. Text and buttons are
   centred; the product window peeks up from the bottom edge and is cropped by it. */
export function HeroSky({ shot }: { shot: PanelShot }) {
  return (
    <section className="sky relative -mt-16 overflow-hidden rounded-b-[20px] sm:rounded-b-[28px]">
      <Container className="pt-32 sm:pt-40">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="rise rise-2 text-balance font-display text-[42px] [font-weight:400] leading-[1.03] tracking-[-0.035em] text-white sm:text-[62px] lg:text-[72px]">
            Every customer conversation, in one inbox.
          </h1>
          <p className="rise rise-3 mx-auto mt-6 max-w-2xl text-pretty text-[17px] leading-[1.6] text-white/85 sm:text-[19px]">
            WhatsApp, Instagram, Facebook, website chat, email, SMS and calls land in one place, so every lead gets answered, qualified and followed up.
          </p>
          <div className="rise rise-4 mt-9 flex flex-wrap items-center justify-center gap-3">
            <PillButton href={SIGN_UP_URL} size="lg" variant="dark">
              Get started free
            </PillButton>
            <PillButton href="/product" size="lg" variant="light">
              See how it works
            </PillButton>
          </div>
          <p className="rise rise-4 mt-5 text-[13px] text-white/70">No per-seat fees · Set up in an afternoon</p>
        </div>

        {/* The window is taller than the space it gets, so the section's bottom edge crops it. */}
        <div className="rise rise-4 mx-auto mt-14 max-h-[min(62vw,540px)] max-w-[1040px] overflow-hidden sm:mt-16">
          <div className="rounded-t-[14px] bg-white/25 p-1.5 shadow-[0_-12px_70px_-18px_rgba(3,14,110,0.55)] ring-1 ring-white/50 backdrop-blur-md sm:rounded-t-[16px] sm:p-2">
            <div className="overflow-hidden rounded-t-[12px] bg-white sm:rounded-t-[14px]">
              <div className="flex h-8 items-center gap-1.5 bg-[#f3f4f8] px-3.5 sm:h-9" aria-hidden>
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              </div>
              <Image
                src={shot.src}
                alt={shot.alt}
                width={2880}
                height={1800}
                priority
                sizes="(max-width: 1100px) 92vw, 1024px"
                className="block h-auto w-full"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
