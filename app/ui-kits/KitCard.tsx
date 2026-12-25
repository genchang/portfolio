import ExternalArrow from "../ExternalArrow";
import type { Kit } from "./kits";

export default function KitCard({ kit }: { kit: Kit }) {
  return (
    // The title link stretches over the whole card, so the image is clickable too.
    <li className="relative flex flex-col gap-2 group">
      <div
        className="w-full overflow-hidden"
        style={{ border: "1px solid rgba(50,64,79,0.1)" }}
      >
        <div
          className="w-full bg-[#f4f7f9] overflow-hidden"
          style={{ aspectRatio: "16 / 9" }}
        >
          {kit.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={kit.image.src}
              alt={kit.image.alt}
              className="block w-full h-full object-cover"
            />
          ) : (
            <KitPlaceholder />
          )}
        </div>
      </div>
      <div className="flex flex-col gap-3 pt-1">
        <h2
          className="text-[16px] tracking-[0.6px] text-[#32404f] leading-normal"
          style={{ fontFamily: "var(--font-tiempos)", fontWeight: 300 }}
        >
          <a
            href={kit.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 group-hover:text-[#e65f2e] transition-colors after:absolute after:inset-0"
          >
            {kit.name}
            <span className="sr-only"> (opens in a new tab)</span>
            <ExternalArrow />
          </a>
        </h2>
        <p
          className="text-[14px] leading-[22px] max-w-[600px]"
          style={{
            fontFamily: "var(--font-geist-sans)",
            fontWeight: 400,
            color: "rgba(50,64,79,0.78)",
          }}
        >
          {kit.description}
        </p>
      </div>
    </li>
  );
}

// Outlined component shapes, shown until a kit has its own image.
function KitPlaceholder() {
  return (
    <svg
      viewBox="0 0 320 180"
      className="block w-full h-full"
      fill="none"
      stroke="rgba(50,64,79,0.25)"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="84" y="50" width="72" height="80" rx="6" />
      <path d="M96 98h48M96 110h30" strokeLinecap="round" />
      <circle cx="108" cy="74" r="12" />
      <rect x="168" y="50" width="68" height="22" rx="11" />
      <rect x="168" y="84" width="68" height="18" rx="4" />
      <rect x="168" y="112" width="32" height="18" rx="9" />
      <circle cx="191" cy="121" r="5" />
      <rect x="218" y="112" width="18" height="18" rx="4" />
    </svg>
  );
}
