"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ease, timing } from "@/lib/motion";
import Link from "next/link";

const heroStagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 6 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: timing.normal,
      ease: ease.out,
    },
  },
};

export function Hero() {
  return (
    <section className="px-6 pt-32 pb-24 lg:px-8 lg:pt-48 lg:pb-32">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={heroStagger}
        className="mx-auto max-w-6xl"
      >
        <motion.p
          variants={heroItem}
          className="mb-6 text-xs uppercase tracking-widest text-muted-foreground"
        >
          Solo developer studio
        </motion.p>

        <motion.h1
          variants={heroItem}
          className="max-w-3xl text-balance text-5xl text-[clamp(3rem,10vw,8rem)] font-light leading-[1.1] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
        >
          Tools for
          <br />
          forward motion.
        </motion.h1>

        <motion.p
          variants={heroItem}
          className="mt-8 max-w-md text-base font-light leading-relaxed text-muted-foreground"
        >
          Building independent software with intention. Each tool designed to
          serve a singular purpose, exceptionally well.
        </motion.p>

        <motion.div variants={heroItem}>
          <Link
            href="#products"
            className="mt-10 inline-flex items-center gap-2 px-10 py-4 border border-stone-200 text-sm uppercase tracking-widest font-light hover:bg-stone-900 hover:text-stone-50 hover:border-stone-900 transition-all duration-500"
          >
            <span>Explore the monolith</span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: timing.slow, ease: ease.out, delay: 0.6 }}
          className="mt-20 lg:mt-28"
        >
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-MbQtDBn03ivRXeqXZTJyIko5kdnZVh.png"
            alt="Abstract geometric composition"
            width={1200}
            height={600}
            className="w-full h-118.75 object-cover grayscale opacity-80 mix-blend-multiply"
            loading="eager"
            priority
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
