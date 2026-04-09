import type { Testimonial } from "@/backend.d";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  Building2,
  CheckCircle2,
  MessageSquare,
  Send,
  Star,
  User,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useGetTestimonials, useSubmitTestimonial } from "../hooks/useQueries";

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
  "Other",
];

function StarRating({
  value,
  onChange,
}: {
  value: number;
  onChange?: (v: number) => void;
}) {
  const [hovered, setHovered] = useState(0);
  const display = hovered || value;
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange?.(n)}
          onMouseEnter={() => onChange && setHovered(n)}
          onMouseLeave={() => onChange && setHovered(0)}
          className={`transition-smooth ${onChange ? "cursor-pointer hover:scale-110" : "cursor-default"}`}
          aria-label={`${n} star${n > 1 ? "s" : ""}`}
        >
          <Star
            size={20}
            className={
              n <= display
                ? "fill-amber-400 text-amber-400"
                : "text-muted-foreground"
            }
          />
        </button>
      ))}
    </div>
  );
}

function TestimonialCard({ t, index }: { t: Testimonial; index: number }) {
  const rating = t.rating != null ? Number(t.rating) : 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
    >
      <Card className="card-hover h-full flex flex-col">
        <CardContent className="p-6 flex flex-col gap-4 h-full">
          {rating > 0 && <StarRating value={rating} />}
          <blockquote className="text-foreground/80 text-sm leading-relaxed flex-1 italic">
            &ldquo;{t.feedback}&rdquo;
          </blockquote>
          <div className="flex items-center gap-3 pt-2 border-t border-border">
            <div className="w-9 h-9 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
              <User size={16} className="text-accent" />
            </div>
            <div className="min-w-0">
              <div className="font-display font-semibold text-sm text-foreground truncate">
                {t.name}
              </div>
              <div className="text-xs text-muted-foreground flex items-center gap-1.5 truncate">
                <Building2 size={11} className="flex-shrink-0" />
                <span className="truncate">{t.company}</span>
                {t.industry && (
                  <>
                    <span>·</span>
                    <span className="truncate">{t.industry}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

type FormState = {
  name: string;
  company: string;
  industry: string;
  feedback: string;
  rating: number;
};

function FeedbackForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    company: "",
    industry: "",
    feedback: "",
    rating: 0,
  });
  const [submitted, setSubmitted] = useState(false);
  const submit = useSubmitTestimonial();

  const set = (key: keyof FormState, value: string | number) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.feedback.trim()) {
      toast.error("Name and feedback are required.");
      return;
    }
    try {
      await submit.mutateAsync({
        ...form,
        rating: form.rating || undefined,
      });
      setSubmitted(true);
    } catch {
      toast.error("Failed to submit. Please try again.");
    }
  };

  if (submitted) {
    return (
      <Card className="border-accent/30">
        <CardContent className="p-10 flex flex-col items-center text-center gap-4">
          <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center">
            <CheckCircle2 size={28} className="text-accent" />
          </div>
          <div>
            <h3 className="font-display font-bold text-xl text-foreground mb-2">
              Thank you for your feedback!
            </h3>
            <p className="text-muted-foreground text-sm max-w-sm">
              Your review will appear on this page once it&apos;s verified by
              our team. We appreciate you taking the time.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="border-accent/40 text-accent hover:bg-accent hover:text-accent-foreground"
            onClick={() => setSubmitted(false)}
          >
            Submit another review
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-accent/20">
      <CardContent className="p-6 md:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
            <MessageSquare size={18} className="text-accent" />
          </div>
          <div>
            <h3 className="font-display font-bold text-lg text-foreground">
              Share Your Experience
            </h3>
            <p className="text-muted-foreground text-sm">
              Your feedback helps others find trustworthy CA services.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                className="text-sm font-medium text-foreground"
                htmlFor="t-name"
              >
                Your Name <span className="text-destructive">*</span>
              </label>
              <input
                id="t-name"
                type="text"
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
                placeholder="Rajesh Kumar"
                className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
                required
                data-ocid="testimonial-name"
              />
            </div>
            <div className="space-y-1.5">
              <label
                className="text-sm font-medium text-foreground"
                htmlFor="t-company"
              >
                Company / Organisation
              </label>
              <input
                id="t-company"
                type="text"
                value={form.company}
                onChange={(e) => set("company", e.target.value)}
                placeholder="Rajesh Enterprises"
                className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
                data-ocid="testimonial-company"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              className="text-sm font-medium text-foreground"
              htmlFor="t-industry"
            >
              Industry
            </label>
            <select
              id="t-industry"
              value={form.industry}
              onChange={(e) => set("industry", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
              data-ocid="testimonial-industry"
            >
              <option value="">Select your industry (optional)</option>
              {INDUSTRIES.map((ind) => (
                <option key={ind} value={ind}>
                  {ind}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <div className="text-sm font-medium text-foreground">
              Rating (optional)
            </div>
            <fieldset className="border-0 p-0 m-0">
              <legend className="sr-only">Star rating</legend>
              <StarRating
                value={form.rating}
                onChange={(v) => set("rating", v)}
              />
            </fieldset>
          </div>

          <div className="space-y-1.5">
            <label
              className="text-sm font-medium text-foreground"
              htmlFor="t-feedback"
            >
              Your Feedback <span className="text-destructive">*</span>
            </label>
            <Textarea
              id="t-feedback"
              value={form.feedback}
              onChange={(e) => set("feedback", e.target.value)}
              placeholder="Share how Prasad CA Works helped you — the service you used, the outcome, what stood out…"
              rows={4}
              className="resize-none"
              required
              data-ocid="testimonial-feedback"
            />
          </div>

          <Button
            type="submit"
            disabled={submit.isPending}
            className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold w-full"
            data-ocid="testimonial-submit"
          >
            {submit.isPending ? (
              "Submitting…"
            ) : (
              <>
                <Send size={15} className="mr-2" />
                Submit Feedback
              </>
            )}
          </Button>
          <p className="text-xs text-muted-foreground text-center">
            All feedback is verified before publishing to ensure authenticity.
            We do not display fake or anonymous reviews.
          </p>
        </form>
      </CardContent>
    </Card>
  );
}

export function TestimonialsPage() {
  const { data: testimonials, isLoading } = useGetTestimonials();

  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="gradient-hero py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="mb-4 bg-accent/20 text-accent border-accent/30 text-xs uppercase tracking-widest">
              Client Voices
            </Badge>
            <h1 className="font-display font-bold text-3xl md:text-4xl text-primary-foreground mb-4">
              What Our Clients Say
            </h1>
            <p className="text-primary-foreground/60 text-base md:text-lg max-w-2xl mx-auto">
              Real feedback from real clients — submitted directly through our
              platform. Every review is verified by our team before it goes
              live.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Notice strip */}
      <div className="bg-accent/5 border-b border-accent/10 py-3">
        <div className="container mx-auto px-4 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <CheckCircle2 size={15} className="text-accent flex-shrink-0" />
          <span>
            All testimonials are submitted by real clients and reviewed before
            publishing. No fake ratings. No placeholder reviews.
          </span>
        </div>
      </div>

      {/* Testimonials grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {["sk1", "sk2", "sk3", "sk4", "sk5", "sk6"].map((k) => (
                <Skeleton key={k} className="h-52 rounded-xl" />
              ))}
            </div>
          ) : !testimonials || testimonials.length === 0 ? (
            <div
              className="text-center py-20 px-4"
              data-ocid="testimonials-empty"
            >
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <MessageSquare size={28} className="text-accent" />
              </div>
              <h3 className="font-display font-bold text-xl text-foreground mb-2">
                No client reviews yet — be our first!
              </h3>
              <p className="text-muted-foreground text-sm max-w-sm mx-auto">
                We have helped many clients offline. Share your experience below
                and help others find trustworthy CA services.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((t, i) => (
                <TestimonialCard key={t.id.toString()} t={t} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Feedback form */}
      <section className="section-grey py-16">
        <div className="container mx-auto px-4 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="text-center mb-10"
          >
            <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-3">
              Worked With Us?
            </h2>
            <p className="text-muted-foreground">
              Share your experience — it helps other businesses and individuals
              make informed decisions when choosing a CA.
            </p>
          </motion.div>
          <FeedbackForm />
        </div>
      </section>
    </div>
  );
}
