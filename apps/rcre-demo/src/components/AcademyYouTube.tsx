/**
 * Privacy-enhanced YouTube player for a signed-in lesson.
 *
 * The src is built by `youtubeEmbedSrc` and checked again here. A lesson id
 * never becomes an arbitrary iframe, and this player is not a substitute for
 * the protected MP4 media API.
 */
const EMBED = /^https:\/\/www\.youtube-nocookie\.com\/embed\/[A-Za-z0-9_-]{11}(?:\?[A-Za-z0-9=&_%.-]*)?$/

export function AcademyYouTube({ title, embedSrc }: { title: string; embedSrc: string }) {
  if (!EMBED.test(embedSrc)) return null
  return (
    <div className="relative aspect-video w-full bg-ink-sunken">
      <iframe
        src={embedSrc}
        title={title}
        className="absolute inset-0 h-full w-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        loading="lazy"
      />
    </div>
  )
}
