"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, HeartHandshake, UserPlus } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { signUp, useSession } from "@/lib/auth-client";
import { getSafeRedirectPath } from "@/lib/utils";
import { registerSchema, type RegisterFormValues } from "@/schemas/auth";
import { clearBackendTokenCache } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function RegisterFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = getSafeRedirectPath(searchParams.get("redirect"));
  const { data: session, isPending: sessionLoading } = useSession();

  const [showPassword, setShowPassword] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      photoURL: "",
      password: "",
    },
  });

  React.useEffect(() => {
    if (!sessionLoading && session?.user) {
      router.replace(redirectTo);
    }
  }, [sessionLoading, session, redirectTo, router]);

  const onSubmit = async (values: RegisterFormValues) => {
    try {
      clearBackendTokenCache();
      const { error } = await signUp.email({
        name: values.name,
        email: values.email,
        password: values.password,
        image: values.photoURL,
      });

      if (error) {
        toast.error(error.message || "Could not create account. Please try again.");
        return;
      }

      toast.success("Account created! Welcome to Kindora.");
      router.push(redirectTo);
      router.refresh();
    } catch {
      toast.error("Registration failed. Please try again.");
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
            Join Kindora
          </h1>
          <p className="mt-1 text-sm text-[#4B5563] dark:text-gray-400">
            Create your volunteer profile and start making an impact
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <Input
            label="Full Name"
            type="text"
            placeholder="Amina Rahman"
            autoComplete="name"
            error={errors.name?.message}
            {...register("name")}
          />

          <Input
            label="Email Address"
            type="email"
            placeholder="amina@example.com"
            autoComplete="email"
            error={errors.email?.message}
            {...register("email")}
          />

          <Input
            label="Photo URL"
            type="url"
            placeholder="https://images.unsplash.com/photo-..."
            hint="Link to your profile picture (http:// or https://)"
            error={errors.photoURL?.message}
            {...register("photoURL")}
          />

          <div className="relative">
            <Input
              label="Password"
              type={showPassword ? "text" : "password"}
              placeholder="Min 6 chars, upper & lowercase"
              autoComplete="new-password"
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
          >
            <UserPlus className="h-4 w-4" />
            Create Account
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-[#4B5563] dark:text-gray-400">
          Already have an account?{" "}
          <Link
            href={
              redirectTo && redirectTo !== "/"
                ? `/login?redirect=${encodeURIComponent(redirectTo)}`
                : "/login"
            }
            className="font-semibold text-[#14532D] hover:underline dark:text-emerald-400"
          >
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <React.Suspense
      fallback={
        <div className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-md items-center justify-center px-4">
          <div className="h-[460px] w-full animate-pulse rounded-2xl bg-gray-200 dark:bg-[#18271F]" />
        </div>
      }
    >
      <RegisterFormContent />
    </React.Suspense>
  );
}
