"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  CalendarCheck,
  CalendarPlus,
  ChevronDown,
  FolderKanban,
  HeartHandshake,
  LogIn,
  LogOut,
  Menu,
  User,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import { signOut, useSession } from "@/lib/auth-client";
import { clearBackendTokenCache } from "@/services/api";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [dropdownOpen, setDropdownOpen] = React.useState(false);
  const [loggingOut, setLoggingOut] = React.useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  const closeMenus = () => {
    setMobileOpen(false);
    setDropdownOpen(false);
  };

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const user = session?.user;
  const displayName = user?.name || user?.email?.split("@")[0] || "Volunteer";
  const avatarUrl = user?.image;

  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      clearBackendTokenCache();
      await signOut();
      toast.success("Signed out successfully");
      setDropdownOpen(false);
      setMobileOpen(false);
      router.push("/");
      router.refresh();
    } catch {
      toast.error("Failed to sign out. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  };

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/events", label: "Upcoming Events" },
  ];

  const userMenuLinks = [
    { href: "/create-event", label: "Create Event", icon: CalendarPlus },
    { href: "/manage-events", label: "Manage Events", icon: FolderKanban },
    { href: "/joined-events", label: "Joined Events", icon: CalendarCheck },
    { href: "/profile", label: "My Profile", icon: User },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E5E7EB]/80 bg-[#FAF9F6]/90 backdrop-blur-md dark:border-[#22352A]/80 dark:bg-[#0B120E]/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#14532D] text-white shadow-sm transition-transform duration-200 group-hover:scale-105 dark:bg-emerald-500 dark:text-emerald-950">
            <HeartHandshake className="h-5 w-5" />
          </span>
          <div className="flex flex-col">
            <span className="text-lg font-extrabold tracking-tight text-[#14532D] dark:text-emerald-400">
              Kindora
            </span>
            <span className="hidden text-[10px] font-medium tracking-wide text-[#4B5563] sm:block dark:text-gray-400">
              Together We Make a Difference
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-xl px-4 py-2 text-sm font-semibold transition-colors",
                  isActive
                    ? "bg-emerald-50 text-[#14532D] dark:bg-emerald-950/60 dark:text-emerald-300"
                    : "text-[#4B5563] hover:bg-[#F2F4F1] hover:text-[#111827] dark:text-gray-300 dark:hover:bg-[#18271F] dark:hover:text-white"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="hidden items-center gap-2.5 md:flex">
          <ThemeToggle />

          {isPending ? (
            <div className="h-10 w-28 animate-pulse rounded-xl bg-gray-200 dark:bg-[#18271F]" />
          ) : user ? (
            <div className="flex items-center gap-2" ref={dropdownRef}>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setDropdownOpen((prev) => !prev)}
                  title={displayName}
                  aria-expanded={dropdownOpen}
                  aria-haspopup="menu"
                  className="group relative flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white p-1 pr-2.5 transition-all hover:border-emerald-500/50 dark:border-[#22352A] dark:bg-[#111C16] cursor-pointer"
                >
                  {avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={avatarUrl}
                      alt={displayName}
                      className="h-8 w-8 rounded-full object-cover"
                    />
                  ) : (
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#14532D] text-xs font-bold text-white dark:bg-emerald-500 dark:text-emerald-950">
                      {displayName.charAt(0).toUpperCase()}
                    </span>
                  )}
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 text-[#4B5563] transition-transform duration-200 dark:text-gray-400",
                      dropdownOpen && "rotate-180"
                    )}
                  />
                  {/* Hover tooltip for display name */}
                  <span className="pointer-events-none absolute -bottom-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#111827] px-2.5 py-1 text-xs font-medium text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100 dark:bg-emerald-950 dark:text-emerald-100">
                    {displayName}
                  </span>
                </button>

                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      role="menu"
                      className="absolute right-0 mt-2 w-60 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white p-1.5 shadow-xl dark:border-[#22352A] dark:bg-[#111C16]"
                    >
                      <div className="border-b border-[#E5E7EB] px-3 py-2.5 dark:border-[#22352A]">
                        <p className="truncate text-sm font-bold text-[#111827] dark:text-gray-100">
                          {displayName}
                        </p>
                        <p className="truncate text-xs text-[#4B5563] dark:text-gray-400">
                          {user.email}
                        </p>
                      </div>
                      <div className="py-1">
                        {userMenuLinks.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={closeMenus}
                              role="menuitem"
                              className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-[#111827] transition-colors hover:bg-emerald-50 hover:text-[#14532D] dark:text-gray-200 dark:hover:bg-[#18271F] dark:hover:text-emerald-300"
                            >
                              <Icon className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                              {item.label}
                            </Link>
                          );
                        })}
                      </div>
                      <div className="border-t border-[#E5E7EB] pt-1 dark:border-[#22352A]">
                        <button
                          type="button"
                          onClick={handleLogout}
                          disabled={loggingOut}
                          role="menuitem"
                          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40 cursor-pointer"
                        >
                          <LogOut className="h-4 w-4" />
                          {loggingOut ? "Signing out..." : "Logout"}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                isLoading={loggingOut}
                className="hidden lg:inline-flex"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </div>
          ) : (
            <Link href="/login">
              <Button variant="primary" size="sm">
                <LogIn className="h-4 w-4" />
                Login
              </Button>
            </Link>
          )}
        </div>

        {/* Mobile Menu Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-[#111827] dark:border-[#22352A] dark:bg-[#111C16] dark:text-gray-100 cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[#E5E7EB] bg-white md:hidden dark:border-[#22352A] dark:bg-[#111C16]"
          >
            <div className="space-y-1 px-4 py-4">
              {navLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMenus}
                    className={cn(
                      "block rounded-xl px-3.5 py-2.5 text-sm font-semibold",
                      isActive
                        ? "bg-emerald-50 text-[#14532D] dark:bg-emerald-950/60 dark:text-emerald-300"
                        : "text-[#4B5563] hover:bg-[#F2F4F1] dark:text-gray-300 dark:hover:bg-[#18271F]"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}

              {user ? (
                <div className="mt-3 border-t border-[#E5E7EB] pt-3 dark:border-[#22352A]">
                  <div className="mb-2 flex items-center gap-3 px-3 py-1.5">
                    {avatarUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={avatarUrl}
                        alt={displayName}
                        className="h-9 w-9 rounded-full object-cover"
                      />
                    ) : (
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#14532D] text-sm font-bold text-white dark:bg-emerald-500 dark:text-emerald-950">
                        {displayName.charAt(0).toUpperCase()}
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#111827] dark:text-gray-100">
                        {displayName}
                      </p>
                      <p className="truncate text-xs text-[#4B5563] dark:text-gray-400">
                        {user.email}
                      </p>
                    </div>
                  </div>
                  {userMenuLinks.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={closeMenus}
                        className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#111827] hover:bg-emerald-50 dark:text-gray-200 dark:hover:bg-[#18271F]"
                      >
                        <Icon className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                        {item.label}
                      </Link>
                    );
                  })}
                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={loggingOut}
                    className="mt-2 flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40 cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" />
                    {loggingOut ? "Signing out..." : "Logout"}
                  </button>
                </div>
              ) : (
                <div className="mt-3 border-t border-[#E5E7EB] pt-3 dark:border-[#22352A]">
                  <Link href="/login" className="block">
                    <Button variant="primary" className="w-full">
                      <LogIn className="h-4 w-4" />
                      Login
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
