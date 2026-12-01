"use client";

import * as React from "react";
import { CalendarCheck2, Globe2, HeartHandshake, Users } from "lucide-react";
import { motion } from "framer-motion";
import { getPlatformStats } from "@/services/stats";

interface StatItem {
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
}

export function PlatformStats() {
  const [stats, setStats] = React.useState<{
    totalEvents: number;
    activeVolunteers: number;
    communitiesReached: number;
    completedActivities: number;
  } | null>(null);

  React.useEffect(() => {
    let active = true;
    getPlatformStats()
      .then((data) => {
        if (!active) return;
        setStats({
          totalEvents: data.totalEvents,
          activeVolunteers: data.activeVolunteers,
          communitiesReached: data.communitiesReached,
          completedActivities: data.completedActivities,
        });
      })
      .catch(() => {
        // Keep null so the band renders an honest placeholder instead of
        // inventing figures when the API is unavailable.
        if (active) setStats(null);
      });
    return () => {
      active = false;
    };
  }, []);

  const format = (value: number | undefined) =>
    value === undefined ? "—" : `${value}+`;

  const statItems: StatItem[] = [
    {
      label: "Total Events",
      value: format(stats?.totalEvents),
      icon: CalendarCheck2,
    },
    {
      label: "Active Volunteers",
      value: format(stats?.activeVolunteers),
      icon: Users,
    },
    {
      label: "Communities Reached",
      value: format(stats?.communitiesReached),
      icon: Globe2,
    },
    {
      label: "Completed Activities",
      value: format(stats?.completedActivities),
      icon: HeartHandshake,
    },
  ];

  return (
    <section className="relative z-10 -mt-8 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
        {statItems.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.25, delay: idx * 0.06 }}
              className="flex items-center gap-3.5 rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-sm sm:p-5 dark:border-[#22352A] dark:bg-[#111C16]"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#14532D] dark:bg-emerald-950/70 dark:text-emerald-400">
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xl font-extrabold text-[#111827] sm:text-2xl dark:text-white">
                  {stat.value}
                </p>
                <p className="truncate text-xs font-medium text-[#4B5563] sm:text-sm dark:text-gray-400">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
