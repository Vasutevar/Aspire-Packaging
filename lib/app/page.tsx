import Link from "next/link"
import Image from "next/image"
import { ArrowRight, ChevronRight } from "lucide-react"

const stats = [
  { number: "15", suffix: "+", label: "Years of Excellence" },
  { number: "500", suffix: "+", label: "Happy Clients" },
  { number: "50", suffix: "M+", label: "Bags Delivered" },
  { number: "100", suffix: "%", label: "Eco-Friendly" },
]

const featuredProducts = [
  {
    name: "Paper Shopping Bags",
    desc: "Twisted handle, flat handle & nylon dori options in kraft and white paper.",
    href: "/products#shopping-bags",
    image: "/images/paper-shopping-bags.jpg"
  },
  {
    name: "Square Bottom Bags",
    desc: "Perfect for grocery, pharmacy, fruits & vegetables. Multiple sizes available.",
    href: "/products#square-bottom-bags",
    image: "/images/square-bottom-bags.jpg"
  },
  {
    name: "Food Containers",
    desc: "Lunch boxes, burger boxes, takeaway containers, pizza boxes & boat trays.",
    href: "/products#food-containers",
    image: "/images/food-containers.jpg"
  },
  {
    name: "V-Bottom Bags",
    desc: "Oil/grease proof, water resistant, and liquor bags in kraft and white paper.",
    href: "/products#v-bottom-bags",
    image: "/images/v-bottom-bags.jpg"
  },
  {
    name: "Custom Branded Bags",
    desc: "Premium bags with rope, cotton, and ribbon handles. Full custom branding.",
    href: "/products#custom-branding",
    image: "/images/custom-bags.jpg"
  },
  {
    name: "Pizza & Bakery Boxes",
    desc: "Pizza boxes, noodle boxes, and bakery packaging in multiple sizes.",
    href: "/products#food-containers",
    image: "/images/pizza-boxes.jpg"
  },
]

