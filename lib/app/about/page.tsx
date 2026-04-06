import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Award, Globe, DollarSign, Package, Palette, Truck, MapPin, Shield, Users } from "lucide-react"

const whyUsItems = [
  {
    icon: Award,
    title: "FDA Approved Quality",
    desc: "All products meet rigorous FDA standards for food contact safety. IAS-accredited manufacturing facility ensures consistent quality."
  },
  {
    icon: Globe,
    title: "100% Eco-Friendly",
    desc: "Biodegradable, sustainable paper products that help your business go green without compromising quality or performance."
  },
  {
    icon: DollarSign,
    title: "Competitive Pricing",
    desc: "Direct import from manufacturer means better prices for Canadian wholesalers and retailers. No middleman markup."
  },
  {
    icon: Package,
    title: "Bulk Orders Welcome",
    desc: "Perfect for cash & carry stores, grocery chains, restaurants and food service businesses. Volume discounts available."
  },
  {
    icon: Palette,
    title: "Custom Printing",
    desc: "Brand your packaging with custom logos and designs. Full color printing capabilities with minimum order quantities."
  },
  {
    icon: Truck,
    title: "GTA Delivery",
    desc: "Based in Brampton, we serve the Greater Toronto Area with reliable delivery options. Fast turnaround times."
  },
]

const stats = [
  { number: "15+", label: "Years Experience" },
  { number: "500+", label: "Happy Clients" },
  { number: "50M+", label: "Products Delivered" },
  { number: "100%", label: "Satisfaction Rate" },
]

const clients = [
  "Zomato", "IKEA", "Hyatt Place", "Bewakoof", "Arvind Store", 
  "Monginis", "Metro Mart", "DMart", "Tea Post", "Wow Burger",
  "Saladific", "Desserto", "Mumuso", "Sankalp", "Gusto's",
  "United Farmers", "Ice Cream Library", "Freshtrop", "Monsoon Grapes", 
  "Planet Health", "Fudboy", "Chaatwich", "Sanfucar", "Raw Hello",
  "Pure Beans", "Sweet Treat", "Mr. Quality", "Old School", "Cape"
]

const timeline = [
  { year: "2009", title: "Founded in India", desc: "Aspire Packaging established in Vadodara, Gujarat as a paper bag manufacturer." },
  { year: "2015", title: "ISO Certification", desc: "Achieved ISO certification and expanded product line to food containers." },
  { year: "2020", title: "FDA Approval", desc: "All food-grade products received FDA approval for food contact safety." },
  { year: "2026", title: "Canada Expansion", desc: "Aspire Packaging Canada is now established to serve the North American market." },
]

