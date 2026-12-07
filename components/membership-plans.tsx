"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/site";

type Term = 1 | 3 | 6 | 12;

const TERMS: { months: Term; label: string; note?: string }[] = [
  { months: 1, label: "1 Month" },
  { months: 3, label: "3 Months" },
  { months: 6, label: "6 Months" },
  { months: 12, label: "12 Months", note: "Best value" },
];

// TODO: fill in real prices in NPR (total for the term). `null` shows
// "Contact for rates" so no unconfirmed price is ever displayed.
const PLANS: {
  name: string;
  description: string;
  features: string[];
  featured: boolean;
  prices: Record<Term, number | null>;
}[] = [
  {
    name: "Basic",
    description: "Full access to train on your own schedule.",
    features: ["Full gym floor access", "Free weights & machines", "Locker room access"],
    featured: false,
    prices: { 1: null, 3: null, 6: null, 12: null },
  },
  {
    name: "Standard",
    description: "Our most popular plan for consistent training.",
    features: ["Everything in Basic", "Unlimited group classes", "One free coaching assessment"],
    featured: true,
    prices: { 1: null, 3: null, 6: null, 12: null },
  },
  {
    name: "Premium",
    description: "Full coaching support for serious progress.",
    features: ["Everything in Standard", "Personal training sessions", "Nutrition coaching"],
    featured: false,
    prices: { 1: null, 3: null, 6: null, 12: null },
  },
];

function formatNpr(amount: number) {
  return `Rs ${Math.round(amount).toLocaleString("en-IN")}`;
}

export function MembershipPlans() {
  const [term, setTerm] = useState<Term>(12);

  return (
    <div className="mt-12 flex flex-col items-center gap-12">
      <div
        role="group"
        aria-label="Membership term"
        className="grid w-full max-w-xl grid-cols-2 border border-border bg-background p-1 sm:grid-cols-4"
      >
        {TERMS.map(({ months, label, note }) => (
          <button
            key={months}
            type="button"
            aria-pressed={term === months}
            onClick={() => setTerm(months)}
            className={`relative px-3 py-2.5 text-sm font-semibold transition-colors ${
              term === months
                ? "bg-gold text-gold-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {label}
            {note && (
              <span
                className={`block text-[10px] font-medium tracking-widest uppercase ${
                  term === months ? "text-gold-foreground/70" : "text-gold"
                }`}
              >
                {note}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-3">
        {PLANS.map((plan) => {
          const price = plan.prices[term];
          const message = `Hi Encore Fitness, I'm interested in the ${plan.name} plan (${term} month${term > 1 ? "s" : ""}).`;

          return (
            <div
              key={plan.name}
              className={`relative flex flex-col gap-6 border p-8 ${
                plan.featured
                  ? "border-gold bg-white/[0.04] text-white"
                  : "border-border bg-background"
              }`}
            >
              {plan.featured && (
                <span className="absolute top-0 right-8 -translate-y-1/2 bg-gold px-3 py-1 text-xs font-semibold tracking-widest text-gold-foreground uppercase">
                  Most Popular
                </span>
              )}

              <div className="flex flex-col gap-2">
                <h3 className="font-heading text-2xl font-bold tracking-tight uppercase">
                  {plan.name}
                </h3>
                <p className={`text-sm ${plan.featured ? "text-white/70" : "text-muted-foreground"}`}>
                  {plan.description}
                </p>
              </div>

              <div>
                {price ? (
                  <>
                    <p className="font-heading text-4xl font-bold">
                      {formatNpr(price)}
                      <span className={`ml-1 font-sans text-sm font-normal ${plan.featured ? "text-white/60" : "text-muted-foreground"}`}>
                        / {term} mo
                      </span>
                    </p>
                    {term > 1 && (
                      <p className={`mt-1 text-sm ${plan.featured ? "text-gold" : "text-muted-foreground"}`}>
                        That&apos;s {formatNpr(price / term)} per month
                      </p>
                    )}
                  </>
                ) : (
                  <p className="font-heading text-3xl font-bold uppercase">
                    Contact for rates
                  </p>
                )}
              </div>

              <ul className="flex flex-col gap-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={2} />
                    <span className={plan.featured ? "text-white/80" : "text-muted-foreground"}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                asChild
                size="lg"
                variant={plan.featured ? undefined : "outline"}
                className={`mt-auto h-11 text-base ${
                  plan.featured ? "bg-gold text-gold-foreground hover:bg-gold/90" : ""
                }`}
              >
                <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
                  Enroll Now
                </a>
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
