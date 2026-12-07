import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Photo } from "@/components/photo";

// Only verifiable facts. Add numbers like "500+ Members" once confirmed.
const STATS = [
  { value: "6+", label: "Coached programs" },
  { value: "6AM–9PM", label: "Opening hours" },
  { value: "Free", label: "First session" },
  { value: "0", label: "Lock-in contracts" },
];

export function Hero() {
  return (
    <section className="border-b border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 pt-16 pb-14 sm:px-6 lg:px-8 lg:pt-24 lg:pb-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div className="flex flex-col gap-8">
            <p className="text-sm font-semibold tracking-widest text-gold-deep uppercase">
              Strength &middot; Conditioning &middot; Results
            </p>

            <h1 className="text-5xl leading-[0.95] font-bold tracking-tight uppercase sm:text-6xl lg:text-7xl">
              Train harder.{" "}
              <span className="text-gold-deep">Build strength that lasts.</span>
            </h1>

            <p className="max-w-xl text-lg text-muted-foreground">
              A results-driven training environment built for beginners,
              athletes, and everyone working to become stronger. Expert
              coaching, proven programs, and a community that pushes you
              forward.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="h-12 bg-gold px-6 text-base text-gold-foreground hover:bg-gold/90"
              >
                <Link href="#free-trial">
                  Book a Free Trial
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 px-6 text-base">
                <Link href="#membership">View Membership</Link>
              </Button>
            </div>
          </div>

          <Photo
            name="hero/hero"
            alt="Athlete preparing for a heavy deadlift at Encore Fitness"
            priority
            sizes="(min-width: 1024px) 480px, 100vw"
            className="aspect-[4/3] w-full lg:aspect-[4/5]"
          />
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-y-8 border-t border-border pt-8 lg:grid-cols-4">
          {STATS.map(({ value, label }) => (
            <div
              key={label}
              className="flex flex-col-reverse gap-1 border-border pr-4 lg:border-l lg:pl-6 lg:first:border-l-0 lg:first:pl-0"
            >
              <dt className="text-xs tracking-widest text-muted-foreground uppercase">
                {label}
              </dt>
              <dd className="font-heading text-3xl font-bold sm:text-4xl">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
