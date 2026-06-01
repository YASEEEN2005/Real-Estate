import React, { useEffect, useState, useRef } from 'react'
import { 
  ArrowRight, 
  ArrowUpRight, 
  Search, 
  MapPin, 
  Home, 
  DollarSign, 
  BedDouble, 
  Bath, 
  Maximize, 
  Star, 
  ChevronLeft, 
  ChevronRight, 
  Phone, 
  Mail, 
  Calendar, 
  Menu, 
  X, 
  Clock, 
  Sparkles,
  ArrowRightLeft,
  CheckCircle2
} from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { motion, AnimatePresence } from 'framer-motion'

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger)

// Premium Properties Array
const PROPERTIES = [
  {
    id: 1,
    name: "The Shoreline Pavilion",
    location: "Malibu, California",
    beds: 5,
    baths: 6,
    area: "7,200 SQ FT",
    price: "$14,500,000",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
    type: "Villa",
    category: "Beachfront Homes"
  },
  {
    id: 2,
    name: "The Obsidian Penthouse",
    location: "Manhattan, New York",
    beds: 3,
    baths: 3.5,
    area: "3,800 SQ FT",
    price: "$8,900,000",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    type: "Penthouse",
    category: "Penthouse Residences"
  },
  {
    id: 3,
    name: "Bel Air Crest Estate",
    location: "Los Angeles, California",
    beds: 6,
    baths: 8,
    area: "11,500 SQ FT",
    price: "$22,000,000",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    type: "Villa",
    category: "Luxury Villas"
  },
  {
    id: 4,
    name: "The Whisper Valley Lodge",
    location: "Aspen, Colorado",
    beds: 4,
    baths: 5,
    area: "5,100 SQ FT",
    price: "$6,200,000",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    type: "Lodge",
    category: "New Developments"
  },
  {
    id: 5,
    name: "Mirasol Oasis Villa",
    location: "Palm Springs, California",
    beds: 5,
    baths: 5.5,
    area: "6,400 SQ FT",
    price: "$11,200,000",
    image: "https://images.unsplash.com/photo-160060768720-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
    type: "Villa",
    category: "Investment Properties"
  },
  {
    id: 6,
    name: "Côte d'Azur Sanctuary",
    location: "French Riviera, France",
    beds: 7,
    baths: 8,
    area: "9,800 SQ FT",
    price: "$18,500,000",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    type: "Villa",
    category: "Luxury Villas"
  }
]

// Showcase Gallery for Horizontal Scroll (GSAP)
const SHOWCASE_GALLERY = [
  {
    id: 1,
    title: "Oceanfront Opulence",
    desc: "Infinite horizons meet architectural ingenuity in Malibu's most coveted cove.",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80",
    location: "Malibu, CA"
  },
  {
    id: 2,
    title: "High-Altitude Minimalist",
    desc: "A glass retreat floating among mountain peaks, redefining alpine luxury.",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1400&q=80",
    location: "Aspen, CO"
  },
  {
    id: 3,
    title: "Urban Sanctuary",
    desc: "Triplex penthouse boasting panoramic skyline vistas and private helipad.",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1400&q=80",
    location: "Manhattan, NY"
  },
  {
    id: 4,
    title: "Mediterranean Splendor",
    desc: "Timeless Provencal estate nestled amidst ancient olive groves and azure waters.",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1400&q=80",
    location: "Nice, France"
  }
]

// Real Estate Insights (Blog)
const INSIGHTS = [
  {
    id: 1,
    title: "Global Luxury Real Estate Market Trends: 2026 Analysis",
    category: "Market Report",
    date: "June 2026",
    excerpt: "Discover the shifting behaviors of ultra-high-net-worth buyers and the rise of boutique smart sanctuaries in international financial hubs.",
    image: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    title: "The Definitive Investment Guide to Coastal Properties",
    category: "Advisory",
    date: "May 2026",
    excerpt: "Analyzing environmental sustainability factors, premium appreciation matrices, and micro-locations yielding the highest luxury yields.",
    image: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    title: "Buying Waterfront Properties: Navigating Legal and Design Hurdles",
    category: "Insights",
    date: "April 2026",
    excerpt: "Expert insights on marine boundaries, modern seawall preservation, and coastal architectural requirements for modern luxury builds.",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    title: "Sophisticated Real Estate ROI Strategies for Family Offices",
    category: "Wealth Strategy",
    date: "March 2026",
    excerpt: "How elite generational trusts leverage luxury residential real estate as a stabilizing vehicle during complex macroeconomic environments.",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80"
  }
]

// Testimonials
const TESTIMONIALS = [
  {
    id: 1,
    name: "Sir Alistair Sterling",
    location: "London, UK",
    quote: "Aurora's commitment to absolute confidentiality, combined with their access to off-market portfolios, made our transition to Bel Air flawlessly elegant. They represent the pinnacle of real estate consultancy.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: 2,
    name: "Elena Rostova",
    location: "Geneva, Switzerland",
    quote: "An extraordinary experience from start to finish. Their comprehensive understanding of architectural history and asset value appreciation ensures they are not just agents, but true investment partners.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: 3,
    name: "Marcus Vance",
    location: "New York, USA",
    quote: "They understand the value of time. No generic property tours, only curated showings that perfectly matched our design aesthetic and lifestyle objectives. Truly a world-class boutique service.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
  }
]

