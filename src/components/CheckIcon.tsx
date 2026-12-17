/** Tick shown on a button after its action worked; `icon-swap` crossfades it in. */
export default function CheckIcon({ size = 16 }: { size?: number }) {
  return (
    <svg className="icon-swap" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}
