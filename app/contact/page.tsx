"use client"

import { useState, useEffect } from "react"
import { MapPin, Mail, Phone, Clock, Send, CheckCircle } from "lucide-react"
import emailjs from "@emailjs/browser"

const businessTypes = [
  "Select your business type",
  "Wholesale / Cash & Carry",
  "Retail Store",
  "Restaurant / Food Service",
  "Grocery Store",
  "Bakery / Cafe",
  "Other"
]

const contactInfo = [
  {
    icon: MapPin,
    title: "Canada Office",
    lines: ["Brampton, Ontario", "Canada"],
    link: null
  },
  {
    icon: Mail,
    title: "Email",
    lines: ["infoaspirepack@gmail.com"],
    link: "mailto:infoaspirepack@gmail.com"
  },
  {
    icon: Phone,
    title: "Phone (India, Canada)",
    lines: ["+91 98795 75766", "+1 416-848-9923"],
    link: "tel:+1 4168489923"
  },
  {
    icon: Clock,
    title: "Business Hours",
    lines: ["Mon - Fri: 9:00 AM - 6:00 PM EST", "Sat: 10:00 AM - 4:00 PM EST"],
    link: null
  }
]

const indiaOffice = {
  title: "Head Office (India)",
  address: "No. 11, Zeel View Estate, Dabhoi Road, Near Kapurai Char Rasta, Ratanpur, Vadodara, Gujarat, India",
  website: "www.aspirepackaging.com"
}

