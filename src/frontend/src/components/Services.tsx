import {
  Building2,
  ClipboardList,
  CreditCard,
  Globe,
  Landmark,
  Plane,
} from "lucide-react";
import { motion } from "motion/react";

const services = [
  {
    icon: Building2,
    title: "Business Setup",
    description:
      "End-to-end company formation in Dubai — from activity selection to trade license issuance. We handle the paperwork so you can focus on your vision.",
  },
  {
    icon: Globe,
    title: "Free Zone Licensing",
    description:
      "Access 40+ Dubai free zones with 100% foreign ownership, zero import/export duties, and full profit repatriation. We match you to the ideal free zone.",
  },
  {
    icon: Landmark,
    title: "Mainland Company Formation",
    description:
      "Establish a mainland LLC or branch with full access to the UAE market. Ideal for businesses targeting local government contracts and retail.",
  },
  {
    icon: ClipboardList,
    title: "PRO Services",
    description:
      "Expert government liaison services — license renewals, document attestation, Ministry approvals, and Emirates ID processing handled on your behalf.",
  },
  {
    icon: Plane,
    title: "Visa & Immigration",
    description:
      "Investor visas, employee visas, family sponsorship and Golden Visa assistance. Fast, compliant processing with status updates at every step.",
  },
  {
    icon: CreditCard,
    title: "Bank Account Opening",
    description:
      "Dedicated assistance with corporate bank account applications across UAE's leading banks. We prepare your documentation to maximize approval chances.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-overline">What We Offer</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-4 mb-5">
            Comprehensive Business Setup Services
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Everything you need to establish, license, and grow your business in
            Dubai — all under one roof.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="card-surface card-hover rounded-2xl p-7 space-y-4 group cursor-default"
              data-ocid={`services.item.${i + 1}`}
            >
              <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                <service.icon size={24} className="text-gold" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
