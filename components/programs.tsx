import {
  Dumbbell,
  Flame,
  UserCheck,
  Users,
  Waves,
  Salad,
} from "lucide-react";
import { Photo } from "@/components/photo";

const PROGRAMS = [
  {
    icon: Dumbbell,
    photo: "programs/strength",
    title: "Strength Training",
    level: "All levels",
    description:
      "Progressive programming to build raw strength and muscle with proper technique.",
  },
  {
    icon: Flame,
    photo: "programs/hiit",
    title: "HIIT & Conditioning",
    level: "Intermediate",
    description:
      "High-intensity sessions engineered to build endurance and burn fat fast.",
  },
  {
    icon: UserCheck,
    photo: "programs/personal-training",
    title: "Personal Training",
    level: "All levels",
    description:
      "One-on-one coaching with a program built entirely around your goals.",
  },
  {
    icon: Users,
    photo: "programs/group-classes",
    title: "Group Classes",
    level: "Beginner friendly",
    description:
      "Coach-led sessions that bring energy, accountability, and community.",
  },
  {
    icon: Waves,
    photo: "programs/mobility",
    title: "Mobility & Recovery",
    level: "All levels",
    description:
      "Structured recovery work to move better, reduce injury, and train longer.",
  },
  {
    icon: Salad,
    photo: "programs/nutrition",
    title: "Nutrition Coaching",
    level: "All levels",
    description:
      "Practical nutrition guidance that supports your training and your life.",
  },
];

export function Programs() {
  return (
    <section id="programs" className="dark border-b border-border bg-ink text-foreground">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
          <p className="text-sm font-semibold tracking-widest text-gold uppercase">
            Programs
          </p>
          <h2 className="text-3xl font-bold tracking-tight uppercase sm:text-4xl">
            Training built around your goals.
          </h2>
          <p className="text-lg text-muted-foreground">
            Every program is coached, structured, and designed to move you
            forward, whether you are just starting out or chasing a
            competitive edge.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROGRAMS.map(({ icon: Icon, photo, title, level, description }) => (
            <article
              key={title}
              className="flex flex-col border border-border bg-background"
            >
              <div className="relative">
                <Photo
                  name={photo}
                  alt={`${title} session at Encore Fitness`}
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                  className="aspect-[4/3] w-full"
                  fallback={<Icon className="size-10 text-gold" strokeWidth={1.5} />}
                />
                <span className="absolute top-4 left-4 bg-ink px-2.5 py-1 text-[11px] font-semibold tracking-widest text-white uppercase">
                  {level}
                </span>
              </div>
              <div className="flex flex-col gap-3 p-6">
                <div className="flex items-center gap-3">
                  <Icon className="size-5 shrink-0 text-gold" strokeWidth={1.75} />
                  <h3 className="text-lg font-semibold">{title}</h3>
                </div>
                <p className="text-sm text-muted-foreground">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
