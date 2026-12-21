// Dappled shadows of leaves falling across the desk and the passport.
// Turbulence noise is thresholded into blobs, blurred, and slowly swayed with CSS.
// Small screens get smaller, lighter blobs so one shadow never washes over a whole page.
function Dapple({ id, frequency, blur, className }: { id: string; frequency: string; blur: number; className: string }) {
  return (
    <svg className={`leaves absolute -inset-[10%] h-[120%] w-[120%] ${className}`}>
      <filter id={id} x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency={frequency} numOctaves="3" seed="11" />
        <feColorMatrix type="matrix" values="0 0 0 0 0.09  0 0 0 0 0.22  0 0 0 0 0.12  4 0 0 0 -1.7" />
        <feGaussianBlur stdDeviation={blur} />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${id})`} />
    </svg>
  );
}

export default function LeafShadows() {
  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden mix-blend-multiply" aria-hidden>
      <Dapple id="dapple-wide" frequency="0.0055 0.008" blur={9} className="hidden opacity-45 min-[900px]:block" />
      <Dapple id="dapple-narrow" frequency="0.012 0.016" blur={5} className="opacity-25 min-[900px]:hidden" />
    </div>
  );
}
