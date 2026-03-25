"use client";

import { motion } from "framer-motion";
import { BsFillBoxFill } from "react-icons/bs";
import { RiCompassesFill } from "react-icons/ri";
import { fadeIn, viewportOnce } from "@/lib/motion";
import Link from "next/link";
import Image from "next/image";

const navigation = {
  main: [
    { name: "Products", href: "/#products" },
    { name: "Studio", href: "/#philosophy" },
    { name: "Journal", href: "/#journal" },
  ],
  connect: [
    { name: "Contact", href: "#" },
    { name: "Twitter", href: "#" },
    { name: "GitHub", href: "#" },
  ],
};

export function Footer() {
  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeIn}
      className="border-t border-stone-900/6 dark:border-white/8 px-6 py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4 lg:gap-8">
          <div className="lg:col-span-2">
            <p className="text-lg font-bold tracking-tighter text-stone-900 dark:text-stone-100 flex items-center gap-2">
              <Image
                src="/northfold-icon.png"
                alt="Northfold logo"
                width={24}
                height={24}
                className="w-7 h-7"
                priority
              />
              Northfold
            </p>
            <p className="mt-4 text-xs uppercase tracking-[0.15em] text-stone-400 max-w-xs">
              Built by Northfold. A commitment to material integrity in
              software.
            </p>
          </div>

          <div>
            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.15em] text-stone-900 dark:text-stone-100">
              Navigation
            </p>
            <ul className="space-y-3">
              {navigation.main.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-xs uppercase tracking-[0.15em] text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors duration-500"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.15em] text-stone-900 dark:text-stone-100">
              Connect
            </p>
            <ul className="space-y-3">
              {navigation.connect.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-xs uppercase tracking-[0.15em] text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors duration-500"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 pt-8 lg:flex-row lg:items-center">
          <p className="text-[10px] uppercase tracking-[0.15em] text-stone-400/60">
            © {new Date().getFullYear()} Northfold Studio
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="#"
              className="text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors duration-500"
              title="Architecture"
            >
              <RiCompassesFill className="w-5 h-5" />
            </Link>
            <Link
              href="#"
              className="text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors duration-500"
              title="Deployed code"
            >
              <BsFillBoxFill className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
