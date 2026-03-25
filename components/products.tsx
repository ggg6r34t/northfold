"use client"

import { motion } from "framer-motion"
import { fadeUp, staggerContainer, viewportOnce, timing, ease } from "@/lib/motion"

const products = [
  {
    number: "01",
    category: "Mobile",
    name: "Movrr",
    description: "A kinetic tracking engine for high-performance athletes who demand structural data integrity.",
  },
  {
    number: "02",
    category: "Interface",
    name: "Tivio",
    description: "Minimal interaction OS. Interaction layers that liberate focus from the digital long game.",
  },
  {
    number: "03",
    category: "Coordination",
    name: "MatchDay",
    description: "Real-time logistics for complex team environments. Built for data-density operations.",
  },
  {
    number: "04",
    category: "Archival",
    name: "The Conservatory",
    description: "A long-term storage vault for high-resolution creative assets and research materials.",
  },
]

const productItem = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: timing.normal,
      ease: ease.out,
    },
  },
}

export function Products() {
  return (
    <section id="products" className="px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between"
        >
          <motion.h2
            variants={fadeUp}
            className="text-2xl font-medium tracking-tight text-foreground"
          >
            Portfolio
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="max-w-sm font-light leading-relaxed text-muted-foreground lg:text-right"
          >
            A selection of structural primitives designed to enhance human function.
            Each tool is built with a singular focus on reliability and seamless permanence.
          </motion.p>
        </motion.div>

        <div className="mt-16 lg:mt-24">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.1,
                  delayChildren: 0.1,
                },
              },
            }}
            className="grid grid-cols-1 gap-px bg-border md:grid-cols-2"
          >
            {products.map((product) => (
              <motion.article
                key={product.name}
                variants={productItem}
                className="group bg-background p-8 lg:p-12"
              >
                <div className="mb-8 flex items-center gap-3 text-xs uppercase tracking-widest text-muted-foreground">
                  <span>{product.number}</span>
                  <span className="h-px w-4 bg-border transition-all duration-500 group-hover:w-8 group-hover:bg-stone-400" />
                  <span>{product.category}</span>
                </div>

                <h3 className="mb-4 text-xl font-medium tracking-tight text-foreground">
                  {product.name}
                </h3>

                <p className="max-w-xs font-light leading-relaxed text-muted-foreground">
                  {product.description}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
