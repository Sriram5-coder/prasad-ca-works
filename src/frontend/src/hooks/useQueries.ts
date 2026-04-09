import { createActor } from "@/backend";
import type { Booking, ContactLead, Testimonial } from "@/backend.d";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  BookingFormData,
  ContactFormData,
  TestimonialFormData,
} from "../types";

// ─── Bookings ───────────────────────────────────────────────────────────────

export function useSubmitBooking() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (data: BookingFormData) => {
      if (!actor) throw new Error("Not connected");
      const id = await actor.submitBooking(
        data.name,
        data.email,
        data.phone,
        data.serviceCategory,
        data.preferredDate,
        data.preferredTime,
        data.consultantName ?? "",
        data.queryDescription,
      );
      return id;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["bookings"] }),
  });
}

export function useSubmitGeneralGuidanceBooking() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (data: BookingFormData) => {
      if (!actor) throw new Error("Not connected");
      const id = await actor.submitGeneralGuidanceBooking(
        data.name,
        data.email,
        data.phone,
        data.preferredDate,
        data.preferredTime,
        data.queryDescription,
      );
      return id;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["bookings"] }),
  });
}

export function useGetBookings() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Booking[]>({
    queryKey: ["bookings"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getBookings();
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Stripe / Payment ────────────────────────────────────────────────────────

export function useCreateConsultationCheckout() {
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async (bookingId: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.createConsultationCheckout(bookingId);
    },
  });
}

export function useGetPaymentStatus(bookingId: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["payment-status", bookingId?.toString()],
    queryFn: async () => {
      if (!actor || bookingId === null) return null;
      return actor.getPaymentStatus(bookingId);
    },
    enabled: !!actor && !isFetching && bookingId !== null,
    refetchInterval: 3000,
  });
}

export function useVerifyConsultationPayment() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (sessionId: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.verifyConsultationPayment(sessionId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["payment-status"] }),
  });
}

// ─── Contact Leads ───────────────────────────────────────────────────────────

export function useSubmitContactLead() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (data: ContactFormData) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitContactLead(
        data.name,
        data.email,
        data.phone,
        data.subject,
        data.message,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["contact-leads"] }),
  });
}

export function useGetContactLeads() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<ContactLead[]>({
    queryKey: ["contact-leads"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getContactLeads();
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Testimonials ────────────────────────────────────────────────────────────

export function useGetTestimonials() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Testimonial[]>({
    queryKey: ["testimonials"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getApprovedTestimonials();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitTestimonial() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (data: TestimonialFormData) => {
      if (!actor) throw new Error("Not connected");
      const ratingBigint = data.rating != null ? BigInt(data.rating) : null;
      return actor.submitTestimonial(
        data.name,
        data.company,
        data.industry,
        data.feedback,
        ratingBigint,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["testimonials"] }),
  });
}

// ─── Admin Testimonials ───────────────────────────────────────────────────────

export function useAdminGetAllTestimonials() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Testimonial[]>({
    queryKey: ["admin-testimonials"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.adminGetAllTestimonials();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAdminApproveTestimonial() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.adminApproveTestimonial(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-testimonials"] });
      qc.invalidateQueries({ queryKey: ["testimonials"] });
    },
  });
}

export function useAdminDeleteTestimonial() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.adminDeleteTestimonial(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-testimonials"] });
      qc.invalidateQueries({ queryKey: ["testimonials"] });
    },
  });
}