const clients = [
  // Major Brands from Brochure
  { name: "Zomato", category: "Food Delivery" },
  { name: "IKEA", category: "Retail" },
  { name: "Hyatt Place", category: "Hospitality" },
  { name: "Bewakoof", category: "Fashion" },
  { name: "Arvind Store", category: "Retail" },
  { name: "Monginis", category: "Bakery" },
  { name: "Metro Mart", category: "Supermarket" },
  { name: "DMart", category: "Retail" },
  { name: "Tea Post", category: "F&B" },
  { name: "Wow Burger", category: "QSR" },
  { name: "Saladific", category: "F&B" },
  { name: "Desserto", category: "F&B" },
  { name: "Mumuso", category: "Retail" },
  { name: "Sankalp", category: "Restaurant" },
  { name: "Gusto's", category: "F&B" },
  { name: "United Farmers Creamery", category: "Dairy" },
  { name: "Ice Cream Library", category: "F&B" },
  { name: "Freshtrop", category: "Agriculture" },
  { name: "Monsoon Grapes", category: "Agriculture" },
  { name: "Planet Health", category: "Pharmacy" },
  { name: "Sanfucar", category: "Agriculture" },
  { name: "Chaatwich", category: "QSR" },
  { name: "Fudboy", category: "F&B" },
  { name: "DNS Desserts", category: "F&B" },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background */}
        <div 
          className="absolute top-0 right-0 w-full lg:w-[55%] h-[50%] lg:h-full bg-gradient-to-br from-[#0D4F4F] to-[#1A7A7A] z-0"
          style={{ clipPath: 'polygon(0 20%, 100% 0, 100% 100%, 0% 100%)' }}
        >
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center py-16 lg:py-0">
            {/* Content */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-[#0D4F4F]/10 px-4 py-2 rounded-full text-sm text-[#0D4F4F] mb-6 animate-fade-in">
                <span className="w-2 h-2 bg-[#D4A853] rounded-full animate-pulse" />
                Now Serving Canadian Businesses
              </div>
              
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-tight mb-6 text-[#1A1A1A]">
                Manufacturing{" "}
                <span className="relative text-[#0D4F4F]">
                  A Wide Range
                  <span className="absolute bottom-1 left-0 w-full h-3 bg-[#D4A853]/30 -z-10" />
                </span>
                {" "}of Paper Bags
              </h1>
              
              <p className="text-lg text-[#6B7280] leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
                Premium biodegradable paper bags and food containers. FDA-approved, ISO-certified quality imported directly from India&apos;s leading manufacturer.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#0D4F4F] text-white font-medium border-2 border-[#0D4F4F] hover:bg-transparent hover:text-[#0D4F4F] transition-all"
                >
                  Request Catalog
                  <ArrowRight size={20} />
                </Link>
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 border-[#1A1A1A] text-[#1A1A1A] font-medium hover:bg-[#1A1A1A] hover:text-white transition-all"
                >
                  View Products
                </Link>
              </div>
            </div>

            {/* Hero Product Image */}
            <div className="relative flex justify-center items-center perspective-1000">
              <div className="relative w-full max-w-md animate-float">
                <Image
                  src="/images/hero-paper-bag.jpg"
                  alt="Premium kraft paper shopping bag with green handles"
                  width={500}
                  height={600}
                  className="rounded-3xl shadow-2xl"
                  priority
                />
                
                {/* Floating Badges */}
                <div className="absolute -top-4 -right-4 lg:right-0 bg-white px-4 py-3 rounded-full shadow-xl flex items-center gap-2 animate-float-delay-1">
                  <div className="w-8 h-8 bg-[#0D4F4F] rounded-full flex items-center justify-center text-white text-sm">
                    <span className="text-xs">ECO</span>
                  </div>
                  <span className="text-sm font-medium">100% Biodegradable</span>
                </div>
                
                <div className="absolute bottom-10 -right-8 lg:-right-4 bg-white px-4 py-3 rounded-full shadow-xl flex items-center gap-2 animate-float-delay-2">
                  <div className="w-8 h-8 bg-[#0D4F4F] rounded-full flex items-center justify-center text-white text-sm">
                    <span className="font-bold text-xs">FDA</span>
                  </div>
                  <span className="text-sm font-medium">FDA Approved</span>
                </div>
                
                <div className="absolute top-20 -left-8 lg:-left-4 bg-white px-4 py-3 rounded-full shadow-xl flex items-center gap-2 animate-float-delay-3 hidden sm:flex">
                  <div className="w-8 h-8 bg-[#0D4F4F] rounded-full flex items-center justify-center text-white text-sm">
                    <span className="font-bold text-xs">ISO</span>
                  </div>
                  <span className="text-sm font-medium">ISO Certified</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="text-center relative"
              >
                <div className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#0D4F4F]">
                  {stat.number}
                  <span className="text-[#D4A853]">{stat.suffix}</span>
                </div>
                <div className="text-[#6B7280] mt-2">{stat.label}</div>
                {index < stats.length - 1 && (
                  <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-16 bg-gray-200" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Discover Our Products Section */}
      <section className="py-24 bg-[#F7F4EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#D4A853] font-semibold tracking-widest text-sm uppercase">
              Discover Our Products
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#1A1A1A] mt-3 text-balance">
              High-Quality Paper Packaging Solutions
            </h2>
            <p className="text-lg text-[#6B7280] mt-4 max-w-2xl mx-auto">
              From biodegradable paper bags to custom designs, we offer solutions that meet your needs with sustainability in mind.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="h-64 relative overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-[#1A1A1A] mb-2">{product.name}</h3>
                  <p className="text-[#6B7280] leading-relaxed mb-4">{product.desc}</p>
                  <Link 
                    href={product.href}
                    className="inline-flex items-center gap-2 text-[#0D4F4F] font-medium group/link"
                  >
                    Learn More 
                    <ChevronRight size={18} className="transition-transform group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#0D4F4F] text-white font-medium hover:bg-[#1A7A7A] transition-colors"
            >
              View All Products
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Product Specifications Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-[#D4A853] font-semibold tracking-widest text-sm uppercase">
                Product Specifications
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1A1A1A] mt-3 mb-6">
                Paper Bags Built to Your Needs
              </h2>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-[#0D4F4F]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-[#0D4F4F] font-bold">01</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1A1A1A] mb-1">Material Options</h3>
                    <p className="text-[#6B7280]">Brown/White Kraft Paper, Art Paper, Duplex Board</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-[#0D4F4F]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-[#0D4F4F] font-bold">02</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1A1A1A] mb-1">Printing</h3>
                    <p className="text-[#6B7280]">Flexo and Offset Printing available</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-[#0D4F4F]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-[#0D4F4F] font-bold">03</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1A1A1A] mb-1">Handle Options</h3>
                    <p className="text-[#6B7280]">Twisted, Flat, Rope, Die-Cut handles</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-[#0D4F4F]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-[#0D4F4F] font-bold">04</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1A1A1A] mb-1">Finishing</h3>
                    <p className="text-[#6B7280]">Gloss/Matte Lamination, UV Coating, Embossing, Hot Stamping</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <Image
                src="/images/custom-bags.jpg"
                alt="Custom branded paper bags"
                width={600}
                height={500}
                className="rounded-3xl shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-[#0D4F4F] text-white p-6 rounded-2xl shadow-xl">
                <p className="text-3xl font-serif font-medium">70-150</p>
                <p className="text-white/80">GSM Thickness Range</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-[#0D4F4F] text-white relative overflow-hidden">
        <div className="absolute -top-1/2 -right-1/4 w-[600px] h-[600px] bg-[#1A7A7A] rounded-full opacity-30" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <span className="text-[#D4A853] font-semibold tracking-widest text-sm uppercase">
              Why Choose Us
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-white mt-3">
              Your Trusted Packaging Partner
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "FDA Approved Quality", desc: "All products meet rigorous FDA standards for food contact safety. IAS-accredited manufacturing facility.", icon: "shield" },
              { title: "100% Eco-Friendly", desc: "Biodegradable, sustainable paper products that help your business go green without compromising quality.", icon: "leaf" },
              { title: "Competitive Pricing", desc: "Direct import from manufacturer means better prices for Canadian wholesalers and retailers.", icon: "dollar" },
              { title: "Custom Branding", desc: "Full custom printing with logo, design, and colors. Make your brand stand out.", icon: "brush" },
              { title: "Fast Delivery", desc: "Efficient supply chain with reliable shipping across Canada.", icon: "truck" },
              { title: "Bulk Orders", desc: "Large volume orders welcome with special wholesale pricing.", icon: "boxes" },
            ].map((item, index) => (
              <div 
                key={index}
                className="p-8 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all"
              >
                <div className="w-14 h-14 bg-[#D4A853] rounded-xl flex items-center justify-center mb-6">
                  {item.icon === "shield" && <span className="text-2xl">&#128737;</span>}
                  {item.icon === "leaf" && <span className="text-2xl">&#127807;</span>}
                  {item.icon === "dollar" && <span className="text-2xl">&#128176;</span>}
                  {item.icon === "brush" && <span className="text-2xl">&#127912;</span>}
                  {item.icon === "truck" && <span className="text-2xl">&#128666;</span>}
                  {item.icon === "boxes" && <span className="text-2xl">&#128230;</span>}
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-white/70 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-[#0D4F4F] font-medium hover:bg-[#D4A853] hover:text-white transition-colors"
            >
              Learn More About Us
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Join Our Family of Satisfied Clients */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#D4A853] font-semibold tracking-widest text-sm uppercase">
              Join Our Family Of
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1A1A1A] mt-3">
              Satisfied Clients
            </h2>
            <p className="text-[#6B7280] mt-4 max-w-xl mx-auto">
              Trusted by leading brands across food, retail, hospitality, and e-commerce industries.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {clients.map((client, index) => (
              <div 
                key={index}
                className="group px-4 py-4 bg-[#F7F4EF] rounded-xl hover:bg-[#0D4F4F] transition-all duration-300 cursor-default text-center"
              >
                <p className="font-semibold text-[#1A1A1A] group-hover:text-white transition-colors text-sm">
                  {client.name}
                </p>
                <p className="text-xs text-[#6B7280] group-hover:text-white/70 transition-colors mt-1">
                  {client.category}
                </p>
              </div>
            ))}
          </div>
          
          <p className="text-center text-[#6B7280] mt-8">
            And many more across India and now expanding to Canada...
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#F7F4EF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#1A1A1A] mb-6 text-balance">
            Ready to Go Green with Your Packaging?
          </h2>
          <p className="text-lg text-[#6B7280] mb-8 max-w-2xl mx-auto">
            Get in touch with us today for a free consultation and quote. We&apos;re here to help your business make the sustainable switch.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-10 py-5 rounded-full bg-[#0D4F4F] text-white font-medium text-lg border-2 border-[#0D4F4F] hover:bg-transparent hover:text-[#0D4F4F] transition-all"
          >
            Get Your Free Quote
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  )
}
