import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Check } from "lucide-react"

const productCategories = [
  {
    id: "shopping-bags",
    name: "Paper Shopping Bags",
    description: "Premium quality paper shopping bags perfect for retail stores, boutiques, and gift shops. Available in multiple handle styles and finishes.",
    features: [
      "Twisted rope handle bags",
      "Flat paper handle bags",
      "Nylon dori handle bags",
      "Available in kraft and white paper",
      "Custom printing available",
      "Multiple sizes: Small, Medium, Large, Extra Large"
    ],
    image: "/images/paper-shopping-bags.jpg",
    color: "#C9A66B"
  },
  {
    id: "square-bottom-bags",
    name: "Square Bottom Bags",
    description: "Sturdy square bottom bags ideal for grocery stores, pharmacies, bakeries, and produce sections. These bags stand upright for easy filling.",
    features: [
      "Multi-purpose grocery bags",
      "Fruits & vegetables bags",
      "Pharmacy medicines bags",
      "Oil / Grease proof bags",
      "Water resistance bags",
      "Liquor bags"
    ],
    image: "/images/square-bottom-bags.jpg",
    color: "#A67C52"
  },
  {
    id: "v-bottom-bags",
    name: "V-Bottom Paper Bags",
    description: "Classic V-bottom grocery bags perfect for everyday retail use. Strong and reliable with excellent load capacity.",
    features: [
      "Multi-purpose grocery bags",
      "Fruits & vegetables bags",
      "Pharmacy medicines bags",
      "Oil / Grease proof options",
      "Water resistant options",
      "Liquor bags"
    ],
    image: "/images/v-bottom-bags.jpg",
    color: "#956B42"
  },
  {
    id: "flat-bottom-bags",
    name: "Flat-Bottom Paper Bags",
    description: "Versatile flat-bottom bags for bakeries, fast food, and general retail. Strong base for easy loading.",
    features: [
      "Bakery bags (kraft & white)",
      "Fast food bags",
      "Garbage bags",
      "Die cut handle paper bags",
      "Bread bags",
      "Stand up pouches"
    ],
    image: "/images/bakery-bags.jpg",
    color: "#B8956B"
  },
  {
    id: "food-containers",
    name: "White & Brown Paper Containers",
    description: "FDA-approved food-grade containers perfect for restaurants, cafes, and food delivery services. Designed for both hot and cold items.",
    features: [
      "Lunch boxes with compartments",
      "Take away boxes",
      "Burger box & french fries",
      "Paper boat tray",
      "Paper containers",
      "Noodle boxes"
    ],
    image: "/images/food-containers.jpg",
    color: "#0D4F4F"
  },
  {
    id: "pizza-boxes",
    name: "Pizza Boxes",
    description: "Sturdy corrugated pizza boxes in multiple sizes. Available in brown kraft and white paper options.",
    features: [
      "Multiple sizes available",
      "Brown kraft paper",
      "White paper options",
      "Custom printing available",
      "Grease resistant",
      "Stackable design"
    ],
    image: "/images/pizza-boxes.jpg",
    color: "#8B4513"
  },
  {
    id: "tissue-paper",
    name: "Tissue Paper",
    description: "High-quality tissue paper for wrapping, packaging, and presentation. Available in plain and printed options.",
    features: [
      "Plain tissue paper",
      "Printed tissue paper",
      "Multiple colors available",
      "Gift wrapping quality",
      "Food-safe options",
      "Custom printing available"
    ],
    image: "/images/tissue-paper.jpg",
    color: "#D4A853"
  },
  {
    id: "custom-branding",
    name: "Custom Made Paper Bags",
    description: "Make your packaging stand out with custom printed designs. Premium bags with luxury handle options for brand elevation.",
    features: [
      "Rope handles",
      "Cotton handles",
      "Ribbon handles",
      "Die cut closure",
      "Button closure",
      "Hook & loop closure"
    ],
    image: "/images/custom-bags.jpg",
    color: "#1A7A7A"
  },
]

const specialtyBags = [
  { name: "Grocery Bags", material: "Kraft & White Paper" },
  { name: "Merchandise Bags", material: "Kraft & White Paper" },
  { name: "Sandwich Bags", material: "Kraft & White Paper" },
  { name: "Ice Cream Bags", material: "Kraft & White Paper" },
]

