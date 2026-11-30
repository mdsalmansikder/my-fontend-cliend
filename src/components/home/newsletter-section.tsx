"use client";

import * as React from "react";
import { Mail, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function NewsletterSection() {
  const [email, setEmail] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    toast.success("Thank you for subscribing to Kindora updates!");
    setEmail("");
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-[#14532D] px-6 py-12 text-white shadow-lg sm:px-12 sm:py-16 dark:bg-[#112A1B] dark:border dark:border-[#22352A]">
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-emerald-400/15 blur-2xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-emerald-300/10 blur-2xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-2xl text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-emerald-300">
            <Mail className="h-6 w-6" />
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Stay connected with local impact
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-emerald-100/90 sm:text-base">
            Receive a weekly digest of upcoming volunteer drives, community
            stories, and ways to lend a hand near you.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center"
            noValidate
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              aria-label="Email address for newsletter"
              className="h-12 w-full rounded-xl border border-white/20 bg-white/10 px-4 text-sm text-white placeholder:text-emerald-100/70 focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-300/30 sm:max-w-sm"
            />
            <Button
              type="submit"
              variant="accent"
              size="lg"
              className="h-12 shrink-0 bg-emerald-400 text-emerald-950 hover:bg-emerald-300"
            >
              Subscribe
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
