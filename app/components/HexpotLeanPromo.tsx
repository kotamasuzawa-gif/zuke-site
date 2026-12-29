import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  HEXPOT_LEAN_LP,
  HEXPOT_LEAN_SET_ALT,
  HEXPOT_LEAN_SET_IMAGE,
  HEXPOT_LEAN_SLOTS_ALT,
  HEXPOT_LEAN_SLOTS_IMAGE,
} from "@/app/lib/hexpotLeanLp";

type PromoImage = "set" | "slots";

const IMAGES: Record<PromoImage, { src: string; alt: string }> = {
  set: { src: HEXPOT_LEAN_SET_IMAGE, alt: HEXPOT_LEAN_SET_ALT },
  slots: { src: HEXPOT_LEAN_SLOTS_IMAGE, alt: HEXPOT_LEAN_SLOTS_ALT },
};

export function HexpotLeanTextLink({
  href = HEXPOT_LEAN_LP,
  children,
}: {
  href?: string;
  children: ReactNode;
}) {
  return (
    <p className="mt-6 text-[15px] leading-relaxed">
      <Link href={href} className="font-bold underline underline-offset-4 decoration-gray-400 hover:text-[#222]">
        {children}
      </Link>
    </p>
  );
}

export default function HexpotLeanPromo({
  heading,
  body,
  button,
  href = HEXPOT_LEAN_LP,
  image = "set",
  layout = "card",
  extraLink,
}: {
  heading?: string;
  body?: string;
  button: string;
  href?: string;
  image?: PromoImage;
  layout?: "hero" | "banner" | "card" | "compact";
  extraLink?: { href: string; label: string };
}) {
  const photo = IMAGES[image];
  const isHero = layout === "hero";
  const isBanner = layout === "banner";
  const isCompact = layout === "compact";

  return (
    <aside
      aria-label={heading ?? button}
      className={
        isHero
          ? "border border-gray-100 bg-[#fafafa]"
          : isBanner
            ? "border border-gray-100 bg-[#fafafa]"
            : "border border-gray-100 bg-[#fafafa] px-5 py-6"
      }
    >
      <div
        className={
          isHero
            ? "grid md:grid-cols-2 md:items-center"
            : isBanner
              ? "grid md:grid-cols-[200px_1fr] md:items-center"
              : isCompact
                ? "flex flex-col gap-4 sm:flex-row sm:items-center"
                : "flex flex-col gap-5"
        }
      >
        <div
          className={
            isHero
              ? "relative aspect-square bg-white"
              : isBanner
                ? "relative aspect-square bg-white md:aspect-auto md:min-h-[200px]"
                : isCompact
                  ? "relative h-24 w-24 shrink-0 bg-white"
                  : "relative mx-auto aspect-square w-full max-w-[240px] bg-white"
          }
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            className="object-contain"
            sizes={isHero ? "(max-width: 768px) 100vw, 480px" : isCompact ? "96px" : "(max-width: 768px) 100vw, 240px"}
          />
        </div>
        <div className={isHero || isBanner ? "px-5 py-6 md:px-8" : ""}>
          {heading && (
            <h2 className={`font-bold leading-relaxed ${isHero ? "text-xl md:text-2xl" : "text-[17px]"}`}>
              {heading}
            </h2>
          )}
          {body && <p className="mt-3 text-[15px] leading-loose text-gray-700">{body}</p>}
          <Link
            href={href}
            className={`mt-5 inline-flex min-h-12 max-w-full items-center justify-center bg-[#222] px-5 py-3 text-center text-[13px] leading-snug tracking-[0.04em] text-white hover:opacity-85 transition-opacity ${isBanner ? "w-full sm:w-auto" : ""}`}
          >
            {button}
          </Link>
          {extraLink && (
            <p className="mt-3 text-[13px] leading-relaxed">
              <Link
                href={extraLink.href}
                className="underline underline-offset-4 decoration-gray-300 hover:text-[#222]"
              >
                {extraLink.label}
              </Link>
            </p>
          )}
        </div>
      </div>
    </aside>
  );
}
