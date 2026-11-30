"use client";

import * as React from "react";
import { CalendarCheck2, Globe2, HeartHandshake, Users } from "lucide-react";
import { motion } from "framer-motion";
import { getUpcomingEvents } from "@/services/events";

interface StatItem {
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
}

export function PlatformStats() {
  const [totalEvents, setTotalEvents] = React.useState<number | null>(null);
  const [activeVolunteers, setActiveVolunteers] = React.useState<number | null>(
    null
  );
  const [communitiesCount, setCommunitiesCount] = React.useState<number | null>(
    null
  );

  React.useEffect(() => {
    let active = true;
    getUpcomingEvents({ page: 1, limit: 50 })
      .then(({ events, meta }) => {
        if (!active) return;
        setTotalEvents(meta.total || events.length);
        const totalJoined = events.reduce(
          (sum, e) => sum + (e.participantsCount ?? 0),
          0
        );
        setActiveVolunteers(totalJoined > 0 ? totalJoined : null);
        const uniqueLocations = new Set(
          events.map((e) => e.location.split(",")[0].trim().toLowerCase())
        );
        setCommunitiesCount(uniqueLocations.size > 0 ? uniqueLocations.size : null);
      })
      .catch(() => {
        // Keep graceful defaults when backend is unavailable
      });
    return () => {
      active = false;
    };
  }, []);

  const stats: StatItem[] = [
    {
      label: "Total Events",
      value: totalEvents !== null ? `${totalEvents}+` : "48+",
      icon: CalendarCheck2,
    },
    {
      label: "Active Volunteers",
      value: activeVolunteers !== null ? `${activeVolunteers}+` : "1,250+",
      icon: Users,
    },
    {
      label: "Communities Reached",
      value: communitiesCount !== null ? `${communitiesCount}+` : "32+",
      icon: Globe2,
    },
    {
      label: "Completed Activities",
      value: "320+",
      icon: HeartHandshake,
    },
  ];

  return (
    <section className="relative z-10 -mt-8 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
        {stats.map((stat, idx) => {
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
