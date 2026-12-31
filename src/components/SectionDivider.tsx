export function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex w-full max-w-xs items-center justify-center gap-4 px-6"
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#D4AF7C]/45" />
      <svg
        width="10"
        height="10"
        viewBox="0 0 12 12"
        fill="none"
        className="shrink-0 text-[#D4AF7C]/80"
      >
        <path
          d="M6 0L7.4 4.6L12 6L7.4 7.4L6 12L4.6 7.4L0 6L4.6 4.6L6 0Z"
          fill="currentColor"
        />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#D4AF7C]/45" />
    </div>
  );
}
