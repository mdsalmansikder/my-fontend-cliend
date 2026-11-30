"use client";

import { motion } from "framer-motion";
import { SafeImage } from "@/components/shared/safe-image";

const GALLERY_ITEMS = [
  {
    title: "Winter Clothing Distribution",
    caption: "Warm coats and blankets shared with families in need.",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Tree Plantation",
    caption: "Restoring urban green cover one sapling at a time.",
    image:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Community Cleanup",
    caption: "Neighbors teaming up for cleaner parks and waterways.",
    image:
      "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Food Donation",
    caption: "Fresh meal packs prepared and delivered with care.",
    image:
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Blood Donation",
    caption: "Community-led drives supporting local hospitals.",
    image:
      "https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Volunteer Activities",
    caption: "Youth mentors and volunteers leading neighborhood workshops.",
    image:
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=900&q=80",
  },
];

export function CommunityGallery() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
          Impact in Action
        </p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl dark:text-white">
          Community Gallery
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:text-base dark:text-gray-400">
          Moments from real grassroots efforts led by Kindora volunteers across
          neighborhoods.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {GALLERY_ITEMS.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: idx * 0.05 }}
            className="group relative overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm dark:border-[#22352A] dark:bg-[#111C16]"
          >
            <div className="relative h-64 w-full overflow-hidden">
              <SafeImage
                src={item.image}
                alt={item.title}
                fallbackText={item.title}
                className="h-full w-full transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="mt-1 text-xs text-gray-200">{item.caption}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
