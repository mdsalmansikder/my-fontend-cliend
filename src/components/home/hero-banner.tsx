"use client";

import Link from "next/link";
import { ArrowRight, CalendarPlus, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function HeroBanner() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#0D2E1B] text-white">
      {/* Background Photography */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-35"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1920&q=80')",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0B2415]/95 via-[#14532D]/85 to-[#0D2E1B]/75"
        aria-hidden="true"
      />
      <motion.div
        initial={false}
        animate={
          reduceMotion
            ? undefined
            : { x: [0, -14, 0], y: [0, 18, 0], scale: [0.96, 1.06, 0.96] }
        }
        transition={{ duration: 22, ease: "easeInOut", repeat: Infinity }}
        className="pointer-events-none absolute -right-24 -top-20 z-0 h-80 w-80 rounded-full bg-emerald-300/20 blur-3xl sm:h-[28rem] sm:w-[28rem]"
        aria-hidden="true"
      />
      <motion.div
        initial={false}
        animate={
          reduceMotion
            ? undefined
            : { x: [0, 14, 0], y: [0, -16, 0], scale: [1.04, 0.95, 1.04] }
        }
        transition={{ duration: 28, ease: "easeInOut", repeat: Infinity }}
        className="pointer-events-none absolute -bottom-28 left-[36%] z-0 h-72 w-72 rounded-full bg-emerald-400/15 blur-3xl sm:h-96 sm:w-96"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-emerald-200 backdrop-blur-xs">
            <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
            Kindora — Together We Make a Difference
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Small Actions. Big Changes. Stronger Communities.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-emerald-50/90 sm:text-lg">
            Discover local volunteering opportunities and become part of
            something meaningful.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <Link href="/events">
              <Button
                variant="accent"
                size="lg"
                className="w-full sm:w-auto bg-emerald-500 text-emerald-950 hover:bg-emerald-400"
              >
                Explore Events
                <ArrowRight className="h-4.5 w-4.5" />
              </Button>
            </Link>
            <Link href="/create-event">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto border-white/30 bg-white/10 text-white hover:bg-white/20 dark:border-white/30 dark:text-white dark:hover:bg-white/20"
              >
                <CalendarPlus className="h-4.5 w-4.5" />
                Create an Event
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
