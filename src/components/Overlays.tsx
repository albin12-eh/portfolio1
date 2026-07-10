/** Static CRT dressing: color grain, flicker, and scanline sweep. */
export default function Overlays() {
  return (
    <>
      <div className="grain" aria-hidden="true" />
      <div className="flicker" aria-hidden="true" />
      <div className="scanlines" aria-hidden="true" />
    </>
  );
}
