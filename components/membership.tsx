import { MembershipPlans } from "@/components/membership-plans";

export function Membership() {
  return (
    <section id="membership" className="dark border-b border-border bg-ink text-foreground">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
          <p className="text-sm font-semibold tracking-widest text-gold uppercase">
            Membership Plans
          </p>
          <h2 className="text-3xl font-bold tracking-tight uppercase sm:text-4xl">
            Find the plan that fits your training.
          </h2>
          <p className="text-lg text-muted-foreground">
            Choose a plan and term. Longer commitments get better value, and
            there are no lock-in contracts.
          </p>
        </div>

        <MembershipPlans />
      </div>
    </section>
  );
}
