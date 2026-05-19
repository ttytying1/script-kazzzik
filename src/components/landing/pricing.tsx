"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/mo",
    desc: "Try it out",
    features: [
      "3 projects per month",
      "YouTube URL input only",
      "All 5 output formats",
      "Copy to clipboard",
    ],
    cta: "Get started",
    variant: "secondary" as const,
    popular: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/mo",
    desc: "For creators & marketers",
    features: [
      "Unlimited projects",
      "Video upload + YouTube",
      "All 5 output formats",
      "Edit & download exports",
      "Priority transcription",
      "API access",
    ],
    cta: "Start free trial",
    variant: "primary" as const,
    popular: true,
  },
];

export function Pricing() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          Simple pricing
        </h2>
        <p className="text-muted text-center mb-16">
          Start free, upgrade when you need more.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              hover
              className={`relative ${plan.popular ? "border-primary/50 glow-primary" : ""}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-primary text-white text-xs font-medium rounded-full">
                  Most popular
                </div>
              )}
              <h3 className="text-lg font-semibold mb-1">{plan.name}</h3>
              <p className="text-sm text-muted mb-4">{plan.desc}</p>
              <div className="mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted">{plan.period}</span>
              </div>
              <ul className="space-y-2 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-success mt-0.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <a href="/signup">
                <Button variant={plan.variant} className="w-full">
                  {plan.cta}
                </Button>
              </a>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