export default function ProductsPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-[#0D4F4F] to-[#1A7A7A] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }} />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-[#D4A853] font-semibold tracking-widest text-sm uppercase">
              Discover Our Products
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium mt-4 mb-6 text-balance">
              High-Quality Paper Packaging Solutions
            </h1>
            <p className="text-lg text-white/80 leading-relaxed">
              From biodegradable paper bags to custom designs, we offer solutions that meet your needs with sustainability in mind. Discover innovation and eco-friendly choices that make a difference.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="py-6 bg-white border-b sticky top-20 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {productCategories.map((category) => (
              <a
                key={category.id}
                href={`#${category.id}`}
                className="px-4 py-2 rounded-full text-sm font-medium text-[#6B7280] hover:text-white hover:bg-[#0D4F4F] transition-colors border border-gray-200 hover:border-[#0D4F4F]"
              >
                {category.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-20 bg-[#F7F4EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {productCategories.map((category, index) => (
              <div
                key={category.id}
                id={category.id}
                className="scroll-mt-40"
              >
                <div className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "" : ""}`}>
                  {/* Product Image */}
                  <div className={`${index % 2 === 1 ? "lg:order-2" : ""}`}>
                    <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl">
                      <Image
                        src={category.image}
                        alt={category.name}
                        fill
                        className="object-cover"
                      />
                      <div 
                        className="absolute inset-0 opacity-20"
                        style={{ background: `linear-gradient(135deg, ${category.color} 0%, transparent 50%)` }}
                      />
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className={`${index % 2 === 1 ? "lg:order-1" : ""}`}>
                    <div 
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-4"
                      style={{ background: `${category.color}20`, color: category.color }}
                    >
                      Product Category
                    </div>
                    
                    <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1A1A1A] mb-4">
                      {category.name}
                    </h2>
                    
                    <p className="text-lg text-[#6B7280] leading-relaxed mb-8">
                      {category.description}
                    </p>

                    <div className="grid sm:grid-cols-2 gap-3 mb-8">
                      {category.features.map((feature, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div 
                            className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                            style={{ background: category.color }}
                          >
                            <Check size={12} className="text-white" />
                          </div>
                          <span className="text-[#1A1A1A]">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#0D4F4F] text-white font-medium hover:bg-[#1A7A7A] transition-colors"
                    >
                      Request Quote
                      <ArrowRight size={20} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Products Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#D4A853] font-semibold tracking-widest text-sm uppercase">
              More Products
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1A1A1A] mt-3">
              Specialty Bags
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {specialtyBags.map((bag, index) => (
              <div 
                key={index}
                className="p-6 bg-[#F7F4EF] rounded-2xl text-center hover:shadow-lg transition-shadow"
              >
                <h3 className="font-semibold text-[#1A1A1A] text-lg mb-2">{bag.name}</h3>
                <p className="text-[#6B7280] text-sm">{bag.material}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="py-20 bg-[#F7F4EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#D4A853] font-semibold tracking-widest text-sm uppercase">
              Specifications
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1A1A1A] mt-3">
              Product Specifications
            </h2>
          </div>

          <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-lg">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div>
                <h3 className="font-semibold text-[#0D4F4F] text-lg mb-4">Material</h3>
                <ul className="space-y-2 text-[#6B7280]">
                  <li>Brown/White Kraft Paper</li>
                  <li>Art Paper</li>
                  <li>Duplex Board</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold text-[#0D4F4F] text-lg mb-4">Printing</h3>
                <ul className="space-y-2 text-[#6B7280]">
                  <li>Flexo Printing</li>
                  <li>Offset Printing</li>
                  <li>Custom Designs</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold text-[#0D4F4F] text-lg mb-4">Handle Options</h3>
                <ul className="space-y-2 text-[#6B7280]">
                  <li>Twisted Paper</li>
                  <li>Flat Paper</li>
                  <li>Rope / Die-Cut</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold text-[#0D4F4F] text-lg mb-4">Customization</h3>
                <ul className="space-y-2 text-[#6B7280]">
                  <li>Various sizes</li>
                  <li>Custom designs</li>
                  <li>Multiple thicknesses</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold text-[#0D4F4F] text-lg mb-4">Finishing</h3>
                <ul className="space-y-2 text-[#6B7280]">
                  <li>Gloss/Matte Lamination</li>
                  <li>UV Coating</li>
                  <li>Embossing / Hot Stamping</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold text-[#0D4F4F] text-lg mb-4">Thickness</h3>
                <ul className="space-y-2 text-[#6B7280]">
                  <li>70 GSM - 150 GSM</li>
                  <li>Custom weights available</li>
                  <li>Food-grade options</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#D4A853] font-semibold tracking-widest text-sm uppercase">
              Quality Assurance
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1A1A1A] mt-3">
              Certifications & Standards
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: "FDA Approved", desc: "Food contact safe", bg: "#0D4F4F" },
              { label: "ISO Certified", desc: "Quality management", bg: "#1A7A7A" },
              { label: "IAS Accredited", desc: "Manufacturing facility", bg: "#D4A853" },
              { label: "Eco-Friendly", desc: "100% biodegradable", bg: "#956B42" },
            ].map((cert, index) => (
              <div 
                key={index}
                className="p-6 rounded-2xl text-center text-white"
                style={{ background: cert.bg }}
              >
                <h3 className="font-semibold text-xl mb-2">{cert.label}</h3>
                <p className="text-white/80">{cert.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Paper Types */}
      <section className="py-20 bg-[#F7F4EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#D4A853] font-semibold tracking-widest text-sm uppercase">
              Materials
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1A1A1A] mt-3">
              Paper Types Available
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                name: "Kraft Paper", 
                desc: "Natural brown kraft paper with excellent strength. Perfect for shopping bags and grocery bags. Eco-friendly and fully recyclable.",
                color: "#A67C52"
              },
              { 
                name: "White Paper", 
                desc: "Clean white paper ideal for premium retail packaging and custom branding applications. Professional appearance.",
                color: "#E8E0D5"
              },
              { 
                name: "Food-Grade Paper", 
                desc: "FDA-approved grease-resistant paper for food containers and wrapping applications. Safe for direct food contact.",
                color: "#0D4F4F"
              },
            ].map((paper, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              >
                <div 
                  className="h-32"
                  style={{ background: paper.color }}
                />
                <div className="p-6">
                  <h3 className="font-semibold text-xl text-[#1A1A1A] mb-2">{paper.name}</h3>
                  <p className="text-[#6B7280] leading-relaxed">{paper.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#0D4F4F] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium mb-6 text-balance">
            Need Custom Packaging Solutions?
          </h2>
          <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
            We offer custom sizes, printing, and branding options for all our products. Contact us today to discuss your specific requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-[#0D4F4F] font-medium hover:bg-[#D4A853] hover:text-white transition-colors"
            >
              Request a Quote
              <ArrowRight size={20} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 border-white text-white font-medium hover:bg-white hover:text-[#0D4F4F] transition-colors"
            >
              Order Samples
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
