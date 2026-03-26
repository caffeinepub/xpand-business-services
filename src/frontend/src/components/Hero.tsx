import { ArrowRight, CheckCircle, ChevronDown, Star } from "lucide-react";
import { motion } from "motion/react";

const stats = [
  { value: "500+", label: "Companies Setup" },
  { value: "10+", label: "Years Experience" },
  { value: "4.8★", label: "Google Rating" },
  { value: "100%", label: "Transparent Fees" },
];

const trustBadges = [
  { id: "ded-1", text: "Dubai DED Approved" },
  { id: "fz-1", text: "Free Zone Specialists" },
  { id: "adgm-1", text: "ADGM Licensed" },
  { id: "tf-1", text: "Trusted by Founders" },
  { id: "iso-1", text: "ISO Certified Process" },
  { id: "ss-1", text: "500+ Success Stories" },
  { id: "ded-2", text: "Dubai DED Approved" },
  { id: "fz-2", text: "Free Zone Specialists" },
  { id: "adgm-2", text: "ADGM Licensed" },
  { id: "tf-2", text: "Trusted by Founders" },
  { id: "iso-2", text: "ISO Certified Process" },
  { id: "ss-2", text: "500+ Success Stories" },
];

const avatars = [
  { initials: "SP", color: "bg-amber-600" },
  { initials: "SS", color: "bg-yellow-700" },
  { initials: "NM", color: "bg-amber-800" },
];

export default function Hero() {
  const handleScroll = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/hero-bg.dim_1600x900.jpg"
          alt=""
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[oklch(0.11_0.018_240/0.85)] via-[oklch(0.11_0.018_240/0.6)] to-[oklch(0.11_0.018_240/0.4)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <span className="section-overline inline-flex items-center gap-2">
                  <span className="w-8 h-px bg-gold" />
                  Dubai's Premier Business Setup Consultancy
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.08] tracking-tight"
              >
                Launch Your Business in{" "}
                <span className="gold-gradient-text">Dubai</span> with
                Confidence
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="text-muted-foreground text-lg leading-relaxed max-w-xl"
              >
                From company registration to visa processing and bank account
                opening — we handle every step of your Dubai business setup with
                transparency, speed, and expert guidance.
              </motion.p>

              {/* Rating strip */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="flex items-center gap-4"
              >
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      size={18}
                      className="star-gold fill-current"
                    />
                  ))}
                </div>
                <span className="text-foreground font-semibold">4.8</span>
                <span className="text-muted-foreground text-sm">
                  46 verified Google reviews
                </span>
              </motion.div>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.55 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <button
                  type="button"
                  onClick={() => handleScroll("#contact")}
                  className="btn-gold px-8 py-4 rounded-2xl text-base font-semibold flex items-center justify-center gap-2"
                  data-ocid="hero.primary_button"
                >
                  Get Free Consultation
                  <ArrowRight size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => handleScroll("#services")}
                  className="border border-border hover:border-gold/50 text-foreground px-8 py-4 rounded-2xl text-base font-medium transition-all duration-300 hover:bg-white/5"
                  data-ocid="hero.secondary_button"
                >
                  Explore Services
                </button>
              </motion.div>
            </div>

            {/* Right — Stats card */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="hidden lg:block"
            >
              <div className="glass-card rounded-3xl p-8 space-y-6 animate-float">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-muted-foreground text-sm">
                    Trusted by entrepreneurs across 40+ nationalities
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-5">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="bg-white/5 rounded-2xl p-5 border border-border hover:border-gold/30 transition-all"
                    >
                      <div className="font-display text-4xl font-bold gold-gradient-text mb-1">
                        {stat.value}
                      </div>
                      <div className="text-muted-foreground text-sm">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border pt-5">
                  <div className="flex items-center gap-3">
                    <CheckCircle
                      size={20}
                      className="text-gold flex-shrink-0"
                    />
                    <p className="text-muted-foreground text-sm">
                      "Their team is professional, transparent, and truly
                      supportive at every step."
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {avatars.map((a) => (
                    <div
                      key={a.initials}
                      className={`w-9 h-9 rounded-full ${a.color} flex items-center justify-center text-xs font-bold text-white border-2 border-background`}
                    >
                      {a.initials}
                    </div>
                  ))}
                  <span className="text-muted-foreground text-xs ml-2">
                    +43 happy clients
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Trust badge strip */}
      <div className="relative z-10 border-t border-border bg-[oklch(0.12_0.018_240/0.8)] backdrop-blur-sm overflow-hidden py-4">
        <div className="flex animate-scroll-left whitespace-nowrap">
          {trustBadges.map((badge) => (
            <span
              key={badge.id}
              className="inline-flex items-center gap-3 px-8 text-muted-foreground text-sm font-medium"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
              {badge.text}
            </span>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={() => handleScroll("#services")}
        className="absolute bottom-24 left-1/2 -translate-x-1/2 z-10 text-muted-foreground hover:text-gold transition-colors"
        aria-label="Scroll down"
      >
        <ChevronDown size={28} className="animate-bounce" />
      </button>
    </section>
  );
}
