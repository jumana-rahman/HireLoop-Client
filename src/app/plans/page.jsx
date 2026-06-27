"use client";

import React, { useState } from "react";
import {
  Card,
  Button,
  Tabs,
  Tab,
  Accordion,
  AccordionItem,
  Separator,
} from "@heroui/react";
import {
  Check,
  CrownDiamond,
  Flame,
  CircleRuble,
} from "@gravity-ui/icons";

export default function PricingPage() {
  const [activeTab, setActiveTab] = useState("seekers");

  const plansData = {
    seekers: [
      {
        id: "seeker_free",
        name: "Free",
        price: "$0",
        period: "/forever",
        description:
          "Essential tools to kickstart your career exploration.",
        features: [
          "Browse & save up to 10 jobs",
          "Apply to up to 3 jobs per month",
          "Basic public profile visibility",
          "Standard email job alerts",
        ],
        isPopular: false,
        buttonText: "Get Started",
      },
      {
        id: "seeker_pro",
        name: "Pro",
        price: "$19",
        period: "/month",
        description:
          "Perfect for active job seekers looking for a competitive edge.",
        features: [
          "Apply to up to 30 jobs per month",
          "Unlimited saved jobs",
          "Real-time application tracking status",
          "In-depth salary distribution insights",
        ],
        isPopular: true,
        buttonText: "Upgrade to Pro",
      },
      {
        id: "seeker_premium",
        name: "Premium",
        price: "$39",
        period: "/month",
        description:
          "Maximum visibility for high-tier professionals.",
        features: [
          "Everything in Pro plans",
          "Unlimited direct job applications",
          "Profile boost highlighting to top recruiters",
          "Early access to newly opened listings",
          "24/7 dedicated priority support",
        ],
        isPopular: false,
        buttonText: "Go Premium",
      },
    ],

    recruiters: [
      {
        id: "recruiter_free",
        name: "Free",
        price: "$0",
        period: "/forever",
        description:
          "Great for a company's first year of hiring or small startups.",
        features: [
          "Up to 3 active job posts at a time",
          "Basic applicant management tools",
          "Standard organic listing visibility",
        ],
        isPopular: false,
        buttonText: "Post a Free Job",
      },
      {
        id: "recruiter_growth",
        name: "Growth",
        price: "$49",
        period: "/month",
        description:
          "Designed for expanding businesses with regular hiring demands.",
        features: [
          "Up to 10 active job posts at a time",
          "Full applicant tracking system (ATS)",
          "Basic hiring metrics & analytics",
          "Standard email technical support",
        ],
        isPopular: true,
        buttonText: "Start Growth Plan",
      },
      {
        id: "recruiter_enterprise",
        name: "Enterprise",
        price: "$149",
        period: "/month",
        description:
          "Ultimate toolkit tailored for heavy recruiting volumes.",
        features: [
          "Up to 50 active job posts at a time",
          "Advanced custom analytics dashboard",
          "Featured job listings placement priority",
          "Team collaboration & seat management",
          "Custom corporate branding control",
          "Dedicated priority account manager",
        ],
        isPopular: false,
        buttonText: "Contact Enterprise",
      },
    ],
  };

  const faqs = [
    {
      title: "Can I cancel my subscription at any time?",
      content:
        "Absolutely. You can cancel your subscription from your dashboard settings and keep access until the end of your billing cycle.",
    },
    {
      title: "What is your refund policy?",
      content:
        "We offer a 7-day money-back guarantee for all monthly paid plans.",
    },
    {
      title: "Which payment methods do you accept?",
      content:
        "We accept Visa, Mastercard, American Express, Apple Pay, and Google Pay.",
    },
    {
      title: "How does switching plans work?",
      content:
        "Upgrades take effect immediately. Downgrades apply at the start of the next billing cycle.",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-28 pb-20 px-4 md:px-8">
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
          Simple, Transparent Pricing
        </h1>

        <p className="text-zinc-400 text-base md:text-lg max-w-xl mx-auto">
          Choose the right operational tier built to accelerate your career or
          simplify corporate hiring workflows.
        </p>

        <div className="flex justify-center gap-4 mt-8">
            <button
                onClick={() => setActiveTab("seekers")}
                className={`px-5 py-2 rounded-lg ${
                activeTab === "seekers"
                    ? "bg-white text-black"
                    : "bg-zinc-800 text-white"
                }`}
            >
                For Job Seekers
            </button>

            <button
                onClick={() => setActiveTab("recruiters")}
                className={`px-5 py-2 rounded-lg ${
                activeTab === "recruiters"
                    ? "bg-white text-black"
                    : "bg-zinc-800 text-white"
                }`}
            >
                For Recruiters
            </button>
            </div>
      </div>

      {/* Pricing Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
        {plansData[activeTab].map((plan) => (
          <Card
            key={plan.name}
            className={`p-6 md:p-8 rounded-3xl relative flex flex-col justify-between ${
              plan.isPopular
                ? "border-2 border-zinc-400 bg-zinc-900"
                : "border border-zinc-800 bg-zinc-950"
            }`}
          >
            {plan.isPopular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-black px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                <Flame className="w-3 h-3" />
                Most Popular
              </div>
            )}

            <div>
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-xl font-bold">{plan.name}</h3>

                {(plan.name === "Premium" ||
                  plan.name === "Enterprise") && (
                  <CrownDiamond className="w-5 h-5 text-amber-400" />
                )}
              </div>

              <p className="text-zinc-500 text-sm mb-6">
                {plan.description}
              </p>

              <div className="flex items-end gap-1 mb-6">
                <span className="text-5xl font-black">
                  {plan.price}
                </span>
                <span className="text-zinc-400">
                  {plan.period}
                </span>
              </div>

              <Separator className="mb-6" />

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-zinc-300"
                  >
                    <Check className="w-4 h-4 mt-0.5 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <form action="/api/checkout_sessions" method="POST">
                <input type="hidden" name="plan_id" value={plan.id} />
                <section>
                    <button color={plan.isPopular ? "primary" : "default"}
                    className={`w-full py-3 px-4 rounded-xl font-medium tracking-wide
                      transition-all duration-200 transform active:scale-[0.98]
                      focus:outline-none focus:ring-2 focus:ring-offset-2
                      ${plan.isPopular 
                        ? "bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-200 focus:ring-indigo-500" 
                        : "bg-slate-100 hover:bg-slate-200 text-slate-800 focus:ring-slate-400"
                      }
                    `} 
                    type="submit" 
                    role="link" >
                        Checkout
                    </button>
                </section>
            </form>
          </Card>
        ))}
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto border-t border-zinc-800 pt-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold flex justify-center items-center gap-2">
            <CircleRuble className="w-6 h-6" />
            Frequently Asked Questions
          </h2>

          <p className="text-zinc-500 text-sm mt-2">
            Got questions regarding billing or subscriptions?
          </p>
        </div>

        <Accordion variant="splitted">
          {faqs.map((faq) => (
            <AccordionItem
              key={faq.title}
              aria-label={faq.title}
              title={faq.title}
            >
              {faq.content}
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}