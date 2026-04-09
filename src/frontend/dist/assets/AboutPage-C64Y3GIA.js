import { j as jsxRuntimeExports, a as Award, C as Clock, g as MapPin, L as Link, B as Button, A as ArrowRight } from "./index-BPak7Pk6.js";
import { m as motion } from "./proxy-BK1brtix.js";
import { B as Briefcase } from "./briefcase-DxzXRpi9.js";
import { C as CircleCheck } from "./circle-check-DV0yuIzk.js";
import { U as Users } from "./users-DpXQ8yeP.js";
import { S as Shield } from "./shield-gY-r1pCs.js";
const TEAM = [
  {
    name: "CA Ramesh Prasad",
    role: "Founder & Managing Partner",
    experience: "22 Years",
    specialization: "Direct Tax, International Taxation",
    icai: "ICAI Member No. 123456",
    bio: "Ramesh founded Prasad CA Works after years at a leading CA firm. He specialises in complex income tax matters, NRI taxation, and M&A advisory for Hyderabad-based businesses.",
    initial: "R"
  },
  {
    name: "CA Priya Prasad",
    role: "Partner — GST & Indirect Tax",
    experience: "15 Years",
    specialization: "GST, Indirect Tax, Litigation",
    icai: "ICAI Member No. 234567",
    bio: "Priya leads our GST practice with expertise in GST audits, appeals, and litigation. She has successfully handled hundreds of GST notices across diverse industries.",
    initial: "P"
  },
  {
    name: "CA Anil Verma",
    role: "Partner — Audit & Assurance",
    experience: "18 Years",
    specialization: "Statutory Audit, Due Diligence, Risk",
    icai: "ICAI Member No. 345678",
    bio: "Anil heads audit services with experience in statutory audits of private limited companies, NBFCs, and government-aided institutions.",
    initial: "A"
  },
  {
    name: "CA Deepa Nair",
    role: "Senior Manager — Compliance",
    experience: "10 Years",
    specialization: "ROC, Company Law, Startups",
    icai: "ICAI Member No. 456789",
    bio: "Deepa manages company incorporation, MCA compliance, and startup advisory across Telangana and Andhra Pradesh. She has guided numerous founders through the registration process.",
    initial: "D"
  }
];
const MILESTONES = [
  {
    year: "2010",
    event: "Prasad CA Works established in Hyderabad with a focus on SME taxation"
  },
  {
    year: "2013",
    event: "Expanded to full-service firm adding audit, ROC, and GST verticals"
  },
  {
    year: "2017",
    event: "UDIN-compliant; launched structured compliance calendar for clients"
  },
  {
    year: "2019",
    event: "Introduced E-filing support and digital document management for clients"
  },
  {
    year: "2021",
    event: "Launched Virtual CFO services for startups and growing SMEs"
  },
  {
    year: "2024",
    event: "Serving clients across multiple states; full-service 54-service portfolio live"
  }
];
const CREDENTIALS = [
  "ICAI Registered Firm — fully compliant with all professional standards",
  "UDIN (Unique Document Identification Number) compliant for all certificates",
  "DISA (Diploma in Information Systems Audit) certified team members",
  "FAFD (Forensic Accounting & Fraud Detection) certified",
  "Authorised for GST Audits and Reconciliation Statements",
  "Approved under MSME Act for CMA Data Preparation"
];
const STATS = [
  { icon: Briefcase, value: "54+", label: "Services Offered" },
  { icon: MapPin, value: "Hyderabad", label: "Based In" },
  { icon: Award, value: "ICAI", label: "Registered Firm" },
  { icon: Users, value: "Pan-India", label: "Clients Served" }
];
function AboutPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "gradient-hero py-24", "data-ocid": "about-hero", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 bg-accent/15 border border-accent/30 rounded-full px-4 py-1.5 text-accent text-sm font-medium mb-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { size: 14 }),
            "ICAI Registered ∙ Hyderabad"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-5xl md:text-6xl font-bold text-foreground mb-6", children: "About Prasad CA Works" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/70 text-xl max-w-3xl mx-auto leading-relaxed", children: "A team of qualified Chartered Accountants committed to delivering enterprise-grade financial services with the personal attention of a boutique firm." })
        ]
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 bg-background", "data-ocid": "about-story", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-16 items-start", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: -20 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl font-bold text-foreground mb-6 heading-accent", children: "Our Story" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 mt-8 text-foreground/65 leading-relaxed", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Prasad CA Works was founded by CA Ramesh Prasad with a vision to provide enterprise-grade financial services to Hyderabad's growing SME sector at accessible, transparent prices." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Starting from a single office in Hyderabad, we've grown into a full-service Chartered Accountancy firm covering 54 services — from income tax filing and GST compliance to company registration, audits, and Virtual CFO advisory." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Our philosophy is simple: every client deserves the same quality of advice and attention, regardless of their size. We combine deep technical expertise with practical business understanding to deliver outcomes, not just compliance." })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, x: 20 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-0", children: MILESTONES.map((m, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, x: 20 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: true },
              transition: { delay: i * 0.08 },
              className: "flex gap-4 items-start",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-accent/15 border-2 border-accent/40 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent font-display font-bold text-xs", children: m.year.slice(-2) }) }),
                  i < MILESTONES.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-6 bg-accent/20 my-1" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pb-4 pt-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent font-display font-bold text-sm block mb-0.5", children: m.year }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/75 text-sm leading-relaxed", children: m.event })
                ] })
              ]
            },
            m.year
          )) })
        }
      )
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 section-grey", "data-ocid": "about-team", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          className: "text-center mb-12",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl font-bold text-foreground mb-3 heading-accent inline-block", children: "Meet Our Partners" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/60 text-lg mt-6", children: "Qualified, experienced, and dedicated to your financial success" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-2 gap-6", children: TEAM.map((member, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.1 },
          className: "bg-card rounded-xl border border-border shadow-subtle hover-lift overflow-hidden",
          "data-ocid": "team-card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 bg-gradient-to-r from-accent via-accent/60 to-transparent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4 mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-accent/15 border-2 border-accent/30 flex items-center justify-center font-display font-bold text-accent text-xl flex-shrink-0", children: member.initial }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-lg", children: member.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-accent text-sm font-medium", children: member.role }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/40 text-xs mt-0.5 font-mono", children: member.icai })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/65 text-sm leading-relaxed mb-4", children: member.bio }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3 pt-3 border-t border-border/50", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs text-foreground/60", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 12, className: "text-accent" }),
                  member.experience
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs text-foreground/60", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { size: 12, className: "text-accent" }),
                  member.specialization
                ] })
              ] })
            ] })
          ]
        },
        member.name
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 bg-background", "data-ocid": "about-credentials", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-16 items-start", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl font-bold text-foreground mb-4 heading-accent", children: "Our Credentials" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/60 text-lg mt-8 mb-8", children: "Fully certified and compliant with all regulatory requirements" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3", children: CREDENTIALS.map((cred) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "li",
              {
                className: "flex items-center gap-3 bg-card border border-border/60 rounded-lg px-4 py-3",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    CircleCheck,
                    {
                      size: 16,
                      className: "text-accent flex-shrink-0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/85 text-sm", children: cred })
                ]
              },
              cred
            )) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, x: 20 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          className: "grid grid-cols-2 gap-4",
          children: STATS.map(({ icon: Icon, value, label }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: `rounded-xl p-8 text-center border ${i % 2 === 0 ? "bg-accent/10 border-accent/30" : "bg-card border-border"}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 28, className: "mx-auto mb-3 text-accent" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-bold text-2xl mb-1 text-foreground leading-tight", children: value }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium text-foreground/60", children: label })
              ]
            },
            label
          ))
        }
      )
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 section-grey", "data-ocid": "about-why", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          className: "text-center mb-12",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl font-bold text-foreground heading-accent inline-block", children: "Why Choose Us" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-6", children: [
        {
          icon: Shield,
          title: "100% Compliance",
          desc: "We stay ahead of every regulatory change so your business never faces a notice or penalty."
        },
        {
          icon: Users,
          title: "Personal Attention",
          desc: "A dedicated CA is assigned to your account — not a helpdesk, but a genuine relationship."
        },
        {
          icon: Award,
          title: "Expert Quality",
          desc: "Our team brings deep technical expertise in tax, GST, audit, and company law, delivered at fair pricing."
        }
      ].map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.1 },
          className: "bg-card border border-border rounded-xl p-6 hover-lift",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(item.icon, { size: 22, className: "text-accent" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-lg mb-2", children: item.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/60 text-sm leading-relaxed", children: item.desc })
          ]
        },
        item.title
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 gradient-hero", "data-ocid": "about-cta", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl font-bold text-foreground mb-4", children: "Ready to Work with Us?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/65 text-lg mb-8", children: "Book a consultation and discover what Prasad CA Works can do for you." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/consultation", "data-ocid": "about-cta-btn", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "lg",
              className: "bg-accent text-accent-foreground hover:bg-accent/90 font-semibold px-10",
              children: [
                "Book Consultation ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16, className: "ml-2" })
              ]
            }
          ) })
        ]
      }
    ) }) })
  ] });
}
export {
  AboutPage
};
