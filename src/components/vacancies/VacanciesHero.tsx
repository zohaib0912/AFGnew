"use client";

import Image from "next/image";
import { motion, type Variants } from "motion/react";
import { FloatingShapes, FloatingGrid } from "@/components/motion/FloatingShapes";
import { vacanciesPage } from "@/data/pages";
import { Briefcase, MapPin, Users } from "lucide-react";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

const stats = [
  { icon: Briefcase, label: "2", sub: "Open Roles" },
  { icon: MapPin, label: "UK", sub: "Based" },
  { icon: Users, label: "AFG", sub: "Join Us" },
];

export function VacanciesHero() {
  return (
    <section className="relative overflow-hidden bg-primary pb-16 pt-40 sm:pb-20 sm:pt-44 lg:pt-48">
      <div className="absolute inset-0 bg-brand-gradient-dark opacity-95" />
      <FloatingGrid />
      <FloatingShapes />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div variants={container} initial="hidden" animate="visible">
            <motion.div variants={fadeUp} className="mb-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-semibold uppercase tracking-widest text-accent-light backdrop-blur-sm">
                <motion.span
                  className="h-2 w-2 rounded-full bg-accent-light"
                  animate={{ opacity: [1, 0.3, 1], scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                Careers at Allied Force Group
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              {vacanciesPage.title}
            </motion.h1>

            <motion.p variants={fadeUp} className="mt-6 text-lg leading-relaxed text-white/80">
              {vacanciesPage.description}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.sub}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm"
                >
                  <stat.icon className="h-5 w-5 text-accent-light" />
                  <div>
                    <p className="font-bold text-white">{stat.label}</p>
                    <p className="text-xs text-white/60">{stat.sub}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-3 rounded-3xl bg-brand-gradient opacity-40 blur-2xl" />
            <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
              <div className="relative aspect-[4/3] sm:aspect-[5/4]">
                <Image
                  src="/images/Home/our-commitment.webp"
                  alt="Allied Force Group team supporting client sites"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="absolute -bottom-5 -left-4 rounded-xl border border-white/10 bg-white/95 px-5 py-3 shadow-lg backdrop-blur-sm sm:-left-8"
            >
              <p className="text-2xl font-bold text-brand-gradient">Hiring</p>
              <p className="text-xs font-medium text-muted">Now open</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-brand-gradient" />
    </section>
  );
}
