import type { Metadata } from "next";
import Link from "next/link";
import { Camera } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { GalleryBrowser } from "@/components/gallery-browser";
import { Button } from "@/components/ui/button";
import { getAlbums } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Gallery: Events & Training Photos",
  description:
    "Photos from training sessions, fitness events, and community celebrations at Encore Fitness in Pepsicola, Kathmandu.",
};

export default function GalleryPage() {
  const albums = getAlbums();

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="bg-ink text-white">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-20 sm:px-6 lg:px-8">
            <p className="text-sm font-semibold tracking-widest text-gold uppercase">
              Gallery
            </p>
            <h1 className="text-4xl font-bold tracking-tight uppercase sm:text-6xl">
              Events &amp; training moments.
            </h1>
            <p className="max-w-xl text-lg text-white/70">
              Competitions, celebrations, and everyday grind from the Encore
              Fitness community.
            </p>
          </div>
        </section>

        <section className="bg-background">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
            {albums.length > 0 ? (
              <GalleryBrowser albums={albums} />
            ) : (
              <div className="flex flex-col items-center gap-4 py-16 text-center">
                <Camera className="size-10 text-gold" strokeWidth={1.5} />
                <p className="text-lg text-muted-foreground">
                  Event photos are coming soon.
                </p>
                <Button asChild variant="outline" size="lg">
                  <Link href="/">Back to home</Link>
                </Button>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
