"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Album, GalleryPhoto } from "@/lib/gallery";

const ALL = "all";

export function GalleryBrowser({ albums }: { albums: Album[] }) {
  const [filter, setFilter] = useState(ALL);
  const [active, setActive] = useState<GalleryPhoto[] | null>(null);
  const [index, setIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visible = filter === ALL ? albums : albums.filter((a) => a.slug === filter);

  function open(photos: GalleryPhoto[], start: number) {
    setActive(photos);
    setIndex(start);
    dialogRef.current?.showModal();
  }

  function step(delta: number) {
    if (!active) return;
    setIndex((current) => (current + delta + active.length) % active.length);
  }

  function handleKey(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  }

  const current = active?.[index];

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter albums">
        {[{ slug: ALL, title: "All events" }, ...albums].map(({ slug, title }) => (
          <button
            key={slug}
            type="button"
            aria-pressed={filter === slug}
            onClick={() => setFilter(slug)}
            className={`border px-4 py-2 text-sm font-medium transition-colors ${
              filter === slug
                ? "border-ink bg-ink text-white"
                : "border-border bg-background text-muted-foreground hover:text-foreground"
            }`}
          >
            {title}
          </button>
        ))}
      </div>

      <div className="mt-12 flex flex-col gap-16">
        {visible.map((album) => (
          <section key={album.slug} aria-labelledby={`album-${album.slug}`}>
            <div className="flex flex-col gap-1 border-b border-border pb-4">
              <h2
                id={`album-${album.slug}`}
                className="text-2xl font-bold tracking-tight uppercase sm:text-3xl"
              >
                {album.title}
              </h2>
              <p className="text-sm text-muted-foreground">
                {[album.dateLabel, `${album.photos.length} photos`].filter(Boolean).join(" · ")}
              </p>
              {album.description && (
                <p className="mt-2 max-w-2xl text-muted-foreground">{album.description}</p>
              )}
            </div>

            <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {album.photos.map((photo, photoIndex) => (
                <li key={photo.src}>
                  <button
                    type="button"
                    onClick={() => open(album.photos, photoIndex)}
                    className="group relative block aspect-square w-full overflow-hidden bg-muted"
                    aria-label={`Open ${photo.alt}`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setActive(null)}
        onKeyDown={handleKey}
        className="m-auto h-dvh max-h-none w-screen max-w-none bg-ink/95 p-0 text-white backdrop:bg-black/80"
      >
        {current && active && (
          <div className="relative flex h-full w-full items-center justify-center">
            <div className="relative h-[80vh] w-[90vw]">
              <Image src={current.src} alt={current.alt} fill sizes="90vw" className="object-contain" />
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close"
              className="absolute top-4 right-4 p-2 text-white/80 hover:text-white"
            >
              <X className="size-7" />
            </button>
            {active.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous photo"
                  className="absolute left-2 p-2 text-white/80 hover:text-white sm:left-6"
                >
                  <ChevronLeft className="size-9" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next photo"
                  className="absolute right-2 p-2 text-white/80 hover:text-white sm:right-6"
                >
                  <ChevronRight className="size-9" />
                </button>
              </>
            )}
            <p className="absolute bottom-4 text-sm text-white/60">
              {index + 1} / {active.length}
            </p>
          </div>
        )}
      </dialog>
    </>
  );
}
