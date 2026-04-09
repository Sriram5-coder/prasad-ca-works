import { j as jsxRuntimeExports, M as MessageSquare, b as Building2, r as reactExports, B as Button } from "./index-BPak7Pk6.js";
import { B as Badge } from "./badge-DzyEtqIE.js";
import { C as Card, a as CardContent } from "./card-CWg6hJHi.js";
import { S as Skeleton } from "./skeleton-uzfnEkEu.js";
import { T as Textarea } from "./textarea-BSL-I0E-.js";
import { u as ue } from "./index-DPZcIaYi.js";
import { u as useGetTestimonials, f as useSubmitTestimonial } from "./useQueries-CcakcMoe.js";
import { m as motion } from "./proxy-BK1brtix.js";
import { C as CircleCheck } from "./circle-check-DV0yuIzk.js";
import { U as User } from "./user-ChE8eRpN.js";
import { S as Send } from "./send-Co3LJXaQ.js";
import { S as Star } from "./star-CRrygFVI.js";
const INDUSTRIES = [
  "IT & Software",
  "Manufacturing",
  "Retail & E-Commerce",
  "Real Estate",
  "Healthcare",
  "Education",
  "Finance & Banking",
  "Food & Hospitality",
  "Logistics & Transport",
  "Other"
];
function StarRating({
  value,
  onChange
}) {
  const [hovered, setHovered] = reactExports.useState(0);
  const display = hovered || value;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", children: [1, 2, 3, 4, 5].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      onClick: () => onChange == null ? void 0 : onChange(n),
      onMouseEnter: () => onChange && setHovered(n),
      onMouseLeave: () => onChange && setHovered(0),
      className: `transition-smooth ${onChange ? "cursor-pointer hover:scale-110" : "cursor-default"}`,
      "aria-label": `${n} star${n > 1 ? "s" : ""}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Star,
        {
          size: 20,
          className: n <= display ? "fill-amber-400 text-amber-400" : "text-muted-foreground"
        }
      )
    },
    n
  )) });
}
function TestimonialCard({ t, index }) {
  const rating = t.rating != null ? Number(t.rating) : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 24 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.4, delay: index * 0.08 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-hover h-full flex flex-col", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6 flex flex-col gap-4 h-full", children: [
        rating > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { value: rating }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("blockquote", { className: "text-foreground/80 text-sm leading-relaxed flex-1 italic", children: [
          "“",
          t.feedback,
          "”"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 pt-2 border-t border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { size: 16, className: "text-accent" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-semibold text-sm text-foreground truncate", children: t.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground flex items-center gap-1.5 truncate", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { size: 11, className: "flex-shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: t.company }),
              t.industry && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "·" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: t.industry })
              ] })
            ] })
          ] })
        ] })
      ] }) })
    }
  );
}
function FeedbackForm() {
  const [form, setForm] = reactExports.useState({
    name: "",
    company: "",
    industry: "",
    feedback: "",
    rating: 0
  });
  const [submitted, setSubmitted] = reactExports.useState(false);
  const submit = useSubmitTestimonial();
  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.feedback.trim()) {
      ue.error("Name and feedback are required.");
      return;
    }
    try {
      await submit.mutateAsync({
        ...form,
        rating: form.rating || void 0
      });
      setSubmitted(true);
    } catch {
      ue.error("Failed to submit. Please try again.");
    }
  };
  if (submitted) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-accent/30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-10 flex flex-col items-center text-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 28, className: "text-accent" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-xl text-foreground mb-2", children: "Thank you for your feedback!" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-sm", children: "Your review will appear on this page once it's verified by our team. We appreciate you taking the time." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "outline",
          size: "sm",
          className: "border-accent/40 text-accent hover:bg-accent hover:text-accent-foreground",
          onClick: () => setSubmitted(false),
          children: "Submit another review"
        }
      )
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-accent/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6 md:p-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { size: 18, className: "text-accent" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-lg text-foreground", children: "Share Your Experience" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Your feedback helps others find trustworthy CA services." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "label",
            {
              className: "text-sm font-medium text-foreground",
              htmlFor: "t-name",
              children: [
                "Your Name ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "t-name",
              type: "text",
              value: form.name,
              onChange: (e) => set("name", e.target.value),
              placeholder: "Rajesh Kumar",
              className: "w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-smooth",
              required: true,
              "data-ocid": "testimonial-name"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              className: "text-sm font-medium text-foreground",
              htmlFor: "t-company",
              children: "Company / Organisation"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "t-company",
              type: "text",
              value: form.company,
              onChange: (e) => set("company", e.target.value),
              placeholder: "Rajesh Enterprises",
              className: "w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-smooth",
              "data-ocid": "testimonial-company"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            className: "text-sm font-medium text-foreground",
            htmlFor: "t-industry",
            children: "Industry"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "select",
          {
            id: "t-industry",
            value: form.industry,
            onChange: (e) => set("industry", e.target.value),
            className: "w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-smooth",
            "data-ocid": "testimonial-industry",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select your industry (optional)" }),
              INDUSTRIES.map((ind) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: ind, children: ind }, ind))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium text-foreground", children: "Rating (optional)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("fieldset", { className: "border-0 p-0 m-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("legend", { className: "sr-only", children: "Star rating" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StarRating,
            {
              value: form.rating,
              onChange: (v) => set("rating", v)
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "label",
          {
            className: "text-sm font-medium text-foreground",
            htmlFor: "t-feedback",
            children: [
              "Your Feedback ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            id: "t-feedback",
            value: form.feedback,
            onChange: (e) => set("feedback", e.target.value),
            placeholder: "Share how Prasad CA Works helped you — the service you used, the outcome, what stood out…",
            rows: 4,
            className: "resize-none",
            required: true,
            "data-ocid": "testimonial-feedback"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "submit",
          disabled: submit.isPending,
          className: "bg-accent text-accent-foreground hover:bg-accent/90 font-semibold w-full",
          "data-ocid": "testimonial-submit",
          children: submit.isPending ? "Submitting…" : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { size: 15, className: "mr-2" }),
            "Submit Feedback"
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center", children: "All feedback is verified before publishing to ensure authenticity. We do not display fake or anonymous reviews." })
    ] })
  ] }) });
}
function TestimonialsPage() {
  const { data: testimonials, isLoading } = useGetTestimonials();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "gradient-hero py-16 md:py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-4 bg-accent/20 text-accent border-accent/30 text-xs uppercase tracking-widest", children: "Client Voices" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-3xl md:text-4xl text-primary-foreground mb-4", children: "What Our Clients Say" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/60 text-base md:text-lg max-w-2xl mx-auto", children: "Real feedback from real clients — submitted directly through our platform. Every review is verified by our team before it goes live." })
        ]
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-accent/5 border-b border-accent/10 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 flex items-center justify-center gap-2 text-sm text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 15, className: "text-accent flex-shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "All testimonials are submitted by real clients and reviewed before publishing. No fake ratings. No placeholder reviews." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: ["sk1", "sk2", "sk3", "sk4", "sk5", "sk6"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-52 rounded-xl" }, k)) }) : !testimonials || testimonials.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-20 px-4",
        "data-ocid": "testimonials-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { size: 28, className: "text-accent" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-xl text-foreground mb-2", children: "No client reviews yet — be our first!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-sm mx-auto", children: "We have helped many clients offline. Share your experience below and help others find trustworthy CA services." })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: testimonials.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(TestimonialCard, { t, index: i }, t.id.toString())) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-grey py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 max-w-2xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.45 },
          className: "text-center mb-10",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl md:text-3xl text-foreground mb-3", children: "Worked With Us?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Share your experience — it helps other businesses and individuals make informed decisions when choosing a CA." })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FeedbackForm, {})
    ] }) })
  ] });
}
export {
  TestimonialsPage
};
