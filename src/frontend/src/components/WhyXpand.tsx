import {
  Award,
  MapPin,
  ShieldCheck,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

const reasons = [
  {
    icon: Award,
    title: "Exceptional Professionalism",
    desc: "Our consultants bring deep, verified expertise in UAE commercial law and regulatory frameworks.",
  },
  {
    icon: ShieldCheck,
    title: "Honest & Transparent",
    desc: "No hidden fees, no surprises. We provide clear, upfront pricing and frank advice you can trust.",
  },
  {
    icon: Zap,
    title: "Efficient Process",
    desc: "We've streamlined every step of the setup journey to minimize wait times and maximize speed-to-market.",
  },
  {
    icon: Users,
    title: "Supportive Every Step",
    desc: "From day one to beyond incorporation, our team is your dedicated partner — always reachable, always responsive.",
  },
  {
    icon: MapPin,
    title: "Deep UAE Expertise",
    desc: "Based in the heart of Dubai, we have established relationships with all major free zones and government authorities.",
  },
];

const statBlocks = [
  { value: "500+", label: "Companies Incorporated" },
  { value: "40+", label: "Free Zones Covered" },
  { value: "4.8", label: "Average Client Rating" },
  { value: "10+", label: "Years in UAE Market" },
];

export default function WhyXpand() {
  return (
    <section
      id="why-xpand"
      className="py-28"
      style={{ background: "oklch(0.12 0.018 240)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-8"
          >
            <div>
              <span className="section-overline">Our Commitment</span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-4 leading-tight">
                Why Clients Trust{" "}
                <span className="gold-gradient-text">Xpand</span>
              </h2>
              <p className="text-muted-foreground text-lg mt-5 leading-relaxed">
                Over a decade of serving entrepreneurs from 40+ countries, we've
                built our reputation on a simple promise: complete honesty,
                relentless efficiency, and genuine care for your success.
              </p>
            </div>

            <div className="space-y-5">
              {reasons.map((reason, i) => (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors mt-0.5">
                    <reason.icon size={20} className="text-gold" />
                  </div>
                  <div>
                    <h4 className="text-foreground font-semibold mb-1">
                      {reason.title}
                    </h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {reason.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — Stats */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="space-y-6"
          >
            {/* Big stat card */}
            <div className="card-surface rounded-3xl p-8 border-gold/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
              <div className="relative">
                <TrendingUp size={32} className="text-gold mb-6" />
                <h3 className="font-display text-3xl font-bold text-foreground mb-3">
                  Proven Track Record
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  From solo entrepreneurs to multinational corporations, we've
                  guided hundreds of businesses through successful UAE launches.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {statBlocks.map((block) => (
                    <div
                      key={block.label}
                      className="bg-white/5 rounded-2xl p-4 border border-border"
                    >
                      <div className="font-display text-3xl font-bold gold-gradient-text">
                        {block.value}
                      </div>
                      <div className="text-muted-foreground text-xs mt-1">
                        {block.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quote card */}
            <div className="card-surface rounded-2xl p-6 border-l-4 border-l-gold">
              <p className="text-foreground/90 text-base leading-relaxed italic">
                "They are reliable, honest and operate with integrity. Highly
                recommended to anyone who is looking to start a new business
                setup in UAE."
              </p>
              <div className="flex items-center gap-3 mt-4">
                <div className="w-10 h-10 rounded-full bg-amber-700 flex items-center justify-center text-sm font-bold text-white">
                  SS
                </div>
                <div>
                  <div className="text-foreground text-sm font-semibold">
                    Swapna Soman
                  </div>
                  <div className="text-muted-foreground text-xs">
                    Verified Client
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
