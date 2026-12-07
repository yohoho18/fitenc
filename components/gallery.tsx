import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getAlbums } from "@/lib/gallery";

const PREVIEW_COUNT = 7;

export function Gallery() {
  const albums = getAlbums();
  const latest = albums[0];
  const photos = albums.flatMap((album) => album.photos).slice(0, PREVIEW_COUNT);

  return (
    <section id="gallery" className="border-b border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex max-w-2xl flex-col gap-4">
            <p className="text-sm font-semibold tracking-widest text-gold uppercase">
              Gallery
            </p>
            <h2 className="text-3xl font-bold tracking-tight uppercase sm:text-4xl">
              Life inside Encore Fitness.
            </h2>
            <p className="text-lg text-muted-foreground">
              {latest
                ? `Latest: ${latest.title}${latest.dateLabel ? `, ${latest.dateLabel}` : ""}. Training days, events, and celebrations from our community.`
                : "Training days, events, and celebrations from our community."}
            </p>
          </div>
          {albums.length > 0 && (
            <Button asChild size="lg" variant="outline" className="h-11 self-start px-5 sm:self-auto">
              <Link href="/gallery">
                View full gallery
                <ArrowRight />
              </Link>
            </Button>
          )}
        </div>

        <div className="mt-12 grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:grid-cols-4">
          {photos.length > 0
            ? photos.map((photo, index) => (
                <Link
                  key={photo.src}
                  href="/gallery"
                  className={`group relative overflow-hidden bg-muted ${
                    index === 0 ? "col-span-2 row-span-2" : ""
                  }`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes={index === 0 ? "(min-width: 640px) 50vw, 100vw" : "(min-width: 640px) 25vw, 50vw"}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
              ))
            : Array.from({ length: PREVIEW_COUNT }).map((_, index) => (
                <div
                  key={index}
                  className={`flex flex-col items-center justify-center gap-2 border border-border bg-background p-4 text-center ${
                    index === 0 ? "col-span-2 row-span-2" : ""
                  }`}
                >
                  <Camera className="size-6 text-gold" strokeWidth={1.5} />
                  {index === 0 && process.env.NODE_ENV === "development" && (
                    <p className="text-xs text-muted-foreground">
                      Add an album folder in public/images/gallery/
                    </p>
                  )}
                </div>
              ))}
        </div>
      </div>
    </section>
  );
}
