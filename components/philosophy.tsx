"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  fadeUp,
  fadeIn,
  staggerContainer,
  viewportOnce,
  timing,
  ease,
} from "@/lib/motion";

export function Philosophy() {
  return (
    <section id="philosophy" className="px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.h2
            variants={fadeUp}
            className="text-balance text-3xl font-light leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            Integrity in Engineering.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-8 text-lg md:text-xl font-light leading-relaxed text-muted-foreground"
          >
            Software should not be disposable. Northfold approaches development
            as a craft, treating code as a material that must withstand the
            tension of time and the weight of scale. No fluff, no trends, just
            tools that work with silent authority.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeIn}
          className="mt-20 lg:mt-28"
        >
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-5bjlZeQl9XD9oj3LRPVPNh4ny36SAT.png"
            alt="Spiral staircase architectural detail"
            width={1200}
            height={600}
            className="w-full h-92.5 object-cover grayscale opacity-90 contrast-125"
            loading="eager"
          />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.08,
                delayChildren: 0.05,
              },
            },
          }}
          className="mt-20 grid grid-cols-12 gap-8"
        >
          <motion.div
            variants={fadeUp}
            className="col-span-12 md:col-start-2 md:col-span-4"
          >
            <p className="mb-4 text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">
              The Studio
            </p>
            <p className="max-w-sm font-light leading-relaxed text-muted-foreground">
              Northfold is the personal practice of a single architect of scale.
              By maintaining a solo structure, every line written is
              intentional, every decision is considered, and every tool
              maintains a unified vision.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="col-span-12 md:col-start-8 md:col-span-4"
          >
            <p className="mb-4 text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">
              The Philosophy
            </p>
            <p className="max-w-sm font-light leading-relaxed text-muted-foreground">
              We prioritize structural clarity over decorative features. Our
              tools are designed to integrate into the workflow, contributing
              only when they are needed to propel the user forward.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
