import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-[#14532D] dark:bg-emerald-950/60 dark:text-emerald-400">
        <Compass className="h-8 w-8" />
      </div>
      <p className="text-sm font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
        404 — Page Not Found
      </p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl dark:text-white">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-[#4B5563] dark:text-gray-400">
        The event or page you are looking for may have moved or no longer
        exists. Let&apos;s get you back to discovering community initiatives.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link href="/">
          <Button variant="primary">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Button>
        </Link>
        <Link href="/events">
          <Button variant="outline">Browse Upcoming Events</Button>
        </Link>
      </div>
    </div>
  );
}
