"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, HeartHandshake, LogIn } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { signIn, useSession } from "@/lib/auth-client";
import { getSafeRedirectPath } from "@/lib/utils";
import { loginSchema, type LoginFormValues } from "@/schemas/auth";
import { clearBackendTokenCache } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = getSafeRedirectPath(searchParams.get("redirect"));
  const { data: session, isPending: sessionLoading } = useSession();

  const [showPassword, setShowPassword] = React.useState(false);
  const [googleLoading, setGoogleLoading] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  React.useEffect(() => {
    if (!sessionLoading && session?.user) {
      router.replace(redirectTo);
    }
  }, [sessionLoading, session, redirectTo, router]);

  const onSubmit = async (values: LoginFormValues) => {
    try {
      clearBackendTokenCache();
      const { error } = await signIn.email({
        email: values.email,
        password: values.password,
      });

      if (error) {
        toast.error(error.message || "Invalid email or password");
        return;
      }

      toast.success("Welcome back to Kindora!");
      router.push(redirectTo);
      router.refresh();
    } catch {
      toast.error("Unable to sign in. Please try again.");
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setGoogleLoading(true);
      clearBackendTokenCache();
      const { error } = await signIn.social({
        provider: "google",
        callbackURL: redirectTo,
      });

      if (error) {
        toast.error(error.message || "Google sign-in is not configured or failed.");
        setGoogleLoading(false);
      }
    } catch {
      toast.error("Google sign-in failed. Please try again.");
      setGoogleLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-md items-center px-4 py-12 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="w-full rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm sm:p-8 dark:border-[#22352A] dark:bg-[#111C16]"
      >
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#14532D] text-white dark:bg-emerald-500 dark:text-emerald-950">
            <HeartHandshake className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-extrabold text-[#111827] dark:text-white">
            Welcome back
          </h1>
          <p className="mt-1 text-sm text-[#4B5563] dark:text-gray-400">
            Sign in to continue making an impact with Kindora
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={handleGoogleLogin}
          isLoading={googleLoading}
          disabled={isSubmitting}
        >
          <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
            />
          </svg>
          Continue with Google
        </Button>

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-[#E5E7EB] dark:bg-[#22352A]" />
          <span className="text-xs font-medium uppercase tracking-wider text-[#4B5563] dark:text-gray-400">
            or with email
          </span>
          <div className="h-px flex-1 bg-[#E5E7EB] dark:bg-[#22352A]" />
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <Input
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            error={errors.email?.message}
            {...register("email")}
          />

          <div className="relative">
            <Input
              label="Password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              autoComplete="current-password"
              error={errors.password?.message}
              className="pr-11"
              {...register("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-[34px] rounded-md p-1 text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200 cursor-pointer"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>

          <Button
            type="submit"
            variant="primary"
            className="w-full"
            isLoading={isSubmitting}
            disabled={googleLoading}
          >
            <LogIn className="h-4 w-4" />
            Sign In
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-[#4B5563] dark:text-gray-400">
          Don&apos;t have an account?{" "}
          <Link
            href={
              redirectTo && redirectTo !== "/"
                ? `/register?redirect=${encodeURIComponent(redirectTo)}`
                : "/register"
            }
            className="font-semibold text-[#14532D] hover:underline dark:text-emerald-400"
          >
            Create an account
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <React.Suspense
      fallback={
        <div className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-md items-center justify-center px-4">
          <div className="h-96 w-full animate-pulse rounded-2xl bg-gray-200 dark:bg-[#18271F]" />
        </div>
      }
    >
      <LoginFormContent />
    </React.Suspense>
  );
}
