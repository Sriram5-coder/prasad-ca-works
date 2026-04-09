import { c as createLucideIcon, E as useInternetIdentity, r as reactExports, j as jsxRuntimeExports, B as Button, M as MessageSquare, e as BookOpen, d as ClipboardList, s as Mail, P as Phone } from "./index-BPak7Pk6.js";
import { g as useAdminGetAllTestimonials, h as useGetContactLeads, i as useAdminApproveTestimonial, j as useAdminDeleteTestimonial, k as useActor, l as createActor } from "./useQueries-CcakcMoe.js";
import { B as Badge } from "./badge-DzyEtqIE.js";
import { C as Card, a as CardContent, b as CardHeader, c as CardTitle } from "./card-CWg6hJHi.js";
import { S as Skeleton } from "./skeleton-uzfnEkEu.js";
import { u as ue } from "./index-DPZcIaYi.js";
import { S as Shield } from "./shield-gY-r1pCs.js";
import { T as TriangleAlert } from "./triangle-alert-B5MxYj_c.js";
import { C as CircleCheck } from "./circle-check-DV0yuIzk.js";
import { U as User } from "./user-ChE8eRpN.js";
import { S as Star } from "./star-CRrygFVI.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "m10 17 5-5-5-5", key: "1bsop3" }],
  ["path", { d: "M15 12H3", key: "6jk70r" }],
  ["path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4", key: "u53s6r" }]
];
const LogIn = createLucideIcon("log-in", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
  ["path", { d: "M21 12H9", key: "dn1m92" }],
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
];
const LogOut = createLucideIcon("log-out", __iconNode$2);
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
      d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
      key: "1qme2f"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Settings = createLucideIcon("settings", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
];
const Trash2 = createLucideIcon("trash-2", __iconNode);
function StarDisplay({ rating }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5", children: [1, 2, 3, 4, 5].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    Star,
    {
      size: 13,
      className: n <= rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground"
    },
    n
  )) });
}
function TestimonialAdminCard({ t }) {
  const approve = useAdminApproveTestimonial();
  const del = useAdminDeleteTestimonial();
  const rating = t.rating != null ? Number(t.rating) : 0;
  const handleApprove = async () => {
    try {
      await approve.mutateAsync(t.id);
      ue.success("Testimonial approved and published.");
    } catch {
      ue.error("Failed to approve. Try again.");
    }
  };
  const handleDelete = async () => {
    if (!window.confirm(
      "Are you sure you want to delete this testimonial? This cannot be undone."
    ))
      return;
    try {
      await del.mutateAsync(t.id);
      ue.success("Testimonial deleted.");
    } catch {
      ue.error("Failed to delete. Try again.");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Card,
    {
      className: `border-l-4 ${t.isApproved ? "border-l-accent" : "border-l-amber-400"}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-sm text-foreground", children: t.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: `text-[10px] ${t.isApproved ? "border-accent/40 text-accent" : "border-amber-400/50 text-amber-600"}`,
                  children: t.isApproved ? "Published" : "Pending Review"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground flex items-center gap-1 mt-0.5 flex-wrap", children: [
              t.company && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t.company }),
              t.industry && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "·" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t.industry })
              ] })
            ] })
          ] }),
          rating > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(StarDisplay, { rating })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground/75 leading-relaxed italic", children: [
          "“",
          t.feedback,
          "”"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 pt-1 flex-wrap", children: [
          !t.isApproved && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "outline",
              className: "border-accent/40 text-accent hover:bg-accent hover:text-accent-foreground text-xs h-8",
              onClick: handleApprove,
              disabled: approve.isPending,
              "data-ocid": "admin-approve-testimonial",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 13, className: "mr-1.5" }),
                "Approve & Publish"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "outline",
              className: "border-destructive/40 text-destructive hover:bg-destructive hover:text-destructive-foreground text-xs h-8 ml-auto",
              onClick: handleDelete,
              disabled: del.isPending,
              "data-ocid": "admin-delete-testimonial",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 13, className: "mr-1.5" }),
                "Delete"
              ]
            }
          )
        ] })
      ] })
    }
  );
}
function ContactLeadCard({ lead }) {
  const date = new Date(Number(lead.createdAt) / 1e6).toLocaleDateString(
    "en-IN",
    { day: "numeric", month: "short", year: "numeric" }
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "teal-border-left", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 space-y-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-semibold text-sm text-foreground", children: lead.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: lead.subject })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground whitespace-nowrap", children: date })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 flex-wrap text-xs text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 11 }),
        lead.email
      ] }),
      lead.phone && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 11 }),
        lead.phone
      ] })
    ] }),
    lead.message && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-foreground/70 leading-relaxed border-t border-border pt-2", children: lead.message })
  ] }) });
}
function SetAdminPanel() {
  const { actor } = useActor(createActor);
  const [principal, setPrincipal] = reactExports.useState("");
  const [loading, setLoading] = reactExports.useState(false);
  const handleSet = async () => {
    if (!principal.trim()) {
      ue.error("Please enter a principal ID.");
      return;
    }
    setLoading(true);
    try {
      await (actor == null ? void 0 : actor.setAdminPrincipal(principal.trim()));
      ue.success("Admin principal set successfully.");
      setPrincipal("");
    } catch {
      ue.error("Failed to set admin principal. Check the principal ID.");
    } finally {
      setLoading(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-accent/20", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { size: 16, className: "text-accent" }),
      "Admin Setup"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Set or update the admin principal that has full access to this panel. Use your Internet Identity principal ID." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "text",
            value: principal,
            onChange: (e) => setPrincipal(e.target.value),
            placeholder: "Principal ID (e.g. xxxxx-xxxxx-...)",
            className: "flex-1 min-w-0 px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-smooth",
            "data-ocid": "admin-set-principal-input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "sm",
            className: "bg-accent text-accent-foreground hover:bg-accent/90 whitespace-nowrap",
            onClick: handleSet,
            disabled: loading,
            "data-ocid": "admin-set-principal-btn",
            children: loading ? "Saving…" : "Set Admin"
          }
        )
      ] })
    ] })
  ] });
}
const TABS = [
  { id: "testimonials", label: "Testimonials", icon: MessageSquare },
  { id: "contacts", label: "Contact Leads", icon: ClipboardList },
  { id: "setup", label: "Setup", icon: Settings }
];
function AdminPage() {
  const { loginStatus, login, clear } = useInternetIdentity();
  const isLoggedIn = loginStatus === "success";
  const [activeTab, setActiveTab] = reactExports.useState("testimonials");
  const { data: testimonials, isLoading: testimonialsLoading } = useAdminGetAllTestimonials();
  const { data: contacts, isLoading: contactsLoading } = useGetContactLeads();
  const pending = (testimonials == null ? void 0 : testimonials.filter((t) => !t.isApproved)) ?? [];
  const approved = (testimonials == null ? void 0 : testimonials.filter((t) => t.isApproved)) ?? [];
  if (!isLoggedIn) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[70vh] flex items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "w-full max-w-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-8 flex flex-col items-center text-center gap-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 26, className: "text-accent" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl text-foreground mb-2", children: "Admin Access Required" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Sign in with Internet Identity to access the Prasad CA Works admin panel." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          className: "bg-accent text-accent-foreground hover:bg-accent/90 font-semibold w-full",
          onClick: () => login(),
          "data-ocid": "admin-login-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { size: 16, className: "mr-2" }),
            "Sign in with Internet Identity"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Only authorised principals can access this area." })
    ] }) }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-primary py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 flex items-center justify-between gap-4 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 16, className: "text-accent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent text-xs font-semibold uppercase tracking-wider", children: "Admin Panel" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl md:text-3xl text-primary-foreground", children: "Prasad CA Works — Admin" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          className: "border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10",
          onClick: () => clear(),
          "data-ocid": "admin-logout-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { size: 14, className: "mr-2" }),
            "Sign Out"
          ]
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4 mb-8", children: [
        {
          label: "Total Reviews",
          value: (testimonials == null ? void 0 : testimonials.length) ?? 0,
          icon: MessageSquare,
          color: "text-accent"
        },
        {
          label: "Pending Review",
          value: pending.length,
          icon: TriangleAlert,
          color: "text-amber-500"
        },
        {
          label: "Published",
          value: approved.length,
          icon: CircleCheck,
          color: "text-accent"
        },
        {
          label: "Contact Leads",
          value: (contacts == null ? void 0 : contacts.length) ?? 0,
          icon: BookOpen,
          color: "text-accent"
        }
      ].map(({ label, value, icon: Icon, color }) => /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 17, className: color }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-bold text-xl text-foreground", children: value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: label })
        ] })
      ] }) }, label)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex gap-1 bg-muted rounded-lg p-1 w-fit mb-8",
          "data-ocid": "admin-tabs",
          children: TABS.map(({ id, label, icon: Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setActiveTab(id),
              className: `flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-medium transition-smooth ${activeTab === id ? "bg-card text-foreground shadow-subtle" : "text-muted-foreground hover:text-foreground"}`,
              "data-ocid": `admin-tab-${id}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 14 }),
                label,
                id === "testimonials" && pending.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1 bg-amber-400 text-amber-900 text-[10px] font-bold rounded-full px-1.5 py-0.5 leading-none", children: pending.length })
              ]
            },
            id
          ))
        }
      ),
      activeTab === "testimonials" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-8", children: testimonialsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: ["sk1", "sk2", "sk3", "sk4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 rounded-xl" }, k)) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        pending.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-lg text-foreground mb-4 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 17, className: "text-amber-500" }),
            "Pending Review (",
            pending.length,
            ")"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: pending.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(TestimonialAdminCard, { t }, t.id.toString())) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-lg text-foreground mb-4 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 17, className: "text-accent" }),
            "Published (",
            approved.length,
            ")"
          ] }),
          approved.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-8 text-center text-muted-foreground text-sm", children: "No published testimonials yet. Approve pending reviews to make them visible to visitors." }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: approved.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(TestimonialAdminCard, { t }, t.id.toString())) })
        ] }),
        !testimonials || testimonials.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-10 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { size: 22, className: "text-accent" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "No testimonials submitted yet. Share the feedback form link with clients." })
        ] }) }) : null
      ] }) }),
      activeTab === "contacts" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-lg text-foreground mb-4 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(User, { size: 17, className: "text-accent" }),
          "Contact Enquiries (",
          (contacts == null ? void 0 : contacts.length) ?? 0,
          ")"
        ] }),
        contactsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: ["sk1", "sk2", "sk3", "sk4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 rounded-xl" }, k)) }) : !contacts || contacts.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-8 text-center text-muted-foreground text-sm", children: "No contact enquiries yet." }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [...contacts].sort((a, b) => Number(b.createdAt) - Number(a.createdAt)).map((lead) => /* @__PURE__ */ jsxRuntimeExports.jsx(ContactLeadCard, { lead }, lead.id.toString())) })
      ] }),
      activeTab === "setup" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SetAdminPanel, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5 space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: "Admin Notes" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "text-sm text-muted-foreground space-y-1.5 list-disc list-inside", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Approve testimonials from the Testimonials tab before they appear publicly on the site." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Deleted testimonials are permanent and cannot be recovered." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Contact leads are received from the site's Contact page." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: 'Use "Set Admin" only once after first deployment to register your Internet Identity principal.' })
          ] })
        ] }) })
      ] })
    ] })
  ] });
}
export {
  AdminPage
};
