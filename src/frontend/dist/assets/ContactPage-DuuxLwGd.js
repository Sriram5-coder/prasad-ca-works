import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, s as Mail, B as Button, g as MapPin, P as Phone, q as MessageCircle, t as Linkedin, v as Facebook, w as Twitter, I as Instagram } from "./index-BPak7Pk6.js";
import { I as Input } from "./input-B3mMaIgD.js";
import { L as Label, S as Select, h as SelectTrigger, i as SelectValue, j as SelectContent, k as SelectItem } from "./select-Cv2iAR3F.js";
import { T as Textarea } from "./textarea-BSL-I0E-.js";
import { e as useSubmitContactLead } from "./useQueries-CcakcMoe.js";
import { u as ue } from "./index-DPZcIaYi.js";
import { m as motion } from "./proxy-BK1brtix.js";
import { C as CircleCheck } from "./circle-check-DV0yuIzk.js";
import { S as Send } from "./send-Co3LJXaQ.js";
import "./index-BpGioVkU.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
];
const ExternalLink = createLucideIcon("external-link", __iconNode);
const SUBJECTS = [
  "Income Tax Query",
  "GST Query",
  "Business Registration",
  "Audit Services",
  "Accounting",
  "General Inquiry",
  "Other"
];
const OFFICE_HOURS = [
  { day: "Monday", hours: "9:00 AM – 6:00 PM" },
  { day: "Tuesday", hours: "9:00 AM – 6:00 PM" },
  { day: "Wednesday", hours: "9:00 AM – 6:00 PM" },
  { day: "Thursday", hours: "9:00 AM – 6:00 PM" },
  { day: "Friday", hours: "9:00 AM – 6:00 PM" },
  { day: "Saturday", hours: "10:00 AM – 2:00 PM" },
  { day: "Sunday", hours: "Closed" }
];
const SOCIALS = [
  { icon: Linkedin, label: "LinkedIn", href: "#", color: "bg-[#0077B5]" },
  { icon: Facebook, label: "Facebook", href: "#", color: "bg-[#1877F2]" },
  { icon: Twitter, label: "Twitter / X", href: "#", color: "bg-[#1DA1F2]" },
  {
    icon: Instagram,
    label: "Instagram",
    href: "#",
    color: "bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737]"
  }
];
const todayIndex = (/* @__PURE__ */ new Date()).getDay();
const hoursHighlightIndex = todayIndex === 0 ? 6 : todayIndex - 1;
const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: ""
};
function ContactPage() {
  const [form, setForm] = reactExports.useState(EMPTY_FORM);
  const [errors, setErrors] = reactExports.useState({});
  const [submitted, setSubmitted] = reactExports.useState(false);
  const submitLead = useSubmitContactLead();
  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };
  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Full name is required";
    if (!form.email.trim()) newErrors.email = "Email address is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Enter a valid email address";
    if (!form.message.trim()) newErrors.message = "Message is required";
    else if (form.message.trim().length < 20)
      newErrors.message = "Message must be at least 20 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      await submitLead.mutateAsync(form);
      setSubmitted(true);
      ue.success("Message sent! We'll respond within 24 hours.");
    } catch {
      ue.error(
        "Failed to send message. Please try again or call us directly."
      );
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "gradient-hero py-24 relative overflow-hidden",
        "data-ocid": "contact-hero",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 opacity-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-8 right-1/4 w-64 h-64 rounded-full border border-accent/40" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-4 left-1/3 w-40 h-40 rounded-full border border-accent/30" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 text-center relative z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.6 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 bg-accent/15 border border-accent/30 rounded-full px-4 py-1.5 mb-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 14, className: "text-accent" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent text-sm font-medium", children: "Contact Us" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-5xl md:text-6xl font-bold text-foreground mb-4 leading-tight", children: "Get in Touch" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/65 text-xl max-w-2xl mx-auto", children: "Reach out with any query — our team at Prasad CA Works is ready to help." })
              ]
            }
          ) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 bg-background", "data-ocid": "contact-main", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-5 gap-10 max-w-6xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, x: -30 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { duration: 0.5 },
          className: "lg:col-span-3",
          children: submitted ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card rounded-2xl border border-border p-12 text-center h-full flex flex-col items-center justify-center shadow-subtle",
              "data-ocid": "contact-success",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    initial: { scale: 0 },
                    animate: { scale: 1 },
                    transition: { type: "spring", stiffness: 200 },
                    className: "w-20 h-20 rounded-full bg-accent/15 border-2 border-accent/30 flex items-center justify-center mb-5",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 40, className: "text-accent" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl font-bold text-foreground mb-3", children: "Thank You!" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-foreground/65 text-base max-w-sm mb-2", children: [
                  "We'll get back to you within",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: "24 hours" }),
                  "."
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-foreground/50 text-sm mb-8", children: [
                  "We'll respond to",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent font-medium", children: form.email })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    onClick: () => {
                      setSubmitted(false);
                      setForm(EMPTY_FORM);
                    },
                    variant: "outline",
                    className: "border-accent text-accent hover:bg-accent/10",
                    "data-ocid": "send-another-btn",
                    children: "Send Another Message"
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "form",
            {
              onSubmit: handleSubmit,
              className: "bg-card rounded-2xl border border-border p-8 shadow-subtle",
              "data-ocid": "contact-form",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground mb-1", children: "Send Us a Message" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/55 text-sm mb-6", children: "Fill out the form and our team will get back to you within one business day." }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "c-name", className: "text-foreground/80", children: [
                      "Full Name ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "c-name",
                        placeholder: "Rajesh Kumar",
                        value: form.name,
                        onChange: (e) => update("name", e.target.value),
                        className: `bg-background border-border text-foreground placeholder:text-muted-foreground ${errors.name ? "border-destructive" : ""}`,
                        "data-ocid": "contact-name"
                      }
                    ),
                    errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs", children: errors.name })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "c-phone", className: "text-foreground/80", children: "Phone Number" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "c-phone",
                        placeholder: "+91 98765 43210",
                        value: form.phone,
                        onChange: (e) => update("phone", e.target.value),
                        className: "bg-background border-border text-foreground placeholder:text-muted-foreground",
                        "data-ocid": "contact-phone"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 md:col-span-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "c-email", className: "text-foreground/80", children: [
                      "Email Address",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "c-email",
                        type: "email",
                        placeholder: "you@company.com",
                        value: form.email,
                        onChange: (e) => update("email", e.target.value),
                        className: `bg-background border-border text-foreground placeholder:text-muted-foreground ${errors.email ? "border-destructive" : ""}`,
                        "data-ocid": "contact-email"
                      }
                    ),
                    errors.email && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs", children: errors.email })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 md:col-span-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "c-subject", className: "text-foreground/80", children: "Subject" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { onValueChange: (v) => update("subject", v), children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        SelectTrigger,
                        {
                          id: "c-subject",
                          className: "bg-background border-border text-foreground",
                          "data-ocid": "contact-subject",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "What is this regarding?" })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { className: "bg-card border-border", children: SUBJECTS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                        SelectItem,
                        {
                          value: s,
                          className: "text-foreground hover:bg-accent/10 focus:bg-accent/10",
                          children: s
                        },
                        s
                      )) })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 md:col-span-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "c-msg", className: "text-foreground/80", children: [
                      "Message ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Textarea,
                      {
                        id: "c-msg",
                        placeholder: "Describe your query in detail (minimum 20 characters)...",
                        rows: 5,
                        value: form.message,
                        onChange: (e) => update("message", e.target.value),
                        className: `bg-background border-border text-foreground placeholder:text-muted-foreground resize-none ${errors.message ? "border-destructive" : ""}`,
                        "data-ocid": "contact-message"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", children: [
                      errors.message ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs", children: errors.message }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", {}),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                        form.message.length,
                        " chars"
                      ] })
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "submit",
                    size: "lg",
                    className: "w-full mt-6 bg-accent text-accent-foreground hover:bg-accent/90 font-semibold shadow-subtle transition-smooth",
                    disabled: submitLead.isPending,
                    "data-ocid": "contact-submit",
                    children: submitLead.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 border-2 border-accent-foreground border-t-transparent rounded-full animate-spin" }),
                      "Sending…"
                    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { size: 16, className: "mr-2" }),
                      "Send Message"
                    ] })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-foreground/40 mt-3", children: "We respect your privacy. Your information will never be shared." })
              ]
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: 30 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { duration: 0.5, delay: 0.1 },
          className: "lg:col-span-2 space-y-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "bg-card border border-border rounded-xl p-5 hover-lift",
                "data-ocid": "contact-card-address",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-xl bg-accent/15 border border-accent/25 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 20, className: "text-accent" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-1", children: "Office" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-foreground text-sm font-medium leading-relaxed", children: [
                      "Prasad CA Works",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                      "Hyderabad, Telangana"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-accent font-medium mt-1", children: "By appointment only" })
                  ] })
                ] })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "bg-card border border-border rounded-xl p-5 hover-lift",
                "data-ocid": "contact-card-phone",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-xl bg-accent/15 border border-accent/25 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 20, className: "text-accent" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-1", children: "Phone" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "a",
                      {
                        href: "tel:+919876543210",
                        className: "block text-foreground text-sm font-medium hover:text-accent transition-smooth",
                        children: "+91 98765 43210"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-foreground/40 mt-1.5", children: "Mon–Sat: 9:00 AM – 6:00 PM" })
                  ] })
                ] })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "bg-card border border-border rounded-xl p-5 hover-lift",
                "data-ocid": "contact-card-email",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-xl bg-accent/15 border border-accent/25 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 20, className: "text-accent" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-1", children: "Email" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "a",
                      {
                        href: "mailto:info@prasadcaworks.in",
                        className: "block text-foreground text-sm font-medium hover:text-accent transition-smooth truncate",
                        children: "info@prasadcaworks.in"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-foreground/40 mt-1.5", children: "Usually within 4 hours" })
                  ] })
                ] })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "bg-card border border-border rounded-xl p-5 hover-lift",
                "data-ocid": "contact-card-whatsapp",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-xl bg-[#25D366]/15 border border-[#25D366]/25 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { size: 20, className: "text-[#25D366]" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-1", children: "WhatsApp" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground text-sm font-medium", children: "Chat with us on WhatsApp" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/60 text-sm", children: "+91 98765 43210" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "a",
                      {
                        href: "https://wa.me/919876543210",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        "data-ocid": "whatsapp-open-btn",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          Button,
                          {
                            variant: "outline",
                            size: "sm",
                            className: "mt-2.5 border-[#25D366]/50 text-[#25D366] hover:bg-[#25D366]/10 hover:border-[#25D366] transition-smooth",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { size: 14, className: "mr-1.5" }),
                              "Open WhatsApp"
                            ]
                          }
                        )
                      }
                    )
                  ] })
                ] })
              }
            )
          ]
        }
      )
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-grey py-12", "data-ocid": "contact-map", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 max-w-6xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        className: "rounded-2xl overflow-hidden border border-border/60 bg-card shadow-subtle",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "h-64 flex flex-col items-center justify-center bg-gradient-to-br from-accent/5 via-background to-card relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 opacity-5",
              style: {
                backgroundImage: "linear-gradient(oklch(0.65 0.22 170 / 0.4) 1px,transparent 1px),linear-gradient(90deg,oklch(0.65 0.22 170 / 0.4) 1px,transparent 1px)",
                backgroundSize: "48px 48px"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center mx-auto mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 26, className: "text-accent" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xl font-bold text-foreground", children: "Hyderabad, Telangana" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/55 text-sm mb-4", children: "Prasad CA Works — serving clients across Hyderabad & pan-India" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: "https://maps.google.com/?q=Hyderabad+Telangana",
                target: "_blank",
                rel: "noopener noreferrer",
                className: "inline-flex items-center gap-1.5 text-accent font-semibold text-sm hover:underline transition-smooth",
                "data-ocid": "view-map-link",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { size: 14 }),
                  "View on Google Maps"
                ]
              }
            )
          ] })
        ] })
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-14 bg-background", "data-ocid": "contact-social-hours", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 max-w-6xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: -20 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { duration: 0.5 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-bold text-foreground mb-2 heading-accent", children: "Follow Us" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/55 text-sm mb-6 mt-3", children: "Stay updated with the latest tax news, regulatory changes, and financial insights." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-4", children: SOCIALS.map(({ icon: Icon, label, href, color }, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.a,
              {
                href,
                target: "_blank",
                rel: "noopener noreferrer",
                "aria-label": label,
                "data-ocid": `social-${label.toLowerCase().replace(/[^a-z]/g, "")}`,
                initial: { opacity: 0, scale: 0.8 },
                whileInView: { opacity: 1, scale: 1 },
                viewport: { once: true },
                transition: { delay: i * 0.1 },
                whileHover: { scale: 1.12, y: -3 },
                className: `w-12 h-12 rounded-full ${color} flex items-center justify-center text-white shadow-subtle cursor-pointer transition-smooth`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 20 })
              },
              label
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 p-4 bg-card border border-border/60 rounded-xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground/60", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "@prasadcaworks" }),
              " ",
              "— Follow us for daily tax tips, deadline reminders, and compliance updates."
            ] }) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: 20 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { duration: 0.5, delay: 0.1 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-bold text-foreground mb-2 heading-accent", children: "Office Hours" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/55 text-sm mb-5 mt-3", children: "Walk-ins by appointment only. Call or WhatsApp to schedule a visit." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border/60 rounded-xl overflow-hidden shadow-subtle", children: OFFICE_HOURS.map(({ day, hours }, i) => {
              const isToday = i === hoursHighlightIndex;
              const isClosed = hours === "Closed";
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: `flex items-center justify-between px-5 py-3 text-sm ${isToday ? "bg-accent/10 border-l-4 border-accent" : "border-l-4 border-transparent"} ${i < OFFICE_HOURS.length - 1 ? "border-b border-border/40" : ""}`,
                  "data-ocid": `hours-row-${day.toLowerCase()}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        className: `font-medium ${isToday ? "text-accent" : "text-foreground"}`,
                        children: [
                          day,
                          isToday && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2 text-xs bg-accent text-accent-foreground px-1.5 py-0.5 rounded-full font-semibold", children: "Today" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: isClosed ? "text-foreground/40 italic" : isToday ? "text-accent font-semibold" : "text-foreground/60",
                        children: hours
                      }
                    )
                  ]
                },
                day
              );
            }) })
          ]
        }
      )
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "gradient-hero py-12", "data-ocid": "contact-cta-banner", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-bold text-foreground mb-3", children: "Need Immediate Assistance?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/60 mb-6 max-w-xl mx-auto", children: "For urgent tax or compliance matters, call us directly or WhatsApp for a quick response." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4 justify-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "tel:+919876543210", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "lg",
                  className: "bg-accent text-accent-foreground hover:bg-accent/90 font-semibold shadow-elevated transition-smooth",
                  "data-ocid": "cta-call-btn",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 16, className: "mr-2" }),
                    "Call Now"
                  ]
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: "https://wa.me/919876543210",
                  target: "_blank",
                  rel: "noopener noreferrer",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "lg",
                      variant: "outline",
                      className: "border-foreground/30 text-foreground hover:bg-foreground/10 font-semibold transition-smooth",
                      "data-ocid": "cta-whatsapp-btn",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { size: 16, className: "mr-2" }),
                        "WhatsApp Us"
                      ]
                    }
                  )
                }
              )
            ] })
          ]
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border/20 mt-10 mb-6" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-foreground/40 text-xs", children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        ". Built with love using",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`,
            target: "_blank",
            rel: "noopener noreferrer",
            className: "underline hover:text-foreground/60 transition-smooth",
            children: "caffeine.ai"
          }
        )
      ] })
    ] })
  ] });
}
export {
  ContactPage
};
