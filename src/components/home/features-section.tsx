"use client";

import { CalendarPlus, Compass, HandHeart, ListChecks } from "lucide-react";
import { motion } from "framer-motion";

const FEATURES = [
  {
    title: "Create Community Events",
    description:
      "Launch cleanups, tree plantations, food drives, and local aid initiatives with clear dates and locations.",
    icon: CalendarPlus,
  },
  {
    title: "Join Volunteer Activities",
    description:
      "Reserve your spot in upcoming social development events in one click and connect with organizers.",
    icon: HandHeart,
  },
  {
    title: "Discover Local Opportunities",
    description:
      "Search and filter initiatives by category or neighborhood to find causes that matter most to you.",
    icon: Compass,
  },
  {
    title: "Track Your Participation",
    description:
      "Keep a clear record of every event you have created or joined, all organized in your personal dashboard.",
    icon: ListChecks,
  },
];

export function FeaturesSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
          Why Kindora
        </p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl dark:text-white">
          Built for purposeful community action
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:text-base dark:text-gray-400">
          Everything you need to organize grassroots initiatives and mobilize
          volunteers effectively.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((feature, idx) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.25, delay: idx * 0.06 }}
              className="flex h-full flex-col rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-[#22352A] dark:bg-[#111C16]"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-[#14532D] dark:bg-emerald-950/60 dark:text-emerald-400">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-[#111827] dark:text-white">
                {feature.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4B5563] dark:text-gray-400">
                {feature.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
