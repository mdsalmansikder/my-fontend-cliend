import Link from "next/link";
import { HeartHandshake, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[#E5E7EB] bg-white dark:border-[#22352A] dark:bg-[#0E1812]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#14532D] text-white dark:bg-emerald-500 dark:text-emerald-950">
                <HeartHandshake className="h-5 w-5" />
              </span>
              <span className="text-lg font-extrabold text-[#14532D] dark:text-emerald-400">
                Kindora
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#4B5563] dark:text-gray-400">
              Together We Make a Difference. Connecting local volunteers and
              communities to organize impactful social development initiatives.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#111827] dark:text-gray-100">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4B5563] dark:text-gray-400">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-[#14532D] dark:hover:text-emerald-400"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/events"
                  className="transition-colors hover:text-[#14532D] dark:hover:text-emerald-400"
                >
                  Upcoming Events
                </Link>
              </li>
              <li>
                <Link
                  href="/create-event"
                  className="transition-colors hover:text-[#14532D] dark:hover:text-emerald-400"
                >
                  Create an Event
                </Link>
              </li>
              <li>
                <Link
                  href="/joined-events"
                  className="transition-colors hover:text-[#14532D] dark:hover:text-emerald-400"
                >
                  Joined Events
                </Link>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#111827] dark:text-gray-100">
              Community
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4B5563] dark:text-gray-400">
              <li>
                <Link
                  href="/manage-events"
                  className="transition-colors hover:text-[#14532D] dark:hover:text-emerald-400"
                >
                  Manage Events
                </Link>
              </li>
              <li>
                <Link
                  href="/profile"
                  className="transition-colors hover:text-[#14532D] dark:hover:text-emerald-400"
                >
                  My Profile
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="transition-colors hover:text-[#14532D] dark:hover:text-emerald-400"
                >
                  Sign In
                </Link>
              </li>
              <li>
                <Link
                  href="/register"
                  className="transition-colors hover:text-[#14532D] dark:hover:text-emerald-400"
                >
                  Join as Volunteer
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#111827] dark:text-gray-100">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#4B5563] dark:text-gray-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>Community Impact Hub, Dhanmondi, Dhaka</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>hello@kindora.org</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>+880 1700-000000</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#E5E7EB] pt-6 text-xs text-[#4B5563] sm:flex-row dark:border-[#22352A] dark:text-gray-400">
          <p>
            © {new Date().getFullYear()} Kindora — Together We Make a
            Difference. All rights reserved.
          </p>
          <p>Built for communities, powered by volunteers.</p>
        </div>
      </div>
    </footer>
  );
}