const faqs = [
  {
    q: "What is the minimum order quantity?",
    a: "Minimum order quantities vary by product. For standard products, we typically require a minimum of 500 units. Custom printed orders may have higher minimums."
  },
  {
    q: "Do you offer custom printing?",
    a: "Yes! We offer full-color custom printing on all our products. Share your logo and design requirements, and we'll provide a quote."
  },
  {
    q: "What areas do you deliver to?",
    a: "We currently serve the Greater Toronto Area (GTA). For deliveries outside GTA, please contact us to discuss shipping options."
  },
  {
    q: "Are your products food-safe?",
    a: "Yes, all our food-grade products are FDA-approved and manufactured in an ISO-certified facility. They are safe for direct food contact."
  }
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    businessName: "",
    contactPerson: "",
    email: "",
    phone: "",
    businessType: "",
    message: ""
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState("")

  // ================== EMAILJS CONFIG ==================
  // Replace these with your actual EmailJS credentials
  const SERVICE_ID = "service_k0yfqlv"
  const TEMPLATE_INQUIRY = "template_contactInquiry"      // Template sent to you
  const TEMPLATE_AUTOREPLY = "template_autoreplyAP"  // Auto-reply sent to customer
  const PUBLIC_KEY = "SCp3ned12X3MPi8BB"
  // ===================================================

  useEffect(() => {
    emailjs.init(PUBLIC_KEY)
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError("")

    try {
      // 1. Send inquiry to your business email
      await emailjs.send(SERVICE_ID, TEMPLATE_INQUIRY, {
        businessName: formData.businessName,
        contactPerson: formData.contactPerson,
        email: formData.email,
        phone: formData.phone || "Not provided",
        businessType: formData.businessType,
        message: formData.message,
      })

      // 2. Send professional auto-reply to the customer
      await emailjs.send(SERVICE_ID, TEMPLATE_AUTOREPLY, {
        to_email: formData.email,
        contactPerson: formData.contactPerson,
        businessName: formData.businessName || "Valued Customer",
        businessType: formData.businessType,
        message: formData.message,
      })

      setIsSubmitted(true)
      
      // Reset form
      setFormData({
        businessName: "",
        contactPerson: "",
        email: "",
        phone: "",
        businessType: "",
        message: ""
      })
    } catch (err: any) {
      console.error(err)
      setError("Failed to send inquiry. Please try again or email us directly at infoaspirepack@gmail.com")
    } finally {
      setIsSubmitting(false)
    }
  }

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
              Contact Us
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium mt-4 mb-6">
              Let&apos;s Discuss Your Packaging Needs
            </h1>
            <p className="text-lg text-white/80 leading-relaxed">
              Whether you&apos;re a wholesaler, retailer, or food service business, we have the right paper packaging solutions for you. Request a quote or product samples today.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-[#F7F4EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info Sidebar */}
            <div>
              <span className="text-[#D4A853] font-semibold tracking-widest text-sm uppercase">
                Get In Touch
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1A1A1A] mt-3 mb-6">
                We&apos;d Love to Hear From You
              </h2>
              <p className="text-[#6B7280] leading-relaxed mb-10">
                Have questions about our products? Need a custom quote? Want to request samples? Fill out the form or reach out using the contact information below.
              </p>

              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#0D4F4F] rounded-xl flex items-center justify-center flex-shrink-0">
                      <item.icon size={22} className="text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1A1A1A] mb-1">{item.title}</h3>
                      {item.lines.map((line, i) => (
                        <p key={i} className="text-[#6B7280]">{line}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* India Head Office */}
              <div className="mt-10 p-6 bg-[#0D4F4F]/5 rounded-2xl border border-[#0D4F4F]/10">
                <h4 className="font-semibold text-[#0D4F4F] mb-3">{indiaOffice.title}</h4>
                <p className="text-sm text-[#6B7280] mb-2">{indiaOffice.address}</p>
                <a href={`https://${indiaOffice.website}`} target="_blank" rel="noopener noreferrer" className="text-sm text-[#0D4F4F] hover:underline">
                  {indiaOffice.website}
                </a>
              </div>

              {/* Quick Info Cards */}
              <div className="mt-8 grid sm:grid-cols-2 gap-4">
                <div className="bg-white p-6 rounded-2xl">
                  <h4 className="font-semibold text-[#1A1A1A] mb-2">Request Samples</h4>
                  <p className="text-sm text-[#6B7280]">
                    Want to see and feel our products? We offer free samples for qualifying businesses.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-2xl">
                  <h4 className="font-semibold text-[#1A1A1A] mb-2">Bulk Inquiries</h4>
                  <p className="text-sm text-[#6B7280]">
                    Looking for volume discounts? Contact us for special pricing on bulk orders.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-xl">
              {isSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle size={40} className="text-green-600" />
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-[#1A1A1A] mb-3">
                    Thank You!
                  </h3>
                  <p className="text-[#6B7280] max-w-sm">
                    We&apos;ve received your inquiry and will get back to you within <strong>2-3 business days</strong>.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-8 px-6 py-3 rounded-full bg-[#0D4F4F] text-white font-medium hover:bg-[#1A7A7A] transition-colors"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-medium text-[#1A1A1A] mb-2">
                        Business Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="businessName"
                        value={formData.businessName}
                        onChange={handleChange}
                        placeholder="Your company name"
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#0D4F4F] focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block font-medium text-[#1A1A1A] mb-2">
                        Contact Person <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="contactPerson"
                        value={formData.contactPerson}
                        onChange={handleChange}
                        placeholder="Your name"
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#0D4F4F] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-medium text-[#1A1A1A] mb-2">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#0D4F4F] focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block font-medium text-[#1A1A1A] mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+1 (XXX) XXX-XXXX"
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#0D4F4F] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-medium text-[#1A1A1A] mb-2">
                      Business Type <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="businessType"
                      value={formData.businessType}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#0D4F4F] focus:outline-none transition-colors bg-white"
                    >
                      {businessTypes.map((type, index) => (
                        <option key={index} value={index === 0 ? "" : type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-medium text-[#1A1A1A] mb-2">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your packaging needs, quantities, and any specific requirements..."
                      required
                      rows={5}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#0D4F4F] focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  {error && <p className="text-red-500 text-sm">{error}</p>}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#0D4F4F] text-white font-medium text-lg hover:bg-[#1A7A7A] transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Inquiry
                        <Send size={20} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#D4A853] font-semibold tracking-widest text-sm uppercase">
              FAQ
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1A1A1A] mt-3">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-[#F7F4EF] rounded-2xl p-6">
                <h3 className="font-semibold text-lg text-[#1A1A1A] mb-3">{faq.q}</h3>
                <p className="text-[#6B7280] leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-96 bg-gradient-to-br from-[#0D4F4F]/10 to-[#1A7A7A]/20 flex items-center justify-center">
        <div className="text-center">
          <MapPin size={48} className="mx-auto text-[#0D4F4F] mb-4" />
          <h3 className="font-serif text-2xl font-medium text-[#1A1A1A]">
            Brampton, Ontario
          </h3>
          <p className="text-[#6B7280] mt-2">Serving the Greater Toronto Area</p>
        </div>
      </section>
    </div>
  )
}