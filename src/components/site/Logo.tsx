import Link from "next/link";

export function Logo({ inverse = false, logo }: { inverse?: boolean; logo?: string }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="Anandam Trust — home">
      <img
        src={logo || (inverse ? "/brand/anandam-logo-plate.png" : "/brand/anandam-logo.png")}
        alt=""
        width={80}
        height={48}
        className="h-12 w-auto shrink-0 select-none"
      />
      <span className="flex min-w-0 flex-col gap-2">
        <span
          className={`wordmark-blur text-[1.18rem] font-extrabold uppercase leading-[1.15] tracking-[0.02em] ${
            inverse ? "text-white" : "text-ink"
          }`}
        >
          ANANDAM
        </span>
        <span
          className={`whitespace-nowrap text-[0.6rem] font-semibold uppercase leading-[1.4] tracking-[0.18em] ${
            inverse ? "text-[#dbe3ef]" : "text-royal"
          }`}
        >
          Trust · Chennai
        </span>
      </span>
    </Link>
  );
}
