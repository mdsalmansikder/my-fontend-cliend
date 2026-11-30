import { HeartHandshake } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <section
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="mx-auto flex min-h-[70vh] w-full max-w-7xl flex-col justify-center px-4 py-12 sm:px-6 lg:px-8"
    >
      <span className="sr-only">Loading Kindora content</span>

      <div className="mb-9 flex flex-col items-center text-center">
        <div className="relative mb-5 flex size-16 items-center justify-center">
          <span
            aria-hidden="true"
            className="kindora-loading-orbit absolute inset-0 rounded-full border-2 border-[#14532D]/20 border-t-[#14532D] dark:border-emerald-400/20 dark:border-t-emerald-400"
          />
          <span className="flex size-12 items-center justify-center rounded-full bg-emerald-100/80 text-[#14532D] shadow-sm dark:bg-emerald-400/10 dark:text-emerald-300">
            <HeartHandshake
              aria-hidden="true"
              className="kindora-loading-heart size-6"
            />
          </span>
        </div>

        <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#14532D] dark:text-emerald-300">
          Kindora
        </p>
        <h1 className="mt-2 text-xl font-bold text-[#111827] dark:text-white">
          Bringing your community together
        </h1>
        <p className="mt-2 text-sm text-[#4B5563] dark:text-gray-400">
          Getting your page ready...
        </p>
        <div
          aria-hidden="true"
          className="kindora-loading-progress mt-5 h-1 w-40 overflow-hidden rounded-full bg-emerald-900/10 dark:bg-white/10"
        />
      </div>

      <div
        aria-hidden="true"
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {Array.from({ length: 3 }, (_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl border border-[#E5E7EB]/80 bg-white/70 p-4 shadow-sm backdrop-blur-sm dark:border-[#22352A]/80 dark:bg-[#111C16]/70"
          >
            <Skeleton className="kindora-loading-skeleton h-40 w-full rounded-xl" />
            <div className="space-y-3 pt-5">
              <Skeleton className="kindora-loading-skeleton h-4 w-1/3" />
              <Skeleton className="kindora-loading-skeleton h-5 w-4/5" />
              <Skeleton className="kindora-loading-skeleton h-4 w-full" />
              <Skeleton className="kindora-loading-skeleton h-4 w-2/3" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