export default function AboutPage() {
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
              About Us
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium mt-4 mb-6">
              Your Trusted Paper Packaging Partner
            </h1>
            <p className="text-lg text-white/80 leading-relaxed">
              Aspire Packaging Canada brings over 15 years of manufacturing excellence to the Canadian market, offering premium eco-friendly paper packaging solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-[#D4A853] font-semibold tracking-widest text-sm uppercase">
                Our Story
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1A1A1A] mt-3 mb-6">
                From India to Canada: A Journey of Excellence
              </h2>
              <div className="space-y-4 text-[#6B7280] leading-relaxed">
                <p>
                  Aspire Packaging was founded in 2009 in Vadodara, Gujarat, India with a simple mission: to provide high-quality, eco-friendly paper packaging solutions that businesses can rely on.
                </p>
                <p>
                  Over the past 15 years, we have grown to become one of India&apos;s leading paper packaging manufacturers, serving global brands like Zomato, IKEA, and Hyatt. Our FDA-approved, ISO-certified products are trusted by over 500 clients worldwide.
                </p>
                <p>
                  In 2024, we expanded to Canada with Aspire Packaging Canada, bringing our commitment to quality and sustainability to the North American market. Based in Brampton, Ontario, we now serve wholesalers, retailers, and food service businesses across the Greater Toronto Area.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden relative">
                <Image
                  src="/images/about-hero.jpg"
                  alt="Aspire Packaging manufacturing facility"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D4F4F]/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="grid grid-cols-2 gap-4">
                    {stats.map((stat, index) => (
                      <div 
                        key={index}
                        className="bg-white/95 backdrop-blur rounded-2xl p-5 text-center shadow-lg"
                      >
                        <div className="font-serif text-2xl sm:text-3xl font-semibold text-[#0D4F4F]">
                          {stat.number}
                        </div>
                        <div className="text-xs sm:text-sm text-[#6B7280] mt-1">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-[#F7F4EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#D4A853] font-semibold tracking-widest text-sm uppercase">
              Our Journey
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1A1A1A] mt-3">
              Milestones That Define Us
            </h2>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-[#0D4F4F]/20 hidden lg:block" />

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div 
                  key={index}
                  className={`flex flex-col lg:flex-row items-center gap-8 ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 1 ? "lg:text-left" : "lg:text-right"}`}>
                    <div className="bg-white rounded-2xl p-8 shadow-lg">
                      <span className="text-[#D4A853] font-bold text-2xl">{item.year}</span>
                      <h3 className="font-semibold text-xl text-[#1A1A1A] mt-2 mb-3">{item.title}</h3>
                      <p className="text-[#6B7280]">{item.desc}</p>
                    </div>
                  </div>
                  
                  {/* Center Dot */}
                  <div className="w-4 h-4 bg-[#0D4F4F] rounded-full relative z-10 hidden lg:block">
                    <div className="absolute inset-0 bg-[#0D4F4F] rounded-full animate-ping opacity-20" />
                  </div>
                  
                  <div className="flex-1 hidden lg:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="py-24 bg-[#0D4F4F] text-white relative overflow-hidden">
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
            {whyUsItems.map((item, index) => (
              <div 
                key={index}
                className="p-8 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all"
              >
                <div className="w-14 h-14 bg-[#D4A853] rounded-xl flex items-center justify-center mb-6">
                  <item.icon size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-white/70 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Supplier */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="lg:order-2">
              <span className="text-[#D4A853] font-semibold tracking-widest text-sm uppercase">
                Our Manufacturer
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1A1A1A] mt-3 mb-6">
                Aspire Packaging, India
              </h2>
              <p className="text-[#6B7280] leading-relaxed mb-6">
                All our products are manufactured by Aspire Packaging in Vadodara, Gujarat, India. With over 15 years of experience and state-of-the-art manufacturing facilities, they are one of India&apos;s most trusted paper packaging companies.
              </p>
              
              <div className="space-y-4">
                {[
                  { icon: Shield, text: "FDA-Approved Manufacturing Facility" },
                  { icon: Award, text: "ISO 9001:2015 Certified" },
                  { icon: Users, text: "IAS Accredited Quality Management" },
                  { icon: MapPin, text: "Located in Vadodara, Gujarat, India" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-[#0D4F4F]/10 rounded-lg flex items-center justify-center">
                      <item.icon size={20} className="text-[#0D4F4F]" />
                    </div>
                    <span className="text-[#1A1A1A]">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:order-1">
              <div className="aspect-video rounded-3xl overflow-hidden relative">
                <Image
                  src="/images/warehouse.jpg"
                  alt="Aspire Packaging warehouse"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D4F4F]/80 to-transparent flex items-end p-8">
                  <div className="text-white">
                    <p className="font-serif text-2xl">Manufacturing Excellence</p>
                    <p className="text-white/80 mt-2">Since 2009</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section id="clients" className="py-20 bg-[#F7F4EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#D4A853] font-semibold tracking-widest text-sm uppercase">
              Trusted By
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1A1A1A] mt-3">
              Industry Leaders Worldwide
            </h2>
            <p className="text-[#6B7280] mt-4 max-w-2xl mx-auto">
              Our parent company in India has supplied paper packaging to some of the world&apos;s most recognized brands across various industries.
            </p>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16">
            {clients.map((client, index) => (
              <div 
                key={index}
                className="text-2xl lg:text-3xl font-bold text-[#6B7280]/60 tracking-widest hover:text-[#0D4F4F] transition-colors"
              >
                {client}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#1A1A1A] mb-6">
            Ready to Partner with Us?
          </h2>
          <p className="text-lg text-[#6B7280] mb-8 max-w-2xl mx-auto">
            Whether you&apos;re a wholesaler, retailer, or food service business, we have the right paper packaging solutions for you. Contact us today.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-10 py-5 rounded-full bg-[#0D4F4F] text-white font-medium text-lg border-2 border-[#0D4F4F] hover:bg-transparent hover:text-[#0D4F4F] transition-all"
          >
            Get in Touch
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  )
}
