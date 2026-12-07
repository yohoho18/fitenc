import type { ReactNode } from "react";
import Image from "next/image";
import { Camera } from "lucide-react";
import { findImage } from "@/lib/images";

type PhotoProps = {
  /** Slot inside public/images without extension, e.g. "trainers/trainer-1". */
  name: string;
  alt: string;
  sizes: string;
  /** Sizing classes for the frame, e.g. "aspect-[4/5] w-full". */
  className?: string;
  priority?: boolean;
  /** Shown instead of the camera icon while the photo is missing. */
  fallback?: ReactNode;
};

/**
 * Renders the photo for a slot if the file exists, otherwise a placeholder.
 * In development the placeholder shows the exact path to add the photo to.
 */
export function Photo({
  name,
  alt,
  sizes,
  className = "",
  priority,
  fallback,
}: PhotoProps) {
  const src = findImage(name);

  return (
    <div className={`relative overflow-hidden bg-muted ${className}`}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 border border-border p-4 text-center">
          {fallback ?? <Camera className="size-8 text-gold" strokeWidth={1.5} />}
          {process.env.NODE_ENV === "development" && (
            <p className="text-xs text-muted-foreground">
              Add photo: public/images/{name}.jpg
            </p>
          )}
        </div>
      )}
    </div>
  );
}
