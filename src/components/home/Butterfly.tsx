/**
 * Butterfly mark, copied path-for-path from the client's mockup
 * (ref/artifact-2SzB68-home-mockup.html, the `.bfly` SVG): same 120x100
 * viewBox, same five shapes, same per-wing opacities. She asked for this
 * exact mark, so edit it only on her say-so. Placement and size come from
 * the caller's class, matching her inline styles per section.
 */
export function Butterfly({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 120 100" aria-hidden="true" focusable="false">
      <path d="M60 50 C44 18 14 6 8 22 C3 36 22 50 60 52Z" fill="currentColor" opacity=".55" />
      <path d="M60 50 C76 18 106 6 112 22 C117 36 98 50 60 52Z" fill="currentColor" opacity=".55" />
      <path d="M60 54 C42 58 22 72 30 86 C38 98 54 80 60 56Z" fill="currentColor" opacity=".35" />
      <path d="M60 54 C78 58 98 72 90 86 C82 98 66 80 60 56Z" fill="currentColor" opacity=".35" />
      <rect x="58.5" y="40" width="3" height="30" rx="1.5" fill="currentColor" />
    </svg>
  );
}
