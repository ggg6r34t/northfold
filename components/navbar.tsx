"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ease, timing } from "@/lib/motion";
import Image from "next/image";
import Link from "next/link";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: timing.slow, ease: ease.out, delay: 0.1 }}
      className={`fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm ${scrolled ? "" : "border-b border-stone-900/6 dark:border-white/8"}`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 lg:px-8">
        <Link
          href="/"
          className="text-xl font-bold tracking-tighter text-stone-900 dark:text-stone-100 flex items-center gap-2"
        >
          <Image
            src="/northfold-icon.png"
            alt="Northfold logo"
            width={24}
            height={24}
            className="w-7 h-7"
            priority
          />
          Northfold
        </Link>

        <div className="flex items-center gap-8">
          <Link
            href="/#products"
            className="text-sm text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors duration-500"
          >
            Products
          </Link>
          <Link
            href="/#philosophy"
            className="text-sm text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors duration-500"
          >
            About
          </Link>
        </div>
      </nav>
    </motion.header>
  );
}
