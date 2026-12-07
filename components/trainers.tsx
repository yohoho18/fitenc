import { Photo } from "@/components/photo";

// TODO: replace with real coach details. Photos go in public/images/trainers/.
const TRAINERS = [
  {
    photo: "trainers/trainer-1",
    name: "Coach Name",
    role: "Head Strength Coach",
    specialties: ["Strength", "Powerlifting"],
  },
  {
    photo: "trainers/trainer-2",
    name: "Coach Name",
    role: "Conditioning Coach",
    specialties: ["HIIT", "Fat loss"],
  },
  {
    photo: "trainers/trainer-3",
    name: "Coach Name",
    role: "Personal Trainer",
    specialties: ["Beginners", "Body recomposition"],
  },
  {
    photo: "trainers/trainer-4",
    name: "Coach Name",
    role: "Mobility & Recovery Coach",
    specialties: ["Mobility", "Injury prevention"],
  },
];

export function Trainers() {
  return (
    <section id="trainers" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4">
          <p className="text-sm font-semibold tracking-widest text-gold uppercase">
            Our Coaches
          </p>
          <h2 className="max-w-2xl text-3xl font-bold tracking-tight uppercase sm:text-4xl">
            Coaches who know your name and your numbers.
          </h2>
          <p className="max-w-xl text-lg text-muted-foreground">
            Qualified, hands-on coaches on the floor every day to correct your
            form, plan your progress, and keep you accountable.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {TRAINERS.map(({ photo, name, role, specialties }) => (
            <article key={photo} className="flex flex-col">
              <Photo
                name={photo}
                alt={`${name}, ${role} at Encore Fitness`}
                sizes="(min-width: 1024px) 270px, (min-width: 640px) 50vw, 100vw"
                className="aspect-[4/5] w-full"
              />
              <h3 className="mt-5 font-heading text-xl font-bold tracking-tight uppercase">
                {name}
              </h3>
              <p className="text-sm text-gold">{role}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {specialties.map((item) => (
                  <li
                    key={item}
                    className="border border-border px-2 py-0.5 text-xs text-muted-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
