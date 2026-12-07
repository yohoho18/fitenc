import { FreeTrialForm } from "@/components/free-trial-form";

const STEPS = [
  {
    number: "01",
    title: "Book your slot",
    description: "Send us your details and pick a time that suits you.",
  },
  {
    number: "02",
    title: "Meet your coach",
    description: "A quick chat about your goals and a simple movement check.",
  },
  {
    number: "03",
    title: "Train with us",
    description: "Experience a full session on the floor with coaching on hand.",
  },
];

export function FreeTrial() {
  return (
    <section id="free-trial" className="border-b border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="flex flex-col gap-6">
          <p className="text-sm font-semibold tracking-widest text-gold uppercase">
            Free Trial
          </p>
          <h2 className="text-4xl font-bold tracking-tight uppercase sm:text-5xl">
            Your first session is on us.
          </h2>
          <p className="text-lg text-muted-foreground">
            Not sure where to start? Come in, meet a coach, and train with us
            before you commit to anything.
          </p>

          <ol className="mt-4 flex flex-col gap-6">
            {STEPS.map(({ number, title, description }) => (
              <li key={number} className="flex gap-5">
                <span className="font-heading text-3xl font-bold text-gold">
                  {number}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="text-sm text-muted-foreground">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <FreeTrialForm />
      </div>
    </section>
  );
}
