"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/site";

const GOALS = [
  "Build strength & muscle",
  "Lose weight & get fit",
  "General health & fitness",
  "Personal training",
];

const TIMES = ["Morning (6 AM - 10 AM)", "Afternoon (10 AM - 4 PM)", "Evening (4 PM - 9 PM)"];

const fieldClass =
  "h-11 w-full border border-border bg-background px-3 text-sm placeholder:text-muted-foreground outline-none focus:border-gold focus:ring-2 focus:ring-gold/30";

export function FreeTrialForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [goal, setGoal] = useState(GOALS[0]);
  const [time, setTime] = useState(TIMES[0]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = [
      "Hi Encore Fitness, I'd like to book a free trial session.",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Goal: ${goal}`,
      `Preferred time: ${time}`,
    ].join("\n");
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 border border-border bg-background p-6 sm:p-8"
    >
      <div className="flex flex-col gap-2">
        <label htmlFor="trial-name" className="text-sm font-medium">
          Full name
        </label>
        <input
          id="trial-name"
          required
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className={fieldClass}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="trial-phone" className="text-sm font-medium">
          Phone / WhatsApp
        </label>
        <input
          id="trial-phone"
          type="tel"
          required
          autoComplete="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="98XXXXXXXX"
          className={fieldClass}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="trial-goal" className="text-sm font-medium">
            Training goal
          </label>
          <select
            id="trial-goal"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            className={fieldClass}
          >
            {GOALS.map((option) => (
              <option key={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="trial-time" className="text-sm font-medium">
            Preferred time
          </label>
          <select
            id="trial-time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className={fieldClass}
          >
            {TIMES.map((option) => (
              <option key={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <Button
        type="submit"
        size="lg"
        className="mt-2 h-12 bg-gold text-base text-gold-foreground hover:bg-gold/90"
      >
        Claim My Free Session
        <Send />
      </Button>

      <p className="text-xs text-muted-foreground">
        Submitting opens WhatsApp with your details filled in. No payment
        required.
      </p>
    </form>
  );
}