export default function App() {
  // Navigation & UI state
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [consultationModalOpen, setConsultationModalOpen] = useState(false)
  
  // Search parameters state
  const [searchLocation, setSearchLocation] = useState("")
  const [searchType, setSearchType] = useState("")
  const [searchBudget, setSearchBudget] = useState("")
  const [searchBeds, setSearchBeds] = useState("")
  const [filteredProperties, setFilteredProperties] = useState(PROPERTIES)
  const [searchClicked, setSearchClicked] = useState(false)

  // Testimonials slide state
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  // References for scroll animations
  const horizontalSectionRef = useRef(null)
  const statsSectionRef = useRef(null)
  const whySectionRef = useRef(null)

  // Form submission feedback state
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    propertyInterest: "Buying",
    timeframe: "Immediate",
    message: ""
  })

  // Track scrolling to toggle transparent -> solid white header
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Initialize Lenis smooth scroll and GSAP animations
  useEffect(() => {
    // Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.1
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    // GSAP ScrollTrigger for Animated Counters (Stats Section)
    const statsCounters = gsap.utils.toArray('.stat-counter')
    statsCounters.forEach((counter) => {
      const targetVal = parseFloat(counter.getAttribute('data-target'))
      const isCurrency = counter.getAttribute('data-type') === 'currency'
      const suffix = counter.getAttribute('data-suffix') || ''
      const prefix = isCurrency ? '$' : ''

      gsap.fromTo(counter, 
        { textContent: 0 }, 
        {
          textContent: targetVal,
          duration: 2.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: statsSectionRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none'
          },
          snap: { textContent: 0.1 },
          onUpdate: function () {
            const rawVal = parseFloat(counter.textContent)
            if (isCurrency) {
              counter.textContent = `${prefix}${rawVal.toFixed(1)}${suffix}`
            } else {
              counter.textContent = `${prefix}${Math.floor(rawVal)}${suffix}`
            }
          }
        }
      )
    })

    // GSAP ScrollTrigger for Animated Counters (Why Section)
    const whyCounters = gsap.utils.toArray('.why-counter')
    whyCounters.forEach((counter) => {
      const targetVal = parseInt(counter.getAttribute('data-target'), 10)
      const suffix = counter.getAttribute('data-suffix') || ''

      gsap.fromTo(counter,
        { textContent: 0 },
        {
          textContent: targetVal,
          duration: 2.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: whySectionRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none'
          },
          snap: { textContent: 1 },
          onUpdate: function () {
            counter.textContent = `${Math.floor(parseFloat(counter.textContent))}${suffix}`
          }
        }
      )
    })

    // GSAP Horizontal Scroll Showcase Gallery
    const slides = gsap.utils.toArray('.showcase-slide')
    if (slides.length > 0) {
      let scrollTween = gsap.to(slides, {
        xPercent: -100 * (slides.length - 1),
        ease: 'none',
        scrollTrigger: {
          trigger: horizontalSectionRef.current,
          pin: true,
          scrub: 1.2,
          start: 'top top',
          end: () => `+=${horizontalSectionRef.current.offsetHeight * 2.5}`,
          invalidateOnRefresh: true
        }
      })

      // Clean up GSAP
      return () => {
        scrollTween.scrollTrigger?.kill()
        scrollTween.kill()
        lenis.destroy()
      }
    }

    return () => {
      lenis.destroy()
    }
  }, [])

  // Property Search Handler
  const handleSearch = (e) => {
    e.preventDefault()
    setSearchClicked(true)
    
    const filtered = PROPERTIES.filter(property => {
      const matchesLocation = searchLocation === "" || 
        property.location.toLowerCase().includes(searchLocation.toLowerCase())
      
      const matchesType = searchType === "" || 
        property.type.toLowerCase() === searchType.toLowerCase()
      
      const matchesBeds = searchBeds === "" || 
        property.beds >= parseInt(searchBeds, 10)
      
      // Parse pricing for budget matching
      const priceNum = parseInt(property.price.replace(/[$,]/g, ''), 10)
      let matchesBudget = true
      if (searchBudget !== "") {
        const budgetLimit = parseInt(searchBudget, 10)
        matchesBudget = priceNum <= budgetLimit
      }

      return matchesLocation && matchesType && matchesBeds && matchesBudget
    })

    setFilteredProperties(filtered)

    // Smooth scroll down to Featured Properties after search to show results
    const featuredSection = document.getElementById('properties')
    if (featuredSection) {
      setTimeout(() => {
        featuredSection.scrollIntoView({ behavior: 'smooth' })
      }, 300)
    }
  }

  // Reset Filters
  const handleResetSearch = () => {
    setSearchLocation("")
    setSearchType("")
    setSearchBudget("")
    setSearchBeds("")
    setFilteredProperties(PROPERTIES)
    setSearchClicked(false)
  }

  // Handle Form Submission
  const handleFormSubmit = (e) => {
    e.preventDefault()
    setFormSubmitted(true)
    setTimeout(() => {
      setFormSubmitted(false)
      setConsultationModalOpen(false)
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        propertyInterest: "Buying",
        timeframe: "Immediate",
        message: ""
      })
    }, 3000)
  }

  // Handle Testimonial Navigation
  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length)
  }

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  }

  return (
    <div className="min-h-screen bg-soft-ivory text-rich-charcoal selection:bg-luxury-gold selection:text-pure-white font-sans antialiased relative">
      
      {/* ------------------ NAVBAR ------------------ */}
      <nav className={`fixed top-4 lg:top-6 left-1/2 -translate-x-1/2 w-[92%] max-w-[1200px] z-50 transition-all duration-500 ease-out border rounded-full ${
        isScrolled 
          ? 'bg-pure-white/95 backdrop-blur-md border-light-gray py-3 shadow-lg text-rich-charcoal' 
          : 'bg-black/25 backdrop-blur-sm border-pure-white/10 py-4 text-pure-white shadow-md'
      }`}>
        <div className="w-full px-6 lg:px-10 flex items-center justify-between">
          
          {/* Logo Brand Left */}
          <a href="#" className="flex items-center space-x-3 group">
            <span className={`w-9 h-9 flex items-center justify-center border font-serif text-lg font-semibold tracking-widest transition-all duration-500 ${
              isScrolled 
                ? 'border-rich-charcoal text-rich-charcoal group-hover:bg-rich-charcoal group-hover:text-pure-white' 
                : 'border-pure-white text-pure-white group-hover:bg-pure-white group-hover:text-rich-charcoal'
            }`}>
              A
            </span>
            <div className="flex flex-col">
              <span className={`font-serif tracking-[0.25em] text-sm lg:text-base font-semibold leading-tight transition-colors duration-500 ${
                isScrolled ? 'text-rich-charcoal' : 'text-pure-white'
              }`}>
                AURORA
              </span>
              <span className="text-[8px] tracking-[0.4em] uppercase font-light leading-none text-luxury-gold">
                REAL ESTATE
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-8">
            {["Home", "Properties", "Buy", "Sell", "Developments", "About", "Contact"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className={`text-xs uppercase tracking-[0.2em] font-semibold transition-colors duration-300 relative py-1 hover:text-luxury-gold group ${
                  isScrolled ? 'text-rich-charcoal' : 'text-pure-white'
                }`}
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-luxury-gold transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Book Consultation CTA Button (Right) */}
          <div className="hidden lg:block">
            <button 
              onClick={() => setConsultationModalOpen(true)}
              className={`px-5 py-2 text-xs uppercase tracking-[0.2em] font-semibold border rounded-full transition-all duration-500 ease-out cursor-pointer ${
                isScrolled 
                  ? 'border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-pure-white' 
                  : 'border-pure-white text-pure-white hover:bg-luxury-gold hover:border-luxury-gold hover:text-pure-white'
              }`}
            >
              Book Consultation
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <button 
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 focus:outline-none"
            aria-label="Toggle menu"
          >
            <Menu className={`w-6 h-6 transition-colors duration-500 ${
              isScrolled ? 'text-rich-charcoal' : 'text-pure-white'
            }`} />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.4, ease: "easeOut" }}
            className="fixed inset-0 z-50 bg-rich-charcoal flex flex-col justify-between p-8 lg:hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-pure-white/10 pb-6">
              <span className="font-serif tracking-[0.2em] text-lg text-pure-white font-semibold">AURORA</span>
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-pure-white hover:text-luxury-gold transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Links */}
            <div className="flex flex-col space-y-6 my-auto">
              {["Home", "Properties", "Buy", "Sell", "Developments", "About", "Contact"].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-serif text-pure-white tracking-widest hover:text-luxury-gold transition-colors pl-2 border-l-2 border-transparent hover:border-luxury-gold"
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Bottom Section */}
            <div className="space-y-6 border-t border-pure-white/10 pt-6">
              <button 
                onClick={() => {
                  setMobileMenuOpen(false)
                  setConsultationModalOpen(true)
                }}
                className="w-full py-4 bg-luxury-gold text-pure-white text-xs uppercase tracking-[0.25em] font-medium text-center hover:bg-luxury-gold-hover transition-colors"
              >
                Book Consultation
              </button>
              <div className="flex justify-center space-x-6 text-pure-white/60">
                <a href="#" className="hover:text-luxury-gold transition-colors text-pure-white">
                  <svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                </a>
                <a href="#" className="hover:text-luxury-gold transition-colors text-pure-white">
                  <svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
                <a href="#" className="hover:text-luxury-gold transition-colors text-pure-white">
                  <svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* ------------------ HERO SECTION ------------------ */}
      <header id="home" className="relative min-h-screen flex flex-col justify-center bg-rich-charcoal overflow-hidden pt-28 lg:pt-36 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/hero-section.png')" }}>
        
        {/* Full-width Luxury Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-rich-charcoal/90 via-rich-charcoal/70 to-transparent z-0"></div>
        <div className="absolute inset-0 bg-black/35 z-0"></div>
        
        {/* Inner Text Wrapper */}
        <div className="max-w-[1400px] mx-auto w-full px-6 lg:px-12 z-10 py-16 lg:py-24 relative text-left">
          
          <div className="max-w-3xl flex flex-col items-start space-y-6 lg:space-y-8 text-pure-white">
            
            {/* Small Gold Label */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex items-center space-x-3"
            >
              <span className="w-8 h-[1px] bg-luxury-gold"></span>
              <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-luxury-gold">
                PREMIUM REAL ESTATE
              </span>
            </motion.div>

            {/* Massive Luxury Editorial Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[70px] xl:text-[80px] font-serif leading-[1.05] tracking-tight font-light max-w-2xl text-left my-0">
              <motion.span 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="block text-pure-white"
              >
                Extraordinary Homes.
              </motion.span>
              <motion.span 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="block text-pure-white/90 italic font-normal text-luxury-gold"
              >
                Exceptional Experiences.
              </motion.span>
            </h1>

            {/* Description Paragraph */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-pure-white/80 font-light text-sm sm:text-base md:text-lg leading-relaxed max-w-xl text-left"
            >
              Discover a curated collection of ultra-luxury villas, sky penthouses, waterfront sanctuaries, and prime development investments designed strictly for discerning buyers globally.
            </motion.p>

            {/* Hero Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-wrap gap-4 items-center w-full justify-start"
            >
              <a 
                href="#properties"
                className="px-8 py-3.5 bg-luxury-gold hover:bg-luxury-gold-hover text-pure-white text-xs uppercase tracking-[0.25em] font-semibold transition-all duration-500 ease-out shadow-lg shadow-black/30 hover:-translate-y-0.5"
              >
                Explore Properties
              </a>
              <a 
                href="#showcase"
                className="px-8 py-3.5 border border-pure-white/20 hover:border-luxury-gold hover:text-luxury-gold text-pure-white text-xs uppercase tracking-[0.25em] font-semibold transition-all duration-500 ease-out flex items-center gap-2"
              >
                View Collection <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </motion.div>
            
          </div>
          
          {/* Subtle floating architectural tag at bottom of hero */}
          <div className="absolute bottom-[-20px] right-12 z-20 hidden lg:block text-right">
            <span className="text-[8px] tracking-[0.3em] uppercase text-pure-white/40 block">LEGACY BLUEPRINT</span>
            <span className="text-[11px] tracking-[0.15em] text-pure-white/80 font-serif italic">The Obsidian Bay Villa, Malibu</span>
          </div>

        </div>

        {/* Soft decorative inner outline */}
        <div className="absolute inset-6 border border-pure-white/10 pointer-events-none z-10"></div>
      </header>


      {/* ------------------ FLOATING PROPERTY SEARCH PANEL ------------------ */}
      <section className="relative z-30 max-w-[1200px] mx-auto px-6 -mt-12 lg:-mt-20">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="bg-pure-white shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-light-gray p-8 lg:p-10"
        >
          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-8 items-end">
            
            {/* Location Filter */}
            <div className="flex flex-col space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-semibold text-rich-charcoal/40 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-luxury-gold" /> Location
              </label>
              <select 
                value={searchLocation} 
                onChange={(e) => setSearchLocation(e.target.value)}
                className="w-full bg-soft-ivory border-b border-light-gray py-2 px-3 text-xs uppercase tracking-wider focus:outline-none focus:border-luxury-gold transition-colors appearance-none font-medium"
              >
                <option value="">All Locations</option>
                <option value="Malibu">Malibu, California</option>
                <option value="Manhattan">Manhattan, New York</option>
                <option value="Los Angeles">Los Angeles, California</option>
                <option value="Aspen">Aspen, Colorado</option>
                <option value="Palm Springs">Palm Springs, California</option>
                <option value="French Riviera">French Riviera, France</option>
              </select>
            </div>

            {/* Property Type Filter */}
            <div className="flex flex-col space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-semibold text-rich-charcoal/40 flex items-center gap-1.5">
                <Home className="w-3.5 h-3.5 text-luxury-gold" /> Property Type
              </label>
              <select 
                value={searchType} 
                onChange={(e) => setSearchType(e.target.value)}
                className="w-full bg-soft-ivory border-b border-light-gray py-2 px-3 text-xs uppercase tracking-wider focus:outline-none focus:border-luxury-gold transition-colors appearance-none font-medium"
              >
                <option value="">All Types</option>
                <option value="Villa">Luxury Villa</option>
                <option value="Penthouse">Sky Penthouse</option>
                <option value="Lodge">Alpine Lodge</option>
              </select>
            </div>

            {/* Budget Filter */}
            <div className="flex flex-col space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-semibold text-rich-charcoal/40 flex items-center gap-1.5">
                <DollarSign className="w-3.5 h-3.5 text-luxury-gold" /> Max Budget
              </label>
              <select 
                value={searchBudget} 
                onChange={(e) => setSearchBudget(e.target.value)}
                className="w-full bg-soft-ivory border-b border-light-gray py-2 px-3 text-xs uppercase tracking-wider focus:outline-none focus:border-luxury-gold transition-colors appearance-none font-medium"
              >
                <option value="">No Limit</option>
                <option value="7000000">Up to $7.0M</option>
                <option value="10000000">Up to $10.0M</option>
                <option value="15000000">Up to $15.0M</option>
                <option value="25000000">Up to $25.0M</option>
              </select>
            </div>

            {/* Bedrooms Filter */}
            <div className="flex flex-col space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-semibold text-rich-charcoal/40 flex items-center gap-1.5">
                <BedDouble className="w-3.5 h-3.5 text-luxury-gold" /> Bedrooms (Min)
              </label>
              <select 
                value={searchBeds} 
                onChange={(e) => setSearchBeds(e.target.value)}
                className="w-full bg-soft-ivory border-b border-light-gray py-2 px-3 text-xs uppercase tracking-wider focus:outline-none focus:border-luxury-gold transition-colors appearance-none font-medium"
              >
                <option value="">Any</option>
                <option value="3">3+ Bedrooms</option>
                <option value="4">4+ Bedrooms</option>
                <option value="5">5+ Bedrooms</option>
                <option value="6">6+ Bedrooms</option>
              </select>
            </div>

            {/* Search Submit Button */}
            <div className="flex gap-2">
              <button 
                type="submit"
                className="w-full py-3.5 bg-rich-charcoal hover:bg-luxury-gold text-pure-white text-xs uppercase tracking-[0.25em] font-semibold transition-all duration-500 ease-out flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <Search className="w-4 h-4" /> Search
              </button>
              {searchClicked && (
                <button
                  type="button"
                  onClick={handleResetSearch}
                  title="Reset Search"
                  className="px-3 bg-light-gray hover:bg-luxury-gold/20 text-rich-charcoal hover:text-luxury-gold transition-colors flex items-center justify-center cursor-pointer"
                >
                  <ArrowRightLeft className="w-4 h-4" />
                </button>
              )}
            </div>

          </form>
        </motion.div>
      </section>


      {/* ------------------ TRUSTED BY SECTION (PARTNERS MARQUEE) ------------------ */}
      <section className="py-16 lg:py-24 bg-soft-ivory overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center mb-8">
          <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-luxury-gold">ASSOCIATED BRAND PARTNERS</span>
        </div>
        
        {/* Animated Marquee Container */}
        <div className="relative w-full flex overflow-x-hidden border-y border-light-gray py-8 bg-pure-white/50 backdrop-blur-sm">
          <div className="animate-marquee whitespace-nowrap flex items-center space-x-16 lg:space-x-24 shrink-0">
            {["Sotheby Inspired", "Luxury Estates", "Prime Developments", "Elite Capital", "Prestige Holdings"].map((partner, idx) => (
              <span 
                key={`${partner}-${idx}`} 
                className="text-lg lg:text-xl font-serif font-light tracking-[0.3em] text-rich-charcoal/50 hover:text-luxury-gold transition-colors duration-300"
              >
                {partner.toUpperCase()}
              </span>
            ))}
          </div>
          {/* Duplicate to create infinite loop effect */}
          <div className="animate-marquee whitespace-nowrap flex items-center space-x-16 lg:space-x-24 shrink-0" aria-hidden="true">
            {["Sotheby Inspired", "Luxury Estates", "Prime Developments", "Elite Capital", "Prestige Holdings"].map((partner, idx) => (
              <span 
                key={`${partner}-dup-${idx}`} 
                className="text-lg lg:text-xl font-serif font-light tracking-[0.3em] text-rich-charcoal/50 hover:text-luxury-gold transition-colors duration-300"
              >
                {partner.toUpperCase()}
              </span>
            ))}
          </div>
        </div>

        {/* CSS styles injected inline for Marquee */}
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-100%); }
          }
          .animate-marquee {
            animation: marquee 25s linear infinite;
          }
        `}} />
      </section>


      {/* ------------------ FEATURED PROPERTIES SECTION ------------------ */}
      <section id="properties" className="py-24 lg:py-32 bg-pure-white border-t border-light-gray">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          
          {/* Editorial Section Heading */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 lg:mb-20">
            <div className="space-y-4 max-w-2xl text-left">
              <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-luxury-gold block">
                CURATED PORTFOLIO
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-light tracking-tight leading-tight my-0">
                Featured Luxury Residences
              </h2>
            </div>
            <p className="text-rich-charcoal/50 text-sm font-light leading-relaxed max-w-xs mt-4 md:mt-0 text-left md:text-right border-l-2 md:border-l-0 md:border-r-2 border-luxury-gold pl-4 md:pl-0 md:pr-4">
              Hand-picked properties defined by uncompromising architectural scale, historic postcodes, and bespoke aesthetic details.
            </p>
          </div>

          {/* Properties Grid */}
          {filteredProperties.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-light-gray bg-soft-ivory/55">
              <p className="font-serif italic text-lg text-rich-charcoal/65">No residences match your current search criteria.</p>
              <button 
                onClick={handleResetSearch}
                className="mt-6 px-6 py-2.5 bg-rich-charcoal hover:bg-luxury-gold text-pure-white text-xs uppercase tracking-widest font-semibold transition-colors"
              >
                Reset Search Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
              {filteredProperties.map((property) => (
                <motion.div 
                  key={property.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                  className="group flex flex-col justify-between border border-light-gray bg-soft-ivory/30"
                >
                  {/* Property Image Container */}
                  <div className="relative overflow-hidden aspect-[4/3] bg-rich-charcoal">
                    {/* Dark gradient shadow */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity z-10"></div>
                    
                    {/* Main Image */}
                    <img 
                      src={property.image} 
                      alt={property.name} 
                      className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                      loading="lazy"
                    />

                    {/* Luxury Gold Overlay reveal & hover details */}
                    <div className="absolute top-4 right-4 bg-rich-charcoal/70 backdrop-blur-md px-3 py-1.5 border border-pure-white/10 z-20">
                      <span className="text-[10px] tracking-widest text-luxury-gold font-medium uppercase">{property.type}</span>
                    </div>

                    {/* Quick view button overlay */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20">
                      <div className="w-12 h-12 bg-pure-white flex items-center justify-center shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <ArrowUpRight className="w-5 h-5 text-luxury-gold" />
                      </div>
                    </div>
                  </div>

                  {/* Card Content details */}
                  <div className="p-8 text-left space-y-6">
                    <div className="space-y-2">
                      <span className="text-[9px] uppercase tracking-[0.25em] font-semibold text-luxury-gold block">
                        {property.category}
                      </span>
                      <h3 className="text-xl font-serif font-light text-rich-charcoal group-hover:text-luxury-gold transition-colors duration-300 truncate my-0">
                        {property.name}
                      </h3>
                      <p className="text-xs text-rich-charcoal/50 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-luxury-gold shrink-0" /> {property.location}
                      </p>
                    </div>

                    {/* Interior Details Strip */}
                    <div className="grid grid-cols-3 gap-2 border-y border-light-gray py-4 text-[10px] uppercase tracking-widest text-rich-charcoal/60 font-medium">
                      <span className="flex items-center gap-1.5 justify-start">
                        <BedDouble className="w-3.5 h-3.5 text-luxury-gold shrink-0" /> {property.beds} Beds
                      </span>
                      <span className="flex items-center gap-1.5 justify-center">
                        <Bath className="w-3.5 h-3.5 text-luxury-gold shrink-0" /> {property.baths} Baths
                      </span>
                      <span className="flex items-center gap-1.5 justify-end">
                        <Maximize className="w-3.5 h-3.5 text-luxury-gold shrink-0" /> {property.area}
                      </span>
                    </div>

                    {/* Price and Action Row */}
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-lg font-serif font-semibold text-rich-charcoal tracking-wide">
                        {property.price}
                      </span>
                      <button 
                        onClick={() => {
                          setFormData(prev => ({
                            ...prev, 
                            message: `I would like to inquire about the property: "${property.name}" in ${property.location}.`
                          }))
                          setConsultationModalOpen(true)
                        }}
                        className="text-[10px] uppercase tracking-[0.25em] font-bold text-luxury-gold flex items-center gap-1.5 hover:text-rich-charcoal transition-colors cursor-pointer"
                      >
                        Inquire <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>


      {/* ------------------ WHY CHOOSE AURORA SECTION ------------------ */}
      <section id="sell" ref={whySectionRef} className="py-24 lg:py-32 bg-soft-ivory border-y border-light-gray">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column Architecture Close-up Image */}
          <div className="col-span-1 lg:col-span-6 relative">
            <div className="absolute inset-0 border border-luxury-gold/20 -translate-x-4 -translate-y-4 pointer-events-none z-0"></div>
            <div className="relative overflow-hidden aspect-[4/5] bg-rich-charcoal shadow-xl z-10">
              <img 
                src="/why_choose_us.png" 
                alt="Luxury Modern Villa Entrance Detail" 
                className="w-full h-full object-cover transition-transform duration-10000 hover:scale-105"
                loading="lazy"
              />
            </div>
            {/* Elegant overlay card floating */}
            <div className="absolute -bottom-8 -right-4 lg:-right-8 bg-rich-charcoal p-8 text-pure-white z-20 max-w-xs shadow-2xl text-left border-l border-luxury-gold">
              <span className="text-3xl lg:text-4xl font-serif font-bold text-luxury-gold block mb-2 why-counter" data-target="98" data-suffix="%">98%</span>
              <p className="text-[10px] uppercase tracking-[0.2em] text-pure-white/60 font-semibold mb-0 leading-relaxed">
                Client Satisfaction Index among Family Offices & Discerning Trustees.
              </p>
            </div>
          </div>

          {/* Right Column Text Content */}
          <div className="col-span-1 lg:col-span-6 flex flex-col justify-center items-start text-left space-y-8 pl-0 lg:pl-8">
            
            <div className="space-y-4">
              <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-luxury-gold block">THE ART OF LIVING</span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-light tracking-tight my-0 leading-tight">
                Why Discerning Investors Trust Aurora
              </h2>
            </div>
            
            <p className="text-rich-charcoal/60 font-light text-sm sm:text-base leading-relaxed max-w-xl">
              We transcend standard transactional brokerage. Aurora operates as an elite real estate consultancy, advising private wealth funds, institutional investors, and royal estates on luxury real estate assets globally.
            </p>

            {/* List of Features */}
            <div className="space-y-6 w-full max-w-lg">
              {[
                { title: "Exclusive Off-Market Listings", desc: "Access premium residential assets and legacy properties completely absent from public indices." },
                { title: "Global Buyer & Elite Network", desc: "Connect properties instantly with private wealth funds, royal estates, and sovereign wealth syndicates." },
                { title: "Bespoke Investment Advisory", desc: "Complex cross-border capital structure advice, offshore trust integrations, and tax-yield optimization." },
                { title: "Luxury Market Intelligence", desc: "Hyper-localized analytics predicting shifts in global metropolitan postcodes and premium coastal reserves." },
                { title: "End-to-End Concierge Services", desc: "White-glove coordination of luxury architects, legal dynasties, structural specialists, and interior houses." }
              ].map((feature, i) => (
                <div key={i} className="flex gap-4 items-start border-l border-luxury-gold/40 pl-6 py-1 hover:border-luxury-gold transition-colors duration-300">
                  <div className="space-y-1">
                    <h4 className="text-sm uppercase tracking-wider font-semibold text-rich-charcoal">{feature.title}</h4>
                    <p className="text-xs font-light text-rich-charcoal/65 leading-relaxed">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Minor Counter Stats Strip */}
            <div className="grid grid-cols-2 gap-8 w-full border-t border-light-gray pt-8 mt-4 text-left">
              <div>
                <span className="text-3xl lg:text-4xl font-serif font-bold text-luxury-gold block why-counter" data-target="500" data-suffix="+">500+</span>
                <span className="text-[10px] uppercase tracking-widest text-rich-charcoal/50 font-bold block mt-1">Luxury Homes Transacted</span>
              </div>
              <div>
                <span className="text-3xl lg:text-4xl font-serif font-bold text-luxury-gold block why-counter" data-target="15" data-suffix="+">15+</span>
                <span className="text-[10px] uppercase tracking-widest text-rich-charcoal/50 font-bold block mt-1">Years of Generational Trust</span>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* ------------------ PROPERTY CATEGORIES SECTION ------------------ */}
      <section id="developments" className="py-24 lg:py-32 bg-pure-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          
          <div className="max-w-2xl mx-auto space-y-4 mb-16 lg:mb-20">
            <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-luxury-gold block">
              PORTFOLIO ARCHETYPES
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-light tracking-tight my-0">
              Explore Property Categories
            </h2>
            <div className="w-12 h-[1px] bg-luxury-gold mx-auto mt-4"></div>
          </div>

          {/* Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[
              { name: "Luxury Villas", count: "14 Properties", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" },
              { name: "Beachfront Homes", count: "8 Properties", image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80" },
              { name: "Penthouse Residences", count: "6 Properties", image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80" },
              { name: "Investment Properties", count: "12 Properties", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80" },
              { name: "Commercial Real Estate", count: "5 Properties", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80" },
              { name: "New Developments", count: "9 Properties", image: "https://images.unsplash.com/photo-1504297050568-910d24c426d3?auto=format&fit=crop&w=800&q=80" }
            ].map((cat, idx) => (
              <div 
                key={idx}
                onClick={() => {
                  setSearchLocation("")
                  setSearchType("")
                  setSearchBudget("")
                  setSearchBeds("")
                  // Filter local properties based on category matching
                  const match = PROPERTIES.filter(p => p.category === cat.name)
                  setFilteredProperties(match.length > 0 ? match : PROPERTIES)
                  
                  const featuredSection = document.getElementById('properties')
                  if (featuredSection) featuredSection.scrollIntoView({ behavior: 'smooth' })
                }}
                className="group relative h-[320px] overflow-hidden cursor-pointer bg-rich-charcoal shadow-md"
              >
                {/* Background Image */}
                <img 
                  src={cat.image} 
                  alt={cat.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110 opacity-70 group-hover:opacity-50"
                  loading="lazy"
                />
                
                {/* Gradient Shadows */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent z-10"></div>
                
                {/* Gold Highlight Border on hover */}
                <div className="absolute inset-4 border border-luxury-gold/0 group-hover:border-luxury-gold/30 transition-all duration-700 pointer-events-none z-20"></div>

                {/* Text Content overlay bottom-left */}
                <div className="absolute bottom-6 left-6 text-left z-20 space-y-1">
                  <span className="text-[9px] uppercase tracking-[0.25em] font-semibold text-luxury-gold block">
                    {cat.count}
                  </span>
                  <h3 className="text-xl lg:text-2xl font-serif text-pure-white font-light tracking-wide my-0">
                    {cat.name}
                  </h3>
                </div>

                {/* Floating Gold Overlay Arrow top-right */}
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-500 z-20">
                  <ArrowUpRight className="w-5 h-5 text-luxury-gold" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* ------------------ INTERACTIVE PROPERTY SHOWCASE (GSAP PINNED HORIZONTAL SCROLL) ------------------ */}
      <section id="showcase" ref={horizontalSectionRef} className="relative bg-rich-charcoal overflow-hidden select-none block">
        
        {/* Outer Container (Pinned by ScrollTrigger) */}
        <div className="showcase-container w-[400vw] h-screen flex flex-nowrap items-stretch relative">
          
          {SHOWCASE_GALLERY.map((slide, index) => (
            <div 
              key={slide.id}
              className="showcase-slide w-screen h-full flex-shrink-0 flex flex-col lg:flex-row items-stretch relative"
            >
              {/* Left text pane (cinematic panel) */}
              <div className="w-full lg:w-[40%] bg-rich-charcoal flex flex-col justify-between p-8 lg:p-20 text-left text-pure-white border-r border-pure-white/10 relative z-20">
                
                {/* Header detail */}
                <div className="flex justify-between items-center border-b border-pure-white/10 pb-6">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-luxury-gold font-semibold">
                    CINEMATIC SHOWCASE {index + 1}/{SHOWCASE_GALLERY.length}
                  </span>
                  <span className="text-xs font-serif text-pure-white/50">{slide.location}</span>
                </div>

                {/* Main Headline */}
                <div className="space-y-6 my-auto">
                  <h3 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-light leading-tight tracking-tight my-0">
                    {slide.title}
                  </h3>
                  <div className="w-16 h-[1px] bg-luxury-gold"></div>
                  <p className="text-pure-white/70 font-light text-sm sm:text-base leading-relaxed max-w-sm">
                    {slide.desc}
                  </p>
                </div>

                {/* Footer action button */}
                <div className="pt-6 border-t border-pure-white/10">
                  <button 
                    onClick={() => {
                      setFormData(prev => ({
                        ...prev,
                        message: `Inquiring regarding Cinematic Showcase property: "${slide.title}" in ${slide.location}.`
                      }))
                      setConsultationModalOpen(true)
                    }}
                    className="group text-[10px] uppercase tracking-[0.25em] font-bold text-luxury-gold hover:text-pure-white transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    Schedule Private Viewing 
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Right image pane */}
              <div className="w-full lg:w-[60%] h-full relative overflow-hidden bg-rich-charcoal">
                <div className="absolute inset-0 bg-rich-charcoal/15 z-10 pointer-events-none"></div>
                <img 
                  src={slide.image} 
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
                
                {/* Premium floating glass indicator */}
                <div className="absolute bottom-10 right-10 z-20 bg-rich-charcoal/80 backdrop-blur-md px-6 py-4 border border-pure-white/10 hidden md:block text-left">
                  <span className="text-[8px] uppercase tracking-[0.3em] text-luxury-gold block font-semibold mb-1">DESIGN CODE</span>
                  <span className="text-xs uppercase tracking-widest text-pure-white font-mono">AURORA-{slide.id}009X</span>
                </div>
              </div>

            </div>
          ))}

        </div>
      </section>


      {/* ------------------ ABOUT COMPANY SECTION ------------------ */}
      <section id="about" className="py-24 lg:py-32 bg-soft-ivory border-b border-light-gray">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Left Column Content */}
          <div className="col-span-1 lg:col-span-7 flex flex-col justify-center items-start text-left space-y-8">
            
            <div className="space-y-4">
              <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-luxury-gold block">
                CULTURE & GENERATIONAL TRUST
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-light tracking-tight my-0 leading-tight">
                Crafting Exceptional Real Estate Experiences
              </h2>
            </div>

            <p className="text-rich-charcoal/65 font-light text-sm sm:text-base leading-relaxed">
              Established as an international private partnership, Aurora Real Estate acts as a beacon of stability and absolute luxury in the property world. We operate with strict client fiduciary trust, helping family conglomerates, sovereign executives, and architectural collectors secure premier spaces.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 w-full border-t border-light-gray pt-8">
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-widest text-luxury-gold font-bold block">OUR PHILOSOPHY</span>
                <p className="text-xs font-light text-rich-charcoal/60 leading-relaxed">
                  We believe real estate is not merely a balance sheet asset, but the physical curation of a generational legacy, an private harbor of architectural peace.
                </p>
              </div>
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-widest text-luxury-gold font-bold block">OUR REACH</span>
                <p className="text-xs font-light text-rich-charcoal/60 leading-relaxed">
                  Headquartered in Zurich, with bespoke architectural hubs in London, New York, Malibu, and Geneva, coordinating elite properties on a cross-border matrix.
                </p>
              </div>
            </div>

            {/* Signature style block */}
            <div className="pt-6 border-t border-light-gray w-full flex items-center justify-between">
              <div>
                <span className="font-serif italic text-lg text-rich-charcoal/80 block">A. Sterling Senior</span>
                <span className="text-[9px] uppercase tracking-widest text-rich-charcoal/40 font-semibold block">Founder & Managing Partner</span>
              </div>
              <span className="text-3xl font-serif font-light text-luxury-gold/50 tracking-wider">A u r o r a</span>
            </div>

          </div>

          {/* Right Column Founder Portrait */}
          <div className="col-span-1 lg:col-span-5 relative">
            <div className="absolute inset-0 border border-luxury-gold/20 translate-x-4 translate-y-4 pointer-events-none z-0"></div>
            <div className="relative overflow-hidden aspect-[4/5] bg-rich-charcoal shadow-2xl z-10">
              <img 
                src="/founder.png" 
                alt="Alistair Sterling, Founder of Aurora Real Estate" 
                className="w-full h-full object-cover transition-transform duration-1000 ease-out hover:scale-105"
                loading="lazy"
              />
            </div>
            {/* Minimal tag floating */}
            <div className="absolute bottom-6 left-6 bg-pure-white/95 backdrop-blur-sm py-3 px-5 z-20 text-left shadow-lg border-l border-luxury-gold">
              <span className="text-[8px] uppercase tracking-[0.2em] text-rich-charcoal/50 block font-semibold leading-none">SENIOR PARTNERSHIP</span>
              <span className="text-xs tracking-wider text-rich-charcoal font-serif italic mt-1 block">Zürich Office, Switzerland</span>
            </div>
          </div>

        </div>
      </section>


      {/* ------------------ CLIENT TESTIMONIALS SECTION ------------------ */}
      <section className="py-24 lg:py-32 bg-pure-white">
        <div className="max-w-[1000px] mx-auto px-6 text-center">
          
          <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-luxury-gold block mb-4">
            CLIENT VOUCHERS
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-light tracking-tight my-0 mb-12">
            The Trust of Discerning Buyers
          </h2>

          {/* Testimonial Active Slide Container */}
          <div className="relative border border-light-gray bg-soft-ivory/25 px-8 py-12 lg:px-16 lg:py-20 shadow-sm min-h-[300px] flex flex-col justify-between">
            
            {/* Quote Icon Background ornament */}
            <span className="absolute top-4 left-6 text-8xl font-serif text-luxury-gold/10 pointer-events-none select-none">“</span>
            
            {/* Rating Stars */}
            <div className="flex justify-center space-x-1.5 mb-6 z-10">
              {[...Array(TESTIMONIALS[activeTestimonial].rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-luxury-gold text-luxury-gold" />
              ))}
            </div>

            {/* Testimonial Text */}
            <p className="text-base sm:text-lg lg:text-xl font-serif italic leading-relaxed text-rich-charcoal/80 max-w-3xl mx-auto z-10 text-center">
              "{TESTIMONIALS[activeTestimonial].quote}"
            </p>

            {/* Client Profile details */}
            <div className="flex items-center justify-center space-x-4 mt-8 z-10">
              <img 
                src={TESTIMONIALS[activeTestimonial].image} 
                alt={TESTIMONIALS[activeTestimonial].name} 
                className="w-12 h-12 rounded-none border border-luxury-gold/50 object-cover"
              />
              <div className="text-left">
                <span className="text-xs uppercase tracking-widest text-rich-charcoal font-bold block">{TESTIMONIALS[activeTestimonial].name}</span>
                <span className="text-[9px] uppercase tracking-widest text-rich-charcoal/40 font-semibold block">{TESTIMONIALS[activeTestimonial].location}</span>
              </div>
            </div>

            {/* Nav Arrows */}
            <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-2 md:-px-8 pointer-events-none">
              <button 
                onClick={prevTestimonial}
                className="w-10 h-10 bg-pure-white border border-light-gray hover:border-luxury-gold text-rich-charcoal hover:text-luxury-gold transition-colors flex items-center justify-center pointer-events-auto shadow-md cursor-pointer"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={nextTestimonial}
                className="w-10 h-10 bg-pure-white border border-light-gray hover:border-luxury-gold text-rich-charcoal hover:text-luxury-gold transition-colors flex items-center justify-center pointer-events-auto shadow-md cursor-pointer"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2.5 mt-8">
            {TESTIMONIALS.map((_, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveTestimonial(idx)}
                className={`w-2.5 h-2.5 border border-luxury-gold transition-colors cursor-pointer ${
                  activeTestimonial === idx ? 'bg-luxury-gold' : 'bg-transparent'
                }`}
              ></button>
            ))}
          </div>

        </div>
      </section>


      {/* ------------------ INSIGHTS BLOG SECTION ------------------ */}
      <section className="py-24 lg:py-32 bg-soft-ivory border-t border-light-gray">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 lg:mb-20">
            <div className="space-y-4 text-left">
              <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-luxury-gold block">
                EDITORIAL JOURNAL
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-light tracking-tight my-0">
                Real Estate Insights
              </h2>
            </div>
            <a 
              href="#"
              className="text-[10px] uppercase tracking-[0.25em] font-bold text-luxury-gold hover:text-rich-charcoal transition-colors border-b border-luxury-gold pb-1.5 mt-4 md:mt-0 flex items-center gap-1.5 self-start"
            >
              Browse Full Journal <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Blog Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {INSIGHTS.map((item) => (
              <a 
                key={item.id}
                href="#"
                className="group flex flex-col justify-between border border-light-gray bg-pure-white p-6 shadow-sm hover:shadow-lg transition-all duration-500 ease-out text-left"
              >
                <div className="space-y-4">
                  {/* Aspect image placeholder */}
                  <div className="relative overflow-hidden aspect-[16/10] bg-rich-charcoal mb-4">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  
                  {/* Category & Date */}
                  <div className="flex items-center justify-between text-[8px] uppercase tracking-[0.2em] font-bold text-luxury-gold">
                    <span>{item.category}</span>
                    <span className="text-rich-charcoal/40 font-medium">{item.date}</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-base lg:text-lg font-serif font-light leading-snug text-rich-charcoal group-hover:text-luxury-gold transition-colors duration-300 my-0">
                    {item.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-xs font-light text-rich-charcoal/60 leading-relaxed line-clamp-3">
                    {item.excerpt}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-light-gray flex items-center justify-between text-[9px] uppercase tracking-widest font-bold text-rich-charcoal/40 group-hover:text-luxury-gold transition-colors duration-300">
                  <span>Read Article</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </a>
            ))}
          </div>

        </div>
      </section>


      {/* ------------------ STATISTICS SECTION ------------------ */}
      <section ref={statsSectionRef} className="py-24 lg:py-32 bg-rich-charcoal text-pure-white relative overflow-hidden">
        
        {/* Background mesh grid details */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute inset-y-0 left-1/4 w-[1px] bg-pure-white"></div>
          <div className="absolute inset-y-0 left-2/4 w-[1px] bg-pure-white"></div>
          <div className="absolute inset-y-0 left-3/4 w-[1px] bg-pure-white"></div>
        </div>

        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10 text-center">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
            
            {/* Stat 1 */}
            <div className="space-y-4">
              <span className="text-4xl lg:text-5xl font-serif font-bold text-luxury-gold tracking-wide block stat-counter" data-target="1.2" data-type="currency" data-suffix="B+">
                $1.2B+
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-pure-white/50 block">
                Property Transactions
              </span>
            </div>

            {/* Stat 2 */}
            <div className="space-y-4">
              <span className="text-4xl lg:text-5xl font-serif font-bold text-luxury-gold tracking-wide block stat-counter" data-target="500" data-suffix="+">
                500+
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-pure-white/50 block">
                Luxury Properties Sold
              </span>
            </div>

            {/* Stat 3 */}
            <div className="space-y-4">
              <span className="text-4xl lg:text-5xl font-serif font-bold text-luxury-gold tracking-wide block stat-counter" data-target="15" data-suffix="+">
                15+
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-pure-white/50 block">
                Years of Excellence
              </span>
            </div>

            {/* Stat 4 */}
            <div className="space-y-4">
              <span className="text-4xl lg:text-5xl font-serif font-bold text-luxury-gold tracking-wide block stat-counter" data-target="40" data-suffix="+">
                40+
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-pure-white/50 block">
                Global Partners
              </span>
            </div>

          </div>

        </div>
      </section>


      {/* ------------------ CONSULTATION CTA SECTION ------------------ */}
      <section id="contact" className="relative py-32 lg:py-44 bg-rich-charcoal overflow-hidden">
        
        {/* Real image backdrop generated with dark gradient */}
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/cta_bg.png')" }}></div>
        <div className="absolute inset-0 bg-gradient-to-r from-rich-charcoal via-rich-charcoal/90 to-transparent lg:to-rich-charcoal/50 z-10"></div>
        <div className="absolute inset-0 bg-black/40 z-10"></div>

        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-20 text-left text-pure-white">
          <div className="max-w-2xl space-y-6 lg:space-y-8">
            
            <div className="space-y-4">
              <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-luxury-gold block">
                SCHEDULE A PRIVATE MEETING
              </span>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-light leading-[1.1] tracking-tight my-0">
                Let's Find Your Dream Property
              </h2>
            </div>

            <p className="text-pure-white/80 font-light text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl">
              Arrange a private, strictly confidential consultation with our international acquisition directors in Zürich, London, or Malibu.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button 
                onClick={() => setConsultationModalOpen(true)}
                className="px-10 py-4 bg-luxury-gold hover:bg-luxury-gold-hover text-pure-white text-xs uppercase tracking-[0.25em] font-semibold transition-all duration-500 shadow-xl cursor-pointer"
              >
                Book Private Consultation
              </button>
              <a 
                href="mailto:contact@aurorarealestate.com"
                className="px-10 py-4 border border-pure-white/20 hover:border-luxury-gold text-pure-white hover:text-luxury-gold text-xs uppercase tracking-[0.25em] font-semibold transition-colors flex items-center gap-2"
              >
                Direct Inquiry <Mail className="w-4 h-4" />
              </a>
            </div>

          </div>
        </div>
      </section>


      {/* ------------------ FOOTER ------------------ */}
      <footer className="bg-rich-charcoal text-pure-white border-t border-pure-white/10 pt-20 pb-10">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16">
          
          {/* Column 1 Logo & Description */}
          <div className="lg:col-span-4 space-y-6 text-left">
            <div className="flex items-center space-x-3">
              <span className="w-8 h-8 flex items-center justify-center border border-pure-white font-serif text-sm tracking-widest text-pure-white font-semibold">
                A
              </span>
              <div className="flex flex-col">
                <span className="font-serif tracking-[0.2em] text-sm font-semibold leading-tight text-pure-white">
                  AURORA
                </span>
                <span className="text-[7px] tracking-[0.4em] uppercase font-light text-luxury-gold leading-none">
                  REAL ESTATE
                </span>
              </div>
            </div>
            
            <p className="text-pure-white/60 font-light text-xs sm:text-sm leading-relaxed max-w-sm">
              An elite international partnership advising private individuals, royal families, and multi-generational trusts on high-yield real estate reserves and iconic architectural sanctuaries.
            </p>
          </div>

          {/* Column 2 Quick Links */}
          <div className="lg:col-span-2 space-y-4 text-left">
            <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-luxury-gold block mb-2">QUICK LINKS</span>
            <ul className="space-y-2.5 text-xs text-pure-white/70 font-light list-none p-0">
              <li><a href="#home" className="hover:text-luxury-gold transition-colors">Home</a></li>
              <li><a href="#properties" className="hover:text-luxury-gold transition-colors">Properties</a></li>
              <li><a href="#about" className="hover:text-luxury-gold transition-colors">About Us</a></li>
              <li><a href="#showcase" className="hover:text-luxury-gold transition-colors">Collections</a></li>
              <li><a href="#contact" className="hover:text-luxury-gold transition-colors">Schedule Meeting</a></li>
            </ul>
          </div>

          {/* Column 3 Services */}
          <div className="lg:col-span-2 space-y-4 text-left">
            <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-luxury-gold block mb-2">SERVICES</span>
            <ul className="space-y-2.5 text-xs text-pure-white/70 font-light list-none p-0">
              <li><a href="#sell" className="hover:text-luxury-gold transition-colors">Buying Acquisition</a></li>
              <li><a href="#sell" className="hover:text-luxury-gold transition-colors">Selling Brokerage</a></li>
              <li><a href="#sell" className="hover:text-luxury-gold transition-colors">Wealth Investments</a></li>
              <li><a href="#sell" className="hover:text-luxury-gold transition-colors">Property Management</a></li>
              <li><a href="#sell" className="hover:text-luxury-gold transition-colors">Off-Market Advisory</a></li>
            </ul>
          </div>

          {/* Column 4 Contact Details */}
          <div className="lg:col-span-4 space-y-4 text-left">
            <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-luxury-gold block mb-2">GLOBAL HQ</span>
            <ul className="space-y-3.5 text-xs text-pure-white/70 font-light list-none p-0">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-luxury-gold shrink-0 mt-0.5" />
                <span>Bahnhofstrasse 104, 8001 Zürich, Switzerland</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-luxury-gold shrink-0" />
                <span>+41 44 211 4000</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-luxury-gold shrink-0" />
                <span>contact@aurorarealestate.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar Details */}
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 border-t border-pure-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <span className="text-[10px] tracking-widest text-pure-white/40 uppercase">
            &copy; {new Date().getFullYear()} AURORA REAL ESTATE PARTNERSHIP. ALL RIGHTS RESERVED.
          </span>
          
          {/* Social icons */}
          <div className="flex items-center space-x-6 text-pure-white/60">
            <a href="#" className="hover:text-luxury-gold transition-colors">
              <svg className="w-4.5 h-4.5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="#" className="hover:text-luxury-gold transition-colors">
              <svg className="w-4.5 h-4.5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="#" className="hover:text-luxury-gold transition-colors">
              <svg className="w-4.5 h-4.5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
            <a href="#" className="hover:text-luxury-gold transition-colors">
              <svg className="w-4.5 h-4.5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/><polygon points="10 15 15 12 10 9"/></svg>
            </a>
          </div>
        </div>
      </footer>


      {/* ------------------ CONSULTATION MODAL DIALOG ------------------ */}
      <AnimatePresence>
        {consultationModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-rich-charcoal/80 backdrop-blur-md p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="bg-pure-white text-rich-charcoal w-full max-w-lg border border-light-gray p-8 lg:p-10 shadow-2xl relative"
            >
              {/* Close Button */}
              <button 
                onClick={() => setConsultationModalOpen(false)}
                className="absolute top-6 right-6 p-2 text-rich-charcoal/40 hover:text-luxury-gold transition-colors"
                aria-label="Close"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Form Content */}
              {formSubmitted ? (
                <div className="text-center py-12 space-y-6">
                  <div className="w-16 h-16 bg-luxury-gold/10 border border-luxury-gold rounded-none flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8 text-luxury-gold" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl font-light text-rich-charcoal my-0">Consultation Scheduled</h3>
                    <p className="text-sm font-light text-rich-charcoal/60 leading-relaxed">
                      A senior acquisition partner will reach out directly to coordinate a secure virtual conference or private meeting location.
                    </p>
                  </div>
                  <p className="text-[10px] tracking-[0.15em] text-luxury-gold uppercase font-mono">AURORA CLIENT INTAKE SECURE</p>
                </div>
              ) : (
                <div className="space-y-6 text-left">
                  
                  <div className="space-y-1">
                    <span className="text-[9px] uppercase tracking-[0.25em] font-semibold text-luxury-gold block">
                      SECURE CLIENT REGISTRATION
                    </span>
                    <h3 className="text-2xl font-serif font-light text-rich-charcoal my-0">
                      Book Private Consultation
                    </h3>
                  </div>

                  <form onSubmit={handleFormSubmit} className="space-y-5">
                    
                    {/* Name */}
                    <div className="space-y-1">
                      <label className="text-[9px] uppercase tracking-[0.2em] font-bold text-rich-charcoal/40">Full Name</label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({...prev, name: e.target.value}))}
                        placeholder="e.g. Sir Alistair Sterling" 
                        className="w-full bg-soft-ivory border-b border-light-gray py-2 px-3 text-xs focus:outline-none focus:border-luxury-gold transition-colors"
                      />
                    </div>

                    {/* Contact Strip */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Email */}
                      <div className="space-y-1">
                        <label className="text-[9px] uppercase tracking-[0.2em] font-bold text-rich-charcoal/40">Secure Email</label>
                        <input 
                          type="email" 
                          required
                          value={formData.email}
                          onChange={(e) => setFormData(prev => ({...prev, email: e.target.value}))}
                          placeholder="client@corporate.com" 
                          className="w-full bg-soft-ivory border-b border-light-gray py-2 px-3 text-xs focus:outline-none focus:border-luxury-gold transition-colors"
                        />
                      </div>
                      {/* Phone */}
                      <div className="space-y-1">
                        <label className="text-[9px] uppercase tracking-[0.2em] font-bold text-rich-charcoal/40">Fiduciary Contact (Phone)</label>
                        <input 
                          type="tel" 
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData(prev => ({...prev, phone: e.target.value}))}
                          placeholder="+41 44 211 4000" 
                          className="w-full bg-soft-ivory border-b border-light-gray py-2 px-3 text-xs focus:outline-none focus:border-luxury-gold transition-colors"
                        />
                      </div>
                    </div>

                    {/* Advisory Interest */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Intent */}
                      <div className="space-y-1">
                        <label className="text-[9px] uppercase tracking-[0.2em] font-bold text-rich-charcoal/40">Portfolio Intent</label>
                        <select 
                          value={formData.propertyInterest}
                          onChange={(e) => setFormData(prev => ({...prev, propertyInterest: e.target.value}))}
                          className="w-full bg-soft-ivory border-b border-light-gray py-2 px-2 text-xs focus:outline-none focus:border-luxury-gold transition-colors"
                        >
                          <option value="Buying">Buying & Acquisition</option>
                          <option value="Selling">Selling Brokerage</option>
                          <option value="Investments">Wealth Investments</option>
                          <option value="Management">Corporate Management</option>
                        </select>
                      </div>
                      {/* Timeframe */}
                      <div className="space-y-1">
                        <label className="text-[9px] uppercase tracking-[0.2em] font-bold text-rich-charcoal/40">Target Timeframe</label>
                        <select 
                          value={formData.timeframe}
                          onChange={(e) => setFormData(prev => ({...prev, timeframe: e.target.value}))}
                          className="w-full bg-soft-ivory border-b border-light-gray py-2 px-2 text-xs focus:outline-none focus:border-luxury-gold transition-colors"
                        >
                          <option value="Immediate">Immediate (0-30 Days)</option>
                          <option value="Quarterly">This Quarter</option>
                          <option value="Flexible">Generational/Flexible</option>
                        </select>
                      </div>
                    </div>

                    {/* Specific Message */}
                    <div className="space-y-1">
                      <label className="text-[9px] uppercase tracking-[0.2em] font-bold text-rich-charcoal/40">Acquisition Criteria / Message</label>
                      <textarea 
                        rows="3"
                        value={formData.message}
                        onChange={(e) => setFormData(prev => ({...prev, message: e.target.value}))}
                        placeholder="Detail specific location, square footage, design requirements, or portfolio needs..." 
                        className="w-full bg-soft-ivory border-b border-light-gray py-2 px-3 text-xs focus:outline-none focus:border-luxury-gold transition-colors resize-none"
                      ></textarea>
                    </div>

                    {/* Submit Button */}
                    <button 
                      type="submit"
                      className="w-full py-4 mt-2 bg-luxury-gold hover:bg-luxury-gold-hover text-pure-white text-xs uppercase tracking-[0.25em] font-semibold transition-colors cursor-pointer"
                    >
                      Initialize Client Onboarding
                    </button>

                    <div className="text-center pt-2">
                      <span className="text-[8px] text-rich-charcoal/40 tracking-wider flex items-center justify-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-luxury-gold shrink-0" /> End-to-end industry standard cryptography securing client inquiries.
                      </span>
                    </div>

                  </form>
                </div>
              )}

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  )
}
