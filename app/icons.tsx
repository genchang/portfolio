type IconProps = { className?: string };

const line = {
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function ArrowUpRight({ className }: IconProps) {
  return (
    <svg className={className} width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
      <path d="M2 13L13 2M13 2H5M13 2V10" strokeWidth="1.5" {...line} />
    </svg>
  );
}

export function ArrowRight({ className }: IconProps) {
  return (
    <svg className={className} width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true">
      <path d="M1 7H17M11 1L17 7L11 13" strokeWidth="1.5" {...line} />
    </svg>
  );
}

export function Clock({ className }: IconProps) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M21.5 12A9.5 9.5 0 1 1 2.5 12A9.5 9.5 0 0 1 21.5 12M12 6.5V12L9 15" strokeWidth="2" {...line} />
    </svg>
  );
}

export function Heart({ className }: IconProps) {
  return (
    <svg className={className} width="15" height="15" viewBox="0 0 15 15" fill="none" role="img" aria-label="love">
      <path
        d="M7.5 13C7.5 13 1.5 9.2 1.5 5a3 3 0 0 1 6-0.4A3 3 0 0 1 13.5 5c0 4.2-6 8-6 8Z"
        stroke="currentColor"
      />
    </svg>
  );
}
