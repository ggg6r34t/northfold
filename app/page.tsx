import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Products } from "@/components/products"
import { Philosophy } from "@/components/philosophy"
import { Footer } from "@/components/footer"
import { LayoutRails } from "@/components/layout-rails"

export default function Home() {
  return (
    <>
      <LayoutRails />
      <main className="relative z-10 min-h-screen">
        <Navbar />
        <Hero />
        <Products />
        <Philosophy />
        <Footer />
      </main>
    </>
  )
}
