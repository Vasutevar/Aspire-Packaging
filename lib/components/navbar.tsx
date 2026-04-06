"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
]

export default function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#F7F4EF]/90 backdrop-blur-xl border-b border-[#0D4F4F]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-11 h-11 bg-[#0D4F4F] flex items-center justify-center relative" style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}>
              <div className="w-4 h-4 bg-[#F7F4EF]" style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }} />
            </div>
            <div className="font-semibold text-xl tracking-tight text-[#0D4F4F]">
              ASPIRE <span className="font-light text-[#6B7280]">Packaging</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "relative py-2 text-[15px] font-normal transition-colors",
                    pathname === link.href
                      ? "text-[#0D4F4F]"
                      : "text-[#1A1A1A] hover:text-[#0D4F4F]"
                  )}
                >
                  {link.label}
                  <span
                    className={cn(
                      "absolute bottom-0 left-0 h-0.5 bg-[#D4A853] transition-all duration-300",
                      pathname === link.href ? "w-full" : "w-0"
                    )}
                  />
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <Link
            href="/contact"
            className="hidden md:inline-flex items-center px-6 py-2.5 rounded-full bg-[#0D4F4F] text-white font-medium text-sm border-2 border-[#0D4F4F] transition-all hover:bg-transparent hover:text-[#0D4F4F]"
          >
            Get Quote
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-[#0D4F4F]"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#F7F4EF] border-t border-[#0D4F4F]/10">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "block py-2 px-4 rounded-lg text-base font-medium transition-colors",
                  pathname === link.href
                    ? "bg-[#0D4F4F] text-white"
                    : "text-[#1A1A1A] hover:bg-[#0D4F4F]/10"
                )}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="block w-full text-center py-3 rounded-full bg-[#D4A853] text-white font-medium"
              onClick={() => setIsOpen(false)}
            >
              Get Quote
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
