"use client";

import { motion } from "framer-motion";
import { Compass, HandHeart, Users } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Discover an Event.",
    description:
      "Browse upcoming social development initiatives by category, date, or neighborhood.",
    icon: Compass,
  },
  {
    step: "02",
    title: "Join the Community.",
    description:
      "Sign up in seconds, reserve your volunteer spot, and connect with event organizers.",
    icon: Users,
  },
  {
    step: "03",
    title: "Make a Difference.",
    description:
      "Show up, collaborate with fellow volunteers, and create measurable local impact.",
    icon: HandHeart,
  },
];

export function HowItWorks() {
  return (
    <section className="bg-[#F2F4F1]/70 py-16 sm:py-20 dark:bg-[#0E1812]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            Simple Process
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl dark:text-white">
            How It Works
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:text-base dark:text-gray-400">
            Three straightforward steps to turn good intentions into meaningful
            community action.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.25, delay: idx * 0.08 }}
                className="relative flex flex-col rounded-2xl border border-[#E5E7EB] bg-white p-7 shadow-sm dark:border-[#22352A] dark:bg-[#111C16]"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#14532D] text-white dark:bg-emerald-500 dark:text-emerald-950">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="text-3xl font-extrabold text-emerald-600/20 dark:text-emerald-400/20">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#111827] dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563] dark:text-gray-400">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
