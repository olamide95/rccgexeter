/**
 * Every photo / video slot on the site. Pass src from content/media.json.
 * A warm plate sits behind it, so a slow or missing photo still reads as a
 * considered surface rather than a white box.
 */
export default function Media({
  src = "", caption = "", alt = "", className = "", style = {}, imgClassName = "",
  kenBurns = false, video = false, priority = false, as: Tag = "figure", focus = "50% 28%"
}) {
  const isVideo = video || /\.(mp4|webm|mov)(\?|$)/i.test(src);
  const positioned = /(^|\s)(absolute|fixed|sticky)(\s|$)/.test(className);
  return (
    <Tag className={`plate overflow-hidden ${positioned ? "" : "relative"} ${kenBurns ? "kb" : ""} ${className}`} style={{ margin: 0, ...style }}>
      {src && !isVideo && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt || caption} loading={priority ? "eager" : "lazy"} style={{ objectPosition: focus }}
          className={`absolute inset-0 size-full object-cover ${imgClassName}`} />
      )}
      {src && isVideo && (
        <video className={`absolute inset-0 size-full object-cover ${imgClassName}`} playsInline muted loop autoPlay preload="metadata" aria-hidden>
          <source src={src} />
        </video>
      )}
      {caption ? (
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent px-5 pb-4 pt-10 text-[13px] text-white/85">
          {caption}
        </figcaption>
      ) : null}
    </Tag>
  );
}
