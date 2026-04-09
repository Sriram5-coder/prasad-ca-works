import { createActor } from "@/backend";
import type { ContactLead, Testimonial } from "@/backend.d";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useActor } from "@caffeineai/core-infrastructure";
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  LogIn,
  LogOut,
  Mail,
  MessageSquare,
  Phone,
  Settings,
  Shield,
  Star,
  Trash2,
  User,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useAdminApproveTestimonial,
  useAdminDeleteTestimonial,
  useAdminGetAllTestimonials,
  useGetContactLeads,
} from "../hooks/useQueries";

// ─── Star display ─────────────────────────────────────────────────────────────
function StarDisplay({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={13}
          className={
            n <= rating
              ? "fill-amber-400 text-amber-400"
              : "text-muted-foreground"
          }
        />
      ))}
    </div>
  );
}

// ─── Testimonial admin row ────────────────────────────────────────────────────
function TestimonialAdminCard({ t }: { t: Testimonial }) {
  const approve = useAdminApproveTestimonial();
  const del = useAdminDeleteTestimonial();
  const rating = t.rating != null ? Number(t.rating) : 0;

  const handleApprove = async () => {
    try {
      await approve.mutateAsync(t.id);
      toast.success("Testimonial approved and published.");
    } catch {
      toast.error("Failed to approve. Try again.");
    }
  };

  const handleDelete = async () => {
    if (
      !window.confirm(
        "Are you sure you want to delete this testimonial? This cannot be undone.",
      )
    )
      return;
    try {
      await del.mutateAsync(t.id);
      toast.success("Testimonial deleted.");
    } catch {
      toast.error("Failed to delete. Try again.");
    }
  };

  return (
    <Card
      className={`border-l-4 ${t.isApproved ? "border-l-accent" : "border-l-amber-400"}`}
    >
      <CardContent className="p-5 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-display font-semibold text-sm text-foreground">
                {t.name}
              </span>
              <Badge
                variant="outline"
                className={`text-[10px] ${t.isApproved ? "border-accent/40 text-accent" : "border-amber-400/50 text-amber-600"}`}
              >
                {t.isApproved ? "Published" : "Pending Review"}
              </Badge>
            </div>
            <div className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5 flex-wrap">
              {t.company && <span>{t.company}</span>}
              {t.industry && (
                <>
                  <span>·</span>
                  <span>{t.industry}</span>
                </>
              )}
            </div>
          </div>
          {rating > 0 && <StarDisplay rating={rating} />}
        </div>

        <p className="text-sm text-foreground/75 leading-relaxed italic">
          &ldquo;{t.feedback}&rdquo;
        </p>

        <div className="flex items-center gap-2 pt-1 flex-wrap">
          {!t.isApproved && (
            <Button
              size="sm"
              variant="outline"
              className="border-accent/40 text-accent hover:bg-accent hover:text-accent-foreground text-xs h-8"
              onClick={handleApprove}
              disabled={approve.isPending}
              data-ocid="admin-approve-testimonial"
            >
              <CheckCircle2 size={13} className="mr-1.5" />
              Approve & Publish
            </Button>
          )}
          <Button
            size="sm"
            variant="outline"
            className="border-destructive/40 text-destructive hover:bg-destructive hover:text-destructive-foreground text-xs h-8 ml-auto"
            onClick={handleDelete}
            disabled={del.isPending}
            data-ocid="admin-delete-testimonial"
          >
            <Trash2 size={13} className="mr-1.5" />
            Delete
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Contact lead row ─────────────────────────────────────────────────────────
function ContactLeadCard({ lead }: { lead: ContactLead }) {
  const date = new Date(Number(lead.createdAt) / 1_000_000).toLocaleDateString(
    "en-IN",
    { day: "numeric", month: "short", year: "numeric" },
  );
  return (
    <Card className="teal-border-left">
      <CardContent className="p-4 space-y-2">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div className="min-w-0">
            <div className="font-display font-semibold text-sm text-foreground">
              {lead.name}
            </div>
            <div className="text-xs text-muted-foreground">{lead.subject}</div>
          </div>
          <span className="text-xs text-muted-foreground whitespace-nowrap">
            {date}
          </span>
        </div>
        <div className="flex items-center gap-4 flex-wrap text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Mail size={11} />
            {lead.email}
          </span>
          {lead.phone && (
            <span className="flex items-center gap-1">
              <Phone size={11} />
              {lead.phone}
            </span>
          )}
        </div>
        {lead.message && (
          <p className="text-xs text-foreground/70 leading-relaxed border-t border-border pt-2">
            {lead.message}
          </p>
        )}
      </CardContent>
    </Card>
  );
}

// ─── Set admin principal ──────────────────────────────────────────────────────
function SetAdminPanel() {
  const { actor } = useActor(createActor);
  const [principal, setPrincipal] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSet = async () => {
    if (!principal.trim()) {
      toast.error("Please enter a principal ID.");
      return;
    }
    setLoading(true);
    try {
      await actor?.setAdminPrincipal(principal.trim());
      toast.success("Admin principal set successfully.");
      setPrincipal("");
    } catch {
      toast.error("Failed to set admin principal. Check the principal ID.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-accent/20">
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          <Settings size={16} className="text-accent" />
          Admin Setup
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground">
          Set or update the admin principal that has full access to this panel.
          Use your Internet Identity principal ID.
        </p>
        <div className="flex gap-2">
          <input
            type="text"
            value={principal}
            onChange={(e) => setPrincipal(e.target.value)}
            placeholder="Principal ID (e.g. xxxxx-xxxxx-...)"
            className="flex-1 min-w-0 px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
            data-ocid="admin-set-principal-input"
          />
          <Button
            size="sm"
            className="bg-accent text-accent-foreground hover:bg-accent/90 whitespace-nowrap"
            onClick={handleSet}
            disabled={loading}
            data-ocid="admin-set-principal-btn"
          >
            {loading ? "Saving…" : "Set Admin"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Tab navigation ───────────────────────────────────────────────────────────
type AdminTab = "testimonials" | "contacts" | "setup";

const TABS: { id: AdminTab; label: string; icon: React.ElementType }[] = [
  { id: "testimonials", label: "Testimonials", icon: MessageSquare },
  { id: "contacts", label: "Contact Leads", icon: ClipboardList },
  { id: "setup", label: "Setup", icon: Settings },
];

// ─── Main export ──────────────────────────────────────────────────────────────
export function AdminPage() {
  const { loginStatus, login, clear } = useInternetIdentity();
  const isLoggedIn = loginStatus === "success";
  const [activeTab, setActiveTab] = useState<AdminTab>("testimonials");

  const { data: testimonials, isLoading: testimonialsLoading } =
    useAdminGetAllTestimonials();
  const { data: contacts, isLoading: contactsLoading } = useGetContactLeads();

  const pending = testimonials?.filter((t) => !t.isApproved) ?? [];
  const approved = testimonials?.filter((t) => t.isApproved) ?? [];

  if (!isLoggedIn) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-background px-4">
        <Card className="w-full max-w-sm">
          <CardContent className="p-8 flex flex-col items-center text-center gap-5">
            <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center">
              <Shield size={26} className="text-accent" />
            </div>
            <div>
              <h2 className="font-display font-bold text-xl text-foreground mb-2">
                Admin Access Required
              </h2>
              <p className="text-muted-foreground text-sm">
                Sign in with Internet Identity to access the Prasad CA Works
                admin panel.
              </p>
            </div>
            <Button
              className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold w-full"
              onClick={() => login()}
              data-ocid="admin-login-btn"
            >
              <LogIn size={16} className="mr-2" />
              Sign in with Internet Identity
            </Button>
            <p className="text-xs text-muted-foreground">
              Only authorised principals can access this area.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <section className="bg-primary py-8">
        <div className="container mx-auto px-4 flex items-center justify-between gap-4 flex-wrap">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Shield size={16} className="text-accent" />
              <span className="text-accent text-xs font-semibold uppercase tracking-wider">
                Admin Panel
              </span>
            </div>
            <h1 className="font-display font-bold text-2xl md:text-3xl text-primary-foreground">
              Prasad CA Works — Admin
            </h1>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
            onClick={() => clear()}
            data-ocid="admin-logout-btn"
          >
            <LogOut size={14} className="mr-2" />
            Sign Out
          </Button>
        </div>
      </section>

      {/* Stats row */}
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            {
              label: "Total Reviews",
              value: testimonials?.length ?? 0,
              icon: MessageSquare,
              color: "text-accent",
            },
            {
              label: "Pending Review",
              value: pending.length,
              icon: AlertTriangle,
              color: "text-amber-500",
            },
            {
              label: "Published",
              value: approved.length,
              icon: CheckCircle2,
              color: "text-accent",
            },
            {
              label: "Contact Leads",
              value: contacts?.length ?? 0,
              icon: BookOpen,
              color: "text-accent",
            },
          ].map(({ label, value, icon: Icon, color }) => (
            <Card key={label}>
              <CardContent className="p-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Icon size={17} className={color} />
                </div>
                <div>
                  <div className="font-display font-bold text-xl text-foreground">
                    {value}
                  </div>
                  <div className="text-xs text-muted-foreground">{label}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tab bar */}
        <div
          className="flex gap-1 bg-muted rounded-lg p-1 w-fit mb-8"
          data-ocid="admin-tabs"
        >
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              type="button"
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-medium transition-smooth ${
                activeTab === id
                  ? "bg-card text-foreground shadow-subtle"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              data-ocid={`admin-tab-${id}`}
            >
              <Icon size={14} />
              {label}
              {id === "testimonials" && pending.length > 0 && (
                <span className="ml-1 bg-amber-400 text-amber-900 text-[10px] font-bold rounded-full px-1.5 py-0.5 leading-none">
                  {pending.length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Tab content */}
        {activeTab === "testimonials" && (
          <div className="space-y-8">
            {testimonialsLoading ? (
              <div className="space-y-3">
                {["sk1", "sk2", "sk3", "sk4"].map((k) => (
                  <Skeleton key={k} className="h-32 rounded-xl" />
                ))}
              </div>
            ) : (
              <>
                {pending.length > 0 && (
                  <div>
                    <h2 className="font-display font-bold text-lg text-foreground mb-4 flex items-center gap-2">
                      <AlertTriangle size={17} className="text-amber-500" />
                      Pending Review ({pending.length})
                    </h2>
                    <div className="space-y-3">
                      {pending.map((t) => (
                        <TestimonialAdminCard key={t.id.toString()} t={t} />
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <h2 className="font-display font-bold text-lg text-foreground mb-4 flex items-center gap-2">
                    <CheckCircle2 size={17} className="text-accent" />
                    Published ({approved.length})
                  </h2>
                  {approved.length === 0 ? (
                    <Card>
                      <CardContent className="p-8 text-center text-muted-foreground text-sm">
                        No published testimonials yet. Approve pending reviews
                        to make them visible to visitors.
                      </CardContent>
                    </Card>
                  ) : (
                    <div className="space-y-3">
                      {approved.map((t) => (
                        <TestimonialAdminCard key={t.id.toString()} t={t} />
                      ))}
                    </div>
                  )}
                </div>

                {!testimonials || testimonials.length === 0 ? (
                  <Card>
                    <CardContent className="p-10 text-center">
                      <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3">
                        <MessageSquare size={22} className="text-accent" />
                      </div>
                      <p className="text-muted-foreground text-sm">
                        No testimonials submitted yet. Share the feedback form
                        link with clients.
                      </p>
                    </CardContent>
                  </Card>
                ) : null}
              </>
            )}
          </div>
        )}

        {activeTab === "contacts" && (
          <div>
            <h2 className="font-display font-bold text-lg text-foreground mb-4 flex items-center gap-2">
              <User size={17} className="text-accent" />
              Contact Enquiries ({contacts?.length ?? 0})
            </h2>
            {contactsLoading ? (
              <div className="space-y-3">
                {["sk1", "sk2", "sk3", "sk4"].map((k) => (
                  <Skeleton key={k} className="h-24 rounded-xl" />
                ))}
              </div>
            ) : !contacts || contacts.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center text-muted-foreground text-sm">
                  No contact enquiries yet.
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {[...contacts]
                  .sort((a, b) => Number(b.createdAt) - Number(a.createdAt))
                  .map((lead) => (
                    <ContactLeadCard key={lead.id.toString()} lead={lead} />
                  ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "setup" && (
          <div className="max-w-xl space-y-6">
            <SetAdminPanel />
            <Card className="border-muted">
              <CardContent className="p-5 space-y-2">
                <h3 className="font-display font-semibold text-sm text-foreground">
                  Admin Notes
                </h3>
                <ul className="text-sm text-muted-foreground space-y-1.5 list-disc list-inside">
                  <li>
                    Approve testimonials from the Testimonials tab before they
                    appear publicly on the site.
                  </li>
                  <li>
                    Deleted testimonials are permanent and cannot be recovered.
                  </li>
                  <li>
                    Contact leads are received from the site's Contact page.
                  </li>
                  <li>
                    Use "Set Admin" only once after first deployment to register
                    your Internet Identity principal.
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
