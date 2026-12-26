/**
 * The parish logo exactly as supplied by the parish: the RCCG and GOG
 * emblems side by side (public/brand/logo-official.png). Never recoloured.
 */
export default function BrandMark({ height = 52, className = "" }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/brand/logo-official.png" alt="RCCG Glory of God Parish, Exeter" width={Math.round(height * 456 / 260)} height={height}
      style={{ height, width: "auto" }} className={`block drop-shadow-[0_4px_14px_rgba(0,0,0,0.35)] ${className}`} />
  );
}
