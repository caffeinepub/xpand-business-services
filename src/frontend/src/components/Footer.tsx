import { SiFacebook, SiInstagram, SiLinkedin, SiX } from "react-icons/si";

const currentYear = new Date().getFullYear();

const footerLinks = {
  Services: [
    "Business Setup",
    "Free Zone Licensing",
    "Mainland Formation",
    "PRO Services",
    "Visa & Immigration",
    "Bank Account Opening",
  ],
  Company: [
    "About Xpand",
    "Why Choose Us",
    "Our Process",
    "Client Stories",
    "Contact Us",
  ],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
};

export default function Footer() {
  const handleScroll = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      style={{ background: "oklch(0.09 0.015 240)" }}
      className="border-t border-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main grid */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand col */}
          <div className="lg:col-span-2 space-y-5">
            <img
              src="/assets/generated/xpand-logo-transparent.dim_400x120.png"
              alt="Xpand Business Services"
              className="h-12 w-auto"
            />
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Dubai's trusted partner for business setup, licensing, visa
              processing, and corporate services. Building your success story in
              the UAE since 2014.
            </p>
            <div className="flex items-center gap-3">
              {[
                {
                  icon: SiLinkedin,
                  href: "https://linkedin.com",
                  label: "LinkedIn",
                },
                {
                  icon: SiInstagram,
                  href: "https://instagram.com",
                  label: "Instagram",
                },
                {
                  icon: SiFacebook,
                  href: "https://facebook.com",
                  label: "Facebook",
                },
                { icon: SiX, href: "https://x.com", label: "X" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-gold hover:border-gold/50 transition-all"
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-foreground font-semibold text-sm mb-5 uppercase tracking-widest gold-text">
                {heading}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <button
                      type="button"
                      onClick={() => {
                        if (heading === "Company") handleScroll("#services");
                      }}
                      className="text-muted-foreground text-sm hover:text-gold transition-colors text-left"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © {currentYear} Xpand Business Services. All rights reserved.
          </p>
          <p className="text-muted-foreground text-xs">
            Built with ❤ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-gold transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
