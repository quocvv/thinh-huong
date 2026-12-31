/** Divider: hai đường mảnh giao nhau tại cặp nhẫn cưới lồng vào nhau & trái tim nhỏ. */
export function Ornament({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 30" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 15 H76" />
      <path d="M124 15 H194" />
      <circle cx="94" cy="15" r="7" />
      <circle cx="106" cy="15" r="7" />
      <path d="M100 11.2 C99.2 10 97.4 10.2 97.4 11.8 C97.4 13.2 100 15 100 15 C100 15 102.6 13.2 102.6 11.8 C102.6 10.2 100.8 10 100 11.2 Z" fill="currentColor" stroke="none" />
    </svg>
  );
}
