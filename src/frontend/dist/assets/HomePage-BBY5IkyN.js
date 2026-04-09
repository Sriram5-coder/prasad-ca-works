import { c as createLucideIcon, j as jsxRuntimeExports, L as Link, B as Button, A as ArrowRight, a as Award, F as FileText, C as Clock, b as Building2, d as ClipboardList, e as BookOpen, T as TrendingUp, M as MessageSquare, P as Phone, r as reactExports } from "./index-BPak7Pk6.js";
import { S as Skeleton } from "./skeleton-uzfnEkEu.js";
import { u as useGetTestimonials } from "./useQueries-CcakcMoe.js";
import { m as motion } from "./proxy-BK1brtix.js";
import { S as Shield } from "./shield-gY-r1pCs.js";
import { U as Users } from "./users-DpXQ8yeP.js";
import { B as Briefcase } from "./briefcase-DxzXRpi9.js";
import { C as CircleCheck } from "./circle-check-DV0yuIzk.js";
import { L as Landmark, R as Receipt, S as Scale, C as ChevronRight, G as Globe, F as FileCheck, H as Handshake } from "./scale-Dm7RgsoH.js";
import { R as RefreshCw } from "./refresh-cw-5Dow5G7x.js";
import { Z as Zap } from "./zap-BfymCnVb.js";
import { C as Calendar } from "./calendar-6W_wQuPA.js";
import { S as Star } from "./star-CRrygFVI.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  [
    "path",
    {
      d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
      key: "3c2336"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const BadgeCheck = createLucideIcon("badge-check", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
  ["path", { d: "M18 17V9", key: "2bz60n" }],
  ["path", { d: "M13 17V5", key: "1frdt8" }],
  ["path", { d: "M8 17v-3", key: "17ska0" }]
];
const ChartColumn = createLucideIcon("chart-column", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
const ChevronLeft = createLucideIcon("chevron-left", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",
      key: "1xhozi"
    }
  ]
];
const Headphones = createLucideIcon("headphones", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M6 3h12", key: "ggurg9" }],
  ["path", { d: "M6 8h12", key: "6g4wlu" }],
  ["path", { d: "m6 13 8.5 8", key: "u1kupk" }],
  ["path", { d: "M6 13h3", key: "wdp6ag" }],
  ["path", { d: "M9 13c6.667 0 6.667-10 0-10", key: "1nkvk2" }]
];
const IndianRupee = createLucideIcon("indian-rupee", __iconNode);
const SERVICE_CATEGORIES = [
  {
    id: "income-tax",
    icon: FileText,
    name: "Income Tax",
    desc: "ITR filing, notices & appeals"
  },
  {
    id: "gst",
    icon: Receipt,
    name: "GST Services",
    desc: "Registration, returns & audits"
  },
  {
    id: "registration",
    icon: Building2,
    name: "Business Registration",
    desc: "Pvt Ltd, LLP, OPC & more"
  },
  {
    id: "audit",
    icon: ClipboardList,
    name: "Audit Services",
    desc: "Statutory, tax & due diligence"
  },
  {
    id: "accounting",
    icon: BookOpen,
    name: "Accounting & CFO",
    desc: "Bookkeeping & virtual CFO"
  },
  {
    id: "roc",
    icon: Scale,
    name: "ROC & Company Law",
    desc: "ROC filings & compliance"
  },
  {
    id: "licenses",
    icon: BadgeCheck,
    name: "Licenses & Registrations",
    desc: "FSSAI, IEC, ESI, PF & more"
  },
  {
    id: "advisory",
    icon: TrendingUp,
    name: "Advisory Services",
    desc: "Valuation, M&A & investment"
  }
];
const WHY_US = [
  {
    icon: Briefcase,
    title: "Expert CA Team",
    desc: "ICAI-registered professionals with deep expertise across all financial and legal domains."
  },
  {
    icon: Zap,
    title: "Quick Turnaround",
    desc: "Average 3-day TAT — we never miss a deadline, ever. Your timeline is our priority."
  },
  {
    icon: IndianRupee,
    title: "Transparent Pricing",
    desc: "Fixed quotes upfront — no hidden charges, no surprise invoices, ever."
  },
  {
    icon: Globe,
    title: "Digital-First Process",
    desc: "Paperless workflow, e-signatures & real-time status updates from anywhere in India."
  },
  {
    icon: FileCheck,
    title: "100% Compliance",
    desc: "Zero-penalty record maintained — we know the rules so you never have to worry."
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    desc: "Your own CA as a single point of contact — always reachable, always accountable."
  }
];
const PROCESS_STEPS = [
  {
    num: "01",
    icon: MessageSquare,
    title: "Reach Out",
    desc: "Fill our consultation form or call/WhatsApp us directly — no waiting, no gatekeeping."
  },
  {
    num: "02",
    icon: Users,
    title: "Book Consultation",
    desc: "Service-specific guidance, or ₹149 general deep-dive for complex questions."
  },
  {
    num: "03",
    icon: FileText,
    title: "Get Proposal",
    desc: "Transparent fixed-fee proposal within 24 hours — no surprises."
  },
  {
    num: "04",
    icon: Handshake,
    title: "We Handle It",
    desc: "Sit back while we manage everything end-to-end, completely digitally."
  }
];
const TRUST_BADGES = [
  { icon: Shield, text: "ICAI Registered Firm" },
  { icon: Award, text: "15+ Years Experience" },
  { icon: Clock, text: "3-Day Average TAT" },
  { icon: Users, text: "2500+ Clients Served" },
  { icon: Landmark, text: "Pan India Coverage" },
  { icon: ChartColumn, text: "54 Services Offered" },
  { icon: RefreshCw, text: "Zero Penalty Record" }
];
const CALC_TOOLS = [
  { name: "Income Tax", hash: "#income-tax-calc", emoji: "📊" },
  { name: "GST Calculator", hash: "#gst-calc", emoji: "🧾" },
  { name: "EMI Calculator", hash: "#emi-calc", emoji: "🏦" },
  { name: "HRA Calculator", hash: "#hra-calc", emoji: "🏠" },
  { name: "TDS Calculator", hash: "#tds-calc", emoji: "📋" },
  { name: "Advance Tax", hash: "#advance-tax-calc", emoji: "📅" }
];
function useCountUp(target, duration = 2e3, enabled = false) {
  const [count, setCount] = reactExports.useState(0);
  reactExports.useEffect(() => {
    if (!enabled) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, enabled]);
  return count;
}
function StatCard({
  numericValue,
  suffix,
  label,
  icon: Icon,
  delay
}) {
  const ref = reactExports.useRef(null);
  const [visible, setVisible] = reactExports.useState(false);
  const count = useCountUp(numericValue, 2e3, visible);
  reactExports.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      ref,
      initial: { opacity: 0, y: 24 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { delay, duration: 0.5 },
      className: "rounded-2xl p-7 text-center bg-card border border-border group transition-smooth hover:-translate-y-1 hover:shadow-elevated",
      "data-ocid": "stat-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 bg-accent/10 group-hover:scale-105 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 22, className: "text-accent" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display text-4xl font-bold mb-1 text-accent", children: [
          count.toLocaleString("en-IN"),
          suffix
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-bold tracking-widest uppercase mt-1 text-muted-foreground", children: label })
      ]
    }
  );
}
function TestimonialsSection() {
  const { data: testimonials = [], isLoading } = useGetTestimonials();
  const [active, setActive] = reactExports.useState(0);
  const total = testimonials.length;
  const next = reactExports.useCallback(() => setActive((p) => (p + 1) % total), [total]);
  const prev = reactExports.useCallback(
    () => setActive((p) => (p - 1 + total) % total),
    [total]
  );
  reactExports.useEffect(() => {
    if (total < 2) return;
    const id = setInterval(next, 5500);
    return () => clearInterval(id);
  }, [next, total]);
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-64 w-full rounded-2xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 justify-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-8 rounded-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-8 rounded-full" })
      ] })
    ] });
  }
  if (total === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        className: "max-w-2xl mx-auto text-center",
        "data-ocid": "testimonials-empty",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl p-12 bg-card border border-border border-l-4 border-l-accent", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-5xl mb-4", children: "💬" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-2xl text-foreground mb-3", children: "Be Our First Reviewer" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6 leading-relaxed", children: "We're building our review base — honest, real feedback from real clients. If you've worked with us, we'd love to hear your story." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/testimonials", "data-ocid": "leave-review-cta", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "bg-accent text-accent-foreground hover:bg-accent/90 font-semibold px-6", children: [
            "Share Your Experience",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16, className: "ml-2" })
          ] }) })
        ] })
      }
    );
  }
  const t = testimonials[active];
  const ratingNum = t.rating != null ? Number(t.rating) : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto", "data-ocid": "testimonials-carousel", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl p-8 relative min-h-[260px] bg-card border border-border border-l-4 border-l-accent shadow-elevated", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-7xl font-bold leading-none mb-3 select-none text-accent/25", children: '"' }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg leading-relaxed mb-6 italic text-foreground/80 pl-2", children: t.feedback }),
      ratingNum > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 mb-5", children: [1, 2, 3, 4, 5].map((starNum) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Star,
        {
          size: 16,
          className: starNum <= ratingNum ? "text-accent fill-accent" : "text-border"
        },
        `star-${active}-${starNum}`
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full flex items-center justify-center font-display font-bold text-lg bg-accent/10 text-accent border-2 border-accent/20", children: t.name.charAt(0) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-bold text-foreground", children: t.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-muted-foreground", children: [
            t.industry,
            " · ",
            t.company
          ] })
        ] })
      ] })
    ] }),
    total > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-4 mt-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: prev,
          "aria-label": "Previous testimonial",
          className: "w-10 h-10 rounded-full flex items-center justify-center transition-smooth hover:scale-105 bg-card border border-border text-muted-foreground hover:text-accent hover:border-accent/40",
          "data-ocid": "testimonial-prev",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 18 })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 items-center", children: testimonials.map((testimonialItem, dotIdx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setActive(dotIdx),
          "aria-label": `Go to testimonial ${dotIdx + 1}`,
          className: "rounded-full transition-smooth",
          style: {
            width: dotIdx === active ? "24px" : "10px",
            height: "10px",
            background: dotIdx === active ? "oklch(var(--accent))" : "oklch(var(--border))"
          },
          "data-ocid": `testimonial-dot-${dotIdx}`
        },
        String(testimonialItem.id ?? dotIdx)
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: next,
          "aria-label": "Next testimonial",
          className: "w-10 h-10 rounded-full flex items-center justify-center transition-smooth hover:scale-105 bg-card border border-border text-muted-foreground hover:text-accent hover:border-accent/40",
          "data-ocid": "testimonial-next",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 18 })
        }
      )
    ] })
  ] });
}
function SectionHeader({
  eyebrow,
  title,
  subtitle
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      className: "text-center mb-14",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold uppercase tracking-[0.2em] block mb-3 text-accent", children: eyebrow }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h2",
          {
            className: "font-display font-bold heading-accent inline-block text-foreground",
            style: {
              fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
              letterSpacing: "-0.025em"
            },
            children: title
          }
        ),
        subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg mt-8 max-w-2xl mx-auto text-muted-foreground", children: subtitle })
      ]
    }
  );
}
function HomePage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative overflow-hidden min-h-screen flex items-center gradient-hero",
        "data-ocid": "hero-section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute top-0 left-1/4 w-[700px] h-[700px] pointer-events-none",
              style: {
                background: "radial-gradient(ellipse at center, oklch(0.53 0.1 182 / 0.08) 0%, transparent 70%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 opacity-[0.04] pointer-events-none",
              style: {
                backgroundImage: "linear-gradient(oklch(1 0 0 / 0.3) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 0.3) 1px, transparent 1px)",
                backgroundSize: "60px 60px"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-24 lg:py-32 relative z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-12 lg:gap-16 items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, x: -30 },
                animate: { opacity: 1, x: 0 },
                transition: { duration: 0.75, ease: "easeOut" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold mb-8 bg-accent/15 border border-accent/30 text-accent", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 13 }),
                    "ICAI Registered · Est. 2005 · Hyderabad"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "h1",
                    {
                      className: "font-display font-bold leading-[1.1] mb-6 text-white",
                      style: {
                        fontSize: "clamp(2.6rem, 5vw, 4rem)",
                        letterSpacing: "-0.03em"
                      },
                      children: [
                        "Your Trusted Partner",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("br", { className: "hidden sm:block" }),
                        " in",
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative inline-block", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: "Financial" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -bottom-2 left-0 w-full h-[3px] rounded-full bg-accent/50" })
                        ] }),
                        " ",
                        "Excellence"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xl font-semibold mb-3",
                      style: { color: "oklch(0.85 0.01 264)" },
                      children: "Prasad CA Works — Chartered Accountants"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-base leading-relaxed mb-10 max-w-xl",
                      style: { color: "oklch(0.68 0.01 264)" },
                      children: "15+ years of precision-driven financial solutions across Hyderabad and pan India. From ITR filing to M&A advisory — Big 4 quality with boutique personal attention."
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4 mb-10", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/consultation", "data-ocid": "hero-cta-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        size: "lg",
                        className: "font-bold px-8 text-base bg-accent text-accent-foreground hover:bg-accent/90 shadow-charcoal",
                        children: [
                          "Book a Consultation",
                          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 18, className: "ml-2" })
                        ]
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/services", "data-ocid": "hero-cta-secondary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        size: "lg",
                        variant: "outline",
                        className: "px-8 text-base font-semibold border-white/30 text-white bg-transparent hover:bg-white/10 hover:border-white/50",
                        children: "Explore Services"
                      }
                    ) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "flex flex-wrap items-center gap-5 text-sm font-medium",
                      style: { color: "oklch(0.58 0.01 264)" },
                      children: [
                        { icon: BadgeCheck, label: "ICAI Registered" },
                        { icon: Users, label: "2500+ Clients" },
                        { icon: Award, label: "15+ Yrs Experience" }
                      ].map(({ icon: Icon, label }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 16, className: "text-accent" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.72 0.01 264)" }, children: label })
                      ] }, label))
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, x: 30 },
                animate: { opacity: 1, x: 0 },
                transition: { duration: 0.75, ease: "easeOut", delay: 0.2 },
                className: "relative hidden lg:block",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-2xl overflow-hidden shadow-charcoal border border-accent/15", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-[500px] bg-gradient-to-br from-primary/80 via-accent/60 to-primary/40 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center p-8", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-card/20 flex items-center justify-center mx-auto mb-4 ring-4 ring-card/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { className: "w-10 h-10 text-card" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-card/90 font-display text-xl font-semibold", children: "Prasad CA Works" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-card/70 text-sm mt-1", children: "Chartered Accountants · Hyderabad" })
                    ] }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "absolute inset-0",
                        style: {
                          background: "linear-gradient(to top, oklch(0.23 0.05 264 / 0.6) 0%, transparent 60%)"
                        }
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      initial: { opacity: 0, y: 10 },
                      animate: { opacity: 1, y: 0 },
                      transition: { delay: 0.8 },
                      className: "absolute -bottom-5 -left-8 rounded-xl p-4 bg-card border border-border shadow-elevated",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full flex items-center justify-center bg-accent/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 18, className: "text-accent" }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-bold text-lg text-foreground", children: "2500+" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Clients Served" })
                        ] })
                      ] })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      initial: { opacity: 0, y: -10 },
                      animate: { opacity: 1, y: 0 },
                      transition: { delay: 1 },
                      className: "absolute -top-4 -right-4 rounded-xl p-3 bg-card border border-border shadow-elevated",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 18, className: "text-accent" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold text-foreground", children: "₹50Cr+ Tax Saved" })
                      ] })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      initial: { opacity: 0, x: -10 },
                      animate: { opacity: 1, x: 0 },
                      transition: { delay: 1.1 },
                      className: "absolute top-1/2 -left-10 rounded-xl p-3 bg-card border border-border shadow-elevated -translate-y-1/2",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 16, className: "text-accent" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold text-foreground", children: "Zero-Penalty Record" })
                      ] })
                    }
                  )
                ]
              }
            )
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 bg-muted/40", "data-ocid": "stats-section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          eyebrow: "Proven Track Record",
          title: "Our Numbers Speak",
          subtitle: "Real impact built over 15+ years of trusted financial service"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            numericValue: 2500,
            suffix: "+",
            label: "Clients Served",
            icon: Users,
            delay: 0
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            numericValue: 15,
            suffix: "+",
            label: "Years Experience",
            icon: Award,
            delay: 0.1
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            numericValue: 54,
            suffix: "",
            label: "Services Offered",
            icon: FileText,
            delay: 0.2
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            numericValue: 5e4,
            suffix: "+",
            label: "Returns Filed",
            icon: CircleCheck,
            delay: 0.3
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "py-8 overflow-hidden bg-card border-y border-border",
        "data-ocid": "trust-badges",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 mb-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground", children: "Trusted & Certified" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex gap-3 animate-[marquee_28s_linear_infinite]",
              style: { width: "max-content" },
              children: [...TRUST_BADGES, ...TRUST_BADGES].map(
                ({ icon: Icon, text }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex-shrink-0 flex items-center gap-3 rounded-xl px-6 py-3 mx-2 bg-background border border-border border-b-2 border-b-accent/40",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 17, className: "flex-shrink-0 text-accent" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-sm whitespace-nowrap text-foreground", children: text })
                    ]
                  },
                  `badge-${i}-${text}`
                )
              )
            }
          ) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 bg-background", "data-ocid": "services-grid", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          eyebrow: "54 Services · 8 Practice Areas",
          title: "Comprehensive Financial Services",
          subtitle: "Everything your business needs — under one trusted roof"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4", children: SERVICE_CATEGORIES.map((cat, i) => {
        const Icon = cat.icon;
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 24 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { delay: i * 0.07 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: `/services#${cat.id}`,
                className: "block group",
                "data-ocid": `service-cat-${cat.id}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-2xl p-6 overflow-hidden cursor-pointer transition-smooth h-full hover:-translate-y-1 hover:shadow-elevated bg-card border border-border border-l-4 border-l-accent/40 group-hover:border-l-accent", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "absolute inset-0 opacity-0 group-hover:opacity-100 transition-smooth pointer-events-none rounded-2xl",
                      style: {
                        background: "radial-gradient(ellipse at top left, oklch(0.53 0.1 182 / 0.04) 0%, transparent 70%)"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-smooth group-hover:scale-105 bg-accent/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 23, className: "text-accent" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-base leading-snug mb-2 text-foreground", children: cat.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs leading-relaxed mb-4 text-muted-foreground", children: cat.desc }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-xs font-bold transition-smooth group-hover:gap-2 text-accent", children: [
                    "Explore ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 12 })
                  ] })
                ] })
              }
            )
          },
          cat.id
        );
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/services", "data-ocid": "view-all-services", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "lg",
          variant: "outline",
          className: "font-semibold px-8 border-accent/40 text-accent hover:bg-accent/5 hover:border-accent",
          children: [
            "View All 54 Services",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 18, className: "ml-1" })
          ]
        }
      ) }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 bg-muted/40", "data-ocid": "why-us", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          eyebrow: "Why Clients Stay",
          title: "Why 2,500+ Clients Trust Us",
          subtitle: "Deep expertise combined with a relentless client-first approach"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5", children: WHY_US.map(({ icon: Icon, title, desc }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.08 },
          className: "group rounded-2xl p-6 transition-smooth hover:-translate-y-1 hover:shadow-elevated bg-card border border-border border-l-4 border-l-accent/40 hover:border-l-accent",
          "data-ocid": `why-us-card-${i}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-smooth group-hover:scale-105 bg-accent/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 22, className: "text-accent" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-lg mb-2 text-foreground", children: title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm leading-relaxed text-muted-foreground", children: desc })
          ]
        },
        title
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 bg-background", "data-ocid": "testimonials-section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          eyebrow: "Client Stories",
          title: "What Our Clients Say",
          subtitle: "Real stories from real clients — shared directly through our platform"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TestimonialsSection, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/testimonials", "data-ocid": "share-feedback-cta", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          className: "font-semibold border-accent/40 text-accent hover:bg-accent/5 hover:border-accent",
          children: [
            "Share Your Feedback",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 14, className: "ml-1" })
          ]
        }
      ) }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 bg-muted/40", "data-ocid": "process-section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          eyebrow: "Simple Onboarding",
          title: "How It Works",
          subtitle: "Getting started is effortless — designed entirely for your convenience"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-4 gap-6 relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-px z-0 bg-accent/20" }),
        PROCESS_STEPS.map((step, i) => {
          const Icon = step.icon;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: i * 0.15 },
              className: "relative z-10 flex flex-col items-center text-center",
              "data-ocid": `process-step-${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-20 h-20 rounded-full flex items-center justify-center mb-5 relative bg-accent/10 border-2 border-accent/30", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 28, className: "text-accent" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-2 -right-2 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold bg-accent text-accent-foreground", children: step.num })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-lg mb-2 text-foreground", children: step.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm leading-relaxed max-w-[190px] text-muted-foreground", children: step.desc }),
                i < PROCESS_STEPS.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden md:flex absolute top-9 -right-3 z-20 w-6 h-6 items-center justify-center text-accent/60", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16 }) })
              ]
            },
            step.num
          );
        })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "py-24 relative overflow-hidden gradient-hero",
        "data-ocid": "cta-section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 pointer-events-none",
              style: {
                background: "radial-gradient(ellipse at center, oklch(0.53 0.1 182 / 0.1) 0%, transparent 65%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 opacity-[0.03] pointer-events-none",
              style: {
                backgroundImage: "linear-gradient(oklch(1 0 0) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0) 1px, transparent 1px)",
                backgroundSize: "40px 40px"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 relative z-10 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold mb-8 bg-accent/15 border border-accent/30 text-accent", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 14 }),
                  "Limited Slots Available This Week"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "h2",
                  {
                    className: "font-display font-bold mb-6 max-w-3xl mx-auto leading-tight text-white",
                    style: {
                      fontSize: "clamp(2rem, 4vw, 3rem)",
                      letterSpacing: "-0.025em"
                    },
                    children: [
                      "Ready to Get Started?",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: "Book a Consultation" }),
                      " Today"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-10", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl p-5 text-left bg-white/5 border border-white/15 hover:bg-white/10 transition-smooth", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        CircleCheck,
                        {
                          size: 18,
                          className: "text-accent flex-shrink-0"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-white text-sm", children: "Service-Specific" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto text-xs font-bold text-accent bg-accent/15 px-2 py-0.5 rounded-full", children: "Free" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-xs leading-relaxed",
                        style: { color: "oklch(0.65 0.01 264)" },
                        children: "You know which service you need — let's get started directly with a brief discussion."
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl p-5 text-left bg-accent/10 border border-accent/30 hover:bg-accent/15 transition-smooth", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        IndianRupee,
                        {
                          size: 18,
                          className: "text-accent flex-shrink-0"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-white text-sm", children: "General Guidance" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto text-xs font-bold text-white bg-accent/60 px-2 py-0.5 rounded-full", children: "₹149" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-xs leading-relaxed",
                        style: { color: "oklch(0.65 0.01 264)" },
                        children: "Not sure where to start? Our CA will guide you — tax, compliance, business setup — all covered."
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4 justify-center mb-10", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/consultation", "data-ocid": "cta-book-btn", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "lg",
                      className: "font-bold px-10 text-base bg-accent text-accent-foreground hover:bg-accent/90 shadow-charcoal",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 18, className: "mr-2" }),
                        "Book a Consultation"
                      ]
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "tel:+919876543210", "data-ocid": "cta-call-btn", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "lg",
                      variant: "outline",
                      className: "px-8 text-base font-semibold border-white/30 text-white bg-transparent hover:bg-white/10",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 16, className: "mr-2" }),
                        "Call Us Directly"
                      ]
                    }
                  ) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "flex flex-wrap items-center justify-center gap-6 text-sm",
                    style: { color: "oklch(0.55 0.01 264)" },
                    children: [
                      "Service-Specific Guidance — Free",
                      "General Deep-Dive — ₹149",
                      "Expert CA Team",
                      "Quick Response Guaranteed"
                    ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 14, className: "text-accent" }),
                      item
                    ] }, item))
                  }
                )
              ]
            }
          ) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 bg-background", "data-ocid": "tools-teaser", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          eyebrow: "Free Tools",
          title: "Financial Calculator Suite",
          subtitle: "Instant calculations for Income Tax, GST, EMI, HRA, TDS & more"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto", children: CALC_TOOLS.map((tool, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.95 },
          whileInView: { opacity: 1, scale: 1 },
          viewport: { once: true },
          transition: { delay: i * 0.07 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `/calculators${tool.hash}`, className: "block group", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-xl p-5 text-center transition-smooth group-hover:-translate-y-1 group-hover:shadow-elevated bg-card border border-border hover:border-accent/40",
              "data-ocid": `tool-teaser-${i}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl mb-3", children: tool.emoji }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-sm mb-2 text-foreground", children: tool.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs flex items-center justify-center gap-1 font-bold transition-smooth group-hover:gap-2 text-accent", children: [
                  "Try Now ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 10 })
                ] })
              ]
            }
          ) })
        },
        tool.name
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/calculators", "data-ocid": "all-tools-link", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          className: "font-semibold border-accent/40 text-accent hover:bg-accent/5 hover:border-accent",
          children: [
            "View All Calculators ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 14, className: "ml-1" })
          ]
        }
      ) }) })
    ] }) })
  ] });
}
export {
  HomePage
};
