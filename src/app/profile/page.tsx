"use client";

import * as React from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarCheck, FolderKanban, Mail, Save, User } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { updateUser, useSession } from "@/lib/auth-client";
import { profileFormSchema, type ProfileFormValues } from "@/schemas/profile";
import { getMyProfile, updateMyProfile } from "@/services/users";
import { getMyCreatedEvents, getMyJoinedEvents } from "@/services/events";
import type { UserProfile } from "@/types";
import { ProtectedRoute } from "@/components/shared/protected-route";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProfilePage() {
  const { data: session } = useSession();
  const [profile, setProfile] = React.useState<UserProfile | null>(null);
  const [joinedCount, setJoinedCount] = React.useState(0);
  const [createdCount, setCreatedCount] = React.useState(0);
  const [loading, setLoading] = React.useState(true);

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      name: "",
      photoURL: "",
    },
  });

  const watchedName = useWatch({ control, name: "name" });
  const watchedPhoto = useWatch({ control, name: "photoURL" });

  React.useEffect(() => {
    let active = true;

    async function loadProfile() {
      try {
        const [profileData, joinedData, createdData] = await Promise.all([
          getMyProfile().catch(() => null),
          getMyJoinedEvents().catch(() => []),
          getMyCreatedEvents().catch(() => []),
        ]);

        if (!active) return;

        if (profileData) {
          setProfile(profileData);
          reset({
            name: profileData.name || session?.user?.name || "",
            photoURL: profileData.photoURL || session?.user?.image || "",
          });
        } else if (session?.user) {
          reset({
            name: session.user.name || "",
            photoURL: session.user.image || "",
          });
        }

        setJoinedCount(
          profileData?.stats?.joinedEventsCount ?? joinedData.length
        );
        setCreatedCount(
          profileData?.stats?.createdEventsCount ?? createdData.length
        );
      } finally {
        if (active) setLoading(false);
      }
    }

    if (session?.user) {
      void loadProfile();
    }

    return () => {
      active = false;
    };
  }, [session, reset]);

  const onSubmit = async (values: ProfileFormValues) => {
    try {
      const updated = await updateMyProfile(values);
      setProfile((prev) => ({ ...updated, stats: prev?.stats }));
      await updateUser({
        name: values.name.trim(),
        image: values.photoURL.trim() || undefined,
      }).catch(() => undefined);
      toast.success("Profile updated successfully!");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to update profile."
      );
    }
  };

  const displayName =
    watchedName || profile?.name || session?.user?.name || "Volunteer";
  const avatarSrc =
    watchedPhoto || profile?.photoURL || session?.user?.image || "";
  const email = profile?.email || session?.user?.email || "";

  return (
    <ProtectedRoute>
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            Account Settings
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl dark:text-white">
            My Profile
          </h1>
          <p className="mt-2 text-sm text-[#4B5563] sm:text-base dark:text-gray-400">
            Manage your volunteer identity and view your community impact stats.
          </p>
        </div>

        {loading ? (
          <div className="grid gap-6 md:grid-cols-3">
            <Skeleton className="h-64 w-full rounded-2xl" />
            <Skeleton className="h-64 w-full rounded-2xl md:col-span-2" />
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="grid gap-6 md:grid-cols-3"
          >
            {/* Left Summary Card */}
            <div className="space-y-6">
              <div className="flex flex-col items-center rounded-2xl border border-[#E5E7EB] bg-white p-6 text-center shadow-sm dark:border-[#22352A] dark:bg-[#111C16]">
                {avatarSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={avatarSrc}
                    alt={displayName}
                    className="h-24 w-24 rounded-full border-2 border-emerald-500/40 object-cover"
                  />
                ) : (
                  <span className="flex h-24 w-24 items-center justify-center rounded-full bg-[#14532D] text-2xl font-extrabold text-white dark:bg-emerald-500 dark:text-emerald-950">
                    {displayName.charAt(0).toUpperCase()}
                  </span>
                )}

                <h2 className="mt-4 text-lg font-bold text-[#111827] dark:text-white">
                  {displayName}
                </h2>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-[#4B5563] dark:text-gray-400">
                  <Mail className="h-3.5 w-3.5" />
                  {email}
                </p>

                <div className="mt-6 grid w-full grid-cols-2 gap-3 border-t border-[#E5E7EB] pt-5 dark:border-[#22352A]">
                  <div className="rounded-xl bg-[#F2F4F1] p-3 dark:bg-[#18271F]">
                    <CalendarCheck className="mx-auto h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <p className="mt-1 text-xl font-extrabold text-[#111827] dark:text-white">
                      {joinedCount}
                    </p>
                    <p className="text-[11px] font-medium text-[#4B5563] dark:text-gray-400">
                      Joined Events
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F2F4F1] p-3 dark:bg-[#18271F]">
                    <FolderKanban className="mx-auto h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <p className="mt-1 text-xl font-extrabold text-[#111827] dark:text-white">
                      {createdCount}
                    </p>
                    <p className="text-[11px] font-medium text-[#4B5563] dark:text-gray-400">
                      Created Events
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Edit Form */}
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm sm:p-8 md:col-span-2 dark:border-[#22352A] dark:bg-[#111C16]">
              <div className="mb-6 flex items-center gap-2.5 border-b border-[#E5E7EB] pb-4 dark:border-[#22352A]">
                <User className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                <h2 className="text-lg font-bold text-[#111827] dark:text-white">
                  Edit Profile Details
                </h2>
              </div>

              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-5"
                noValidate
              >
                <Input
                  label="Display Name"
                  placeholder="Your full name"
                  error={errors.name?.message}
                  {...register("name")}
                />

                <Input
                  label="Email Address"
                  value={email}
                  disabled
                  hint="Email is linked to your sign-in account"
                />

                <Input
                  label="Profile Photo URL"
                  type="url"
                  placeholder="https://images.unsplash.com/photo-..."
                  error={errors.photoURL?.message}
                  {...register("photoURL")}
                />

                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    isLoading={isSubmitting}
                  >
                    <Save className="h-4 w-4" />
                    Save Changes
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </div>
    </ProtectedRoute>
  );
}
