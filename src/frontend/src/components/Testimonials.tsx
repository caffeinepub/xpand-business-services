import { Quote, Star } from "lucide-react";
import { motion } from "motion/react";

const reviews = [
  {
    name: "Sajani Peiris",
    initials: "SP",
    color: "bg-amber-700",
    date: "7 months ago",
    rating: 5,
    text: "I am highly satisfied with the services provided by Xpand Business Services. Their team demonstrated exceptional professionalism and in-depth knowledge of business setup in Dubai. The entire process was handled efficiently, with clear communication throughout.",
  },
  {
    name: "Swapna Soman",
    initials: "SS",
    color: "bg-yellow-800",
    date: "7 months ago",
    rating: 5,
    text: "They are reliable, honest and operate with integrity. Highly recommended to anyone who is looking to start a new business setup in UAE. Their guidance was invaluable and the process was seamless from start to finish.",
  },
  {
    name: "Nivedha Muthukumar",
    initials: "NM",
    color: "bg-amber-800",
    date: "7 months ago",
    rating: 5,
    text: "Xpand Business Services made my business setup in Dubai smooth and stress-free — their team is professional, transparent, and truly supportive at every step. I couldn't have done it without them.",
  },
];

function StarRow({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }, (_, i) => i + 1).map((n) => (
        <Star key={n} size={15} className="star-gold fill-current" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      style={{ background: "oklch(0.12 0.018 240)" }}
      className="py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-overline">Client Stories</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-4 mb-5">
            What Our Clients Say
          </h2>
          {/* Rating summary */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6">
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} size={22} className="star-gold fill-current" />
              ))}
            </div>
            <div className="text-foreground text-2xl font-bold font-display">
              4.8
            </div>
            <div className="text-muted-foreground">
              / 5.0 · 46 verified Google reviews
            </div>
          </div>
        </motion.div>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-surface card-hover rounded-2xl p-7 flex flex-col gap-5 relative"
              data-ocid={`testimonials.item.${i + 1}`}
            >
              {/* Quote icon */}
              <Quote
                size={28}
                className="text-gold/30 absolute top-5 right-6"
              />

              <StarRow count={review.rating} />

              <p className="text-foreground/90 text-sm leading-relaxed flex-1">
                "{review.text}"
              </p>

              <div className="flex items-center gap-3 pt-2 border-t border-border">
                <div
                  className={`w-11 h-11 rounded-full ${review.color} flex items-center justify-center text-sm font-bold text-white flex-shrink-0`}
                >
                  {review.initials}
                </div>
                <div>
                  <div className="text-foreground text-sm font-semibold">
                    {review.name}
                  </div>
                  <div className="text-muted-foreground text-xs">
                    {review.date}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-10"
        >
          <p className="text-muted-foreground text-sm">
            Reviews sourced from Google Maps · 46 total reviews
          </p>
        </motion.div>
      </div>
    </section>
  );
}
