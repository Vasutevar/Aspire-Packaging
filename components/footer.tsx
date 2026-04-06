import Link from "next/link"
import { Linkedin, Facebook, Instagram, Mail, Phone, MapPin } from "lucide-react"

const productLinks = [
  { href: "/products#shopping-bags", label: "Shopping Bags" },
  { href: "/products#square-bottom-bags", label: "Square Bottom Bags" },
  { href: "/products#v-bottom-bags", label: "V-Bottom Bags" },
  { href: "/products#food-containers", label: "Food Containers" },
  { href: "/products#pizza-boxes", label: "Pizza Boxes" },
  { href: "/products#custom-branding", label: "Custom Bags" },
]

const companyLinks = [
  { href: "/about", label: "About Us" },
  { href: "/about#why-us", label: "Why Choose Us" },
  { href: "/about#clients", label: "Our Clients" },
  { href: "/contact", label: "Contact" },
]

const supportLinks = [
  { href: "/contact", label: "Request Quote" },
  { href: "/contact", label: "Product Samples" },
  { href: "/contact", label: "Bulk Orders" },
  { href: "/contact", label: "Custom Printing" },
]

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-10 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 bg-[#0D4F4F] flex items-center justify-center relative" style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}>
                <div className="w-4 h-4 bg-[#F7F4EF]" style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }} />
              </div>
              <div className="font-semibold text-xl tracking-tight text-white">
                ASPIRE <span className="font-light text-white/50"> Packaging</span>
              </div>
            </Link>
            <p className="text-white/60 leading-relaxed mt-4 mb-6">
              Premium biodegradable paper bags and food containers. FDA-approved, ISO-certified quality imported directly from India&apos;s leading manufacturer.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-white/60">
                <Mail size={16} className="text-[#D4A853]" />
                <a href="mailto:infoaspirepack@gmail.com" className="hover:text-white transition-colors">
                  infoaspirepack@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3 text-white/60">
                <Phone size={16} className="text-[#D4A853]" />
                <a href="tel:+1 416-848-9923" className="hover:text-white transition-colors">
                  +1 416-848-9923
                </a>
              </div>
              <div className="flex items-start gap-3 text-white/60">
                <MapPin size={16} className="text-[#D4A853] mt-1 flex-shrink-0" />
                <span>Brampton, Ontario, Canada</span>
              </div>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-[#D4A853] font-medium mb-5">Products</h4>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-[#D4A853] font-medium mb-5">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-[#D4A853] font-medium mb-5">Support</h4>
            <ul className="space-y-3">
              {supportLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 gap-4">
          <p className="text-white/40 text-sm">
            &copy; 2026 Aspire Packaging Canada. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D4A853] transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D4A853] transition-colors"
              aria-label="Facebook"
            >
              <Facebook size={18} />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D4A853] transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
