import type { VideoAsset } from "@/types";

/**
 * Video profil self-hosted (dokumen 03 §3.2): poster, `preload="none"` (tidak mengunduh apa pun
 * sebelum diputar), subtitle .vtt bila ada. Tanpa embed pihak ketiga.
 */
export function ProfileVideo({
  video,
  title,
  className,
}: {
  video: VideoAsset;
  title: string;
  className?: string;
}) {
  return (
    <figure className={className}>
      <video
        controls
        preload="none"
        playsInline
        poster={video.poster.src}
        width={video.poster.width}
        height={video.poster.height}
        aria-label={title}
        className="aspect-video h-auto w-full rounded-lg bg-navy"
      >
        <source src={video.src} type={video.type} />
        {video.captionsVtt && (
          <track kind="captions" src={video.captionsVtt} srcLang="id" label="Indonesia" default />
        )}
        Peramban Anda tidak mendukung pemutar video.{" "}
        <a href={video.src} className="underline">
          Unduh video
        </a>
        .
      </video>
      <figcaption className="mt-2 text-sm text-neutral-500">{title}</figcaption>
    </figure>
  );
}
