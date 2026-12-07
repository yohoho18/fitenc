"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const SCALE_MIN = 15;
const SCALE_MAX = 40;

const CATEGORIES = [
  { max: 18.5, label: "Underweight", advice: "A strength-focused plan can help you build healthy weight and muscle." },
  { max: 25, label: "Healthy range", advice: "Great base. Train for strength, fitness, and performance." },
  { max: 30, label: "Overweight", advice: "Conditioning plus strength work is a proven way to bring this down." },
  { max: Infinity, label: "Obese range", advice: "A coach-guided plan helps you start safely and progress steadily." },
];

const SEGMENTS = [
  { from: SCALE_MIN, to: 18.5, className: "bg-sky-400" },
  { from: 18.5, to: 25, className: "bg-emerald-500" },
  { from: 25, to: 30, className: "bg-amber-400" },
  { from: 30, to: SCALE_MAX, className: "bg-red-500" },
];

const fieldClass =
  "h-12 w-full border border-border bg-background px-3 text-base outline-none focus:border-gold focus:ring-2 focus:ring-gold/30";

function toPercent(value: number) {
  const clamped = Math.min(Math.max(value, SCALE_MIN), SCALE_MAX);
  return ((clamped - SCALE_MIN) / (SCALE_MAX - SCALE_MIN)) * 100;
}

export function BmiCalculator() {
  const [height, setHeight] = useState("170");
  const [weight, setWeight] = useState("70");

  const h = Number(height) / 100;
  const w = Number(weight);
  const valid = h >= 1 && h <= 2.5 && w >= 25 && w <= 300;
  const bmi = valid ? w / (h * h) : null;
  const category = bmi ? CATEGORIES.find((c) => bmi < c.max)! : null;

  return (
    <div className="grid gap-10 border border-border bg-muted/50 p-6 sm:p-10 lg:grid-cols-2 lg:gap-16">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="bmi-height" className="text-sm font-medium">
            Height (cm)
          </label>
          <input
            id="bmi-height"
            type="number"
            inputMode="decimal"
            min={100}
            max={250}
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className={fieldClass}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="bmi-weight" className="text-sm font-medium">
            Weight (kg)
          </label>
          <input
            id="bmi-weight"
            type="number"
            inputMode="decimal"
            min={25}
            max={300}
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className={fieldClass}
          />
        </div>
        <p className="text-xs text-muted-foreground">
          BMI is a general screening measure and does not account for muscle
          mass. Your free assessment gives a fuller picture.
        </p>
      </div>

      <div className="flex flex-col justify-center gap-6" aria-live="polite">
        <div>
          <p className="text-sm font-semibold tracking-widest text-muted-foreground uppercase">
            Your BMI
          </p>
          <p className="font-heading text-6xl font-bold">
            {bmi ? bmi.toFixed(1) : "--"}
          </p>
          <p className="mt-1 text-lg font-semibold">
            {category ? category.label : "Enter a valid height and weight"}
          </p>
        </div>

        <div className="relative pt-4">
          <div className="flex h-2 w-full">
            {SEGMENTS.map((segment) => (
              <div
                key={segment.from}
                className={segment.className}
                style={{ width: `${((segment.to - segment.from) / (SCALE_MAX - SCALE_MIN)) * 100}%` }}
              />
            ))}
          </div>
          {bmi && (
            <div
              aria-hidden
              className="absolute top-0 h-6 w-1 -translate-x-1/2 bg-foreground"
              style={{ left: `${toPercent(bmi)}%` }}
            />
          )}
          <div className="mt-2 flex justify-between text-xs text-muted-foreground">
            <span>{SCALE_MIN}</span>
            <span>18.5</span>
            <span>25</span>
            <span>30</span>
            <span>{SCALE_MAX}+</span>
          </div>
        </div>

        {category && <p className="text-sm text-muted-foreground">{category.advice}</p>}

        <Button
          asChild
          size="lg"
          className="h-12 self-start bg-gold px-6 text-base text-gold-foreground hover:bg-gold/90"
        >
          <Link href="#free-trial">
            Get a Free Assessment
            <ArrowRight />
          </Link>
        </Button>
      </div>
    </div>
  );
}
