// Dappled shadows of leaves falling across the desk and the passport.
// Turbulence noise is thresholded into blobs, blurred, and slowly swayed with CSS.
export default function LeafShadows() {
  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden mix-blend-multiply" aria-hidden>
      <svg className="leaves absolute -inset-[10%] h-[120%] w-[120%] opacity-45">
        <filter id="dapple" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.0055 0.008" numOctaves="3" seed="11" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.09  0 0 0 0 0.22  0 0 0 0 0.12  4 0 0 0 -1.7" />
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <rect width="100%" height="100%" filter="url(#dapple)" />
      </svg>
    </div>
  );
}
