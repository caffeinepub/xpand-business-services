import { FileText, LifeBuoy, MessageCircle, Search, Stamp } from "lucide-react";
import { motion } from "motion/react";

const steps = [
  {
    num: "01",
    icon: MessageCircle,
    title: "Free Consultation",
    desc: "We start with an in-depth discussion to understand your business goals, nationality, budget, and preferred setup type — at no cost.",
  },
  {
    num: "02",
    icon: Search,
    title: "Business Activity Selection",
    desc: "Our experts help you identify the right business activities, legal structure, and optimal jurisdiction — free zone or mainland — for your goals.",
  },
  {
    num: "03",
    icon: FileText,
    title: "License Application",
    desc: "We prepare and submit all required documentation to the relevant authorities, ensuring accuracy and compliance at every stage.",
  },
  {
    num: "04",
    icon: Stamp,
    title: "Visa & Bank Setup",
    desc: "Once your license is issued, we handle investor and employee visas, Emirates ID, and guide you through the bank account opening process.",
  },
  {
    num: "05",
    icon: LifeBuoy,
    title: "Ongoing Support",
    desc: "Our relationship doesn't end at setup. We offer renewal services, PRO support, and ongoing regulatory compliance assistance as your business grows.",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-overline">How It Works</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-4 mb-5">
            Your Business Setup Journey
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            A clear, structured process designed to take you from idea to
            operational business as smoothly and swiftly as possible.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line desktop */}
          <div className="hidden lg:block absolute top-14 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-center text-center group"
                data-ocid={`process.item.${i + 1}`}
              >
                {/* Step circle */}
                <div className="relative mb-6">
                  <div className="w-28 h-28 rounded-full card-surface border-2 border-border group-hover:border-gold/50 flex items-center justify-center transition-all duration-300 group-hover:shadow-gold">
                    <step.icon size={28} className="text-gold" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full btn-gold flex items-center justify-center text-xs font-bold">
                    {step.num}
                  </div>
                </div>
                <h3 className="font-display text-lg font-bold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
