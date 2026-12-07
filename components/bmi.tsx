import { BmiCalculator } from "@/components/bmi-calculator";

export function Bmi() {
  return (
    <section id="bmi" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-4">
          <p className="text-sm font-semibold tracking-widest text-gold uppercase">
            BMI Calculator
          </p>
          <h2 className="max-w-2xl text-3xl font-bold tracking-tight uppercase sm:text-4xl">
            Know your starting point.
          </h2>
          <p className="max-w-xl text-lg text-muted-foreground">
            Check your Body Mass Index in seconds, then let a coach build a
            plan around it.
          </p>
        </div>

        <BmiCalculator />
      </div>
    </section>
  );
}
