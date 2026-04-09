import List "mo:core/List";
import BookingTypes "types/booking";
import ContactTypes "types/contact";
import TestimonialTypes "types/testimonial";
import PaymentTypes "types/payment";
import BookingApi "mixins/booking-api";
import ContactApi "mixins/contact-api";
import TestimonialApi "mixins/testimonial-api";
import PaymentApi "mixins/payment-api";
import Migration "migration";

(with migration = Migration.run)
actor {
  // --- Booking state ---
  let bookings = List.empty<BookingTypes.Booking>();
  let nextBookingId = { var value : Nat = 0 };

  // --- Contact leads state ---
  let leads = List.empty<ContactTypes.ContactLead>();
  let nextLeadId = { var value : Nat = 0 };

  // --- Testimonials state ---
  let testimonials = List.empty<TestimonialTypes.Testimonial>();
  let nextTestimonialId = { var value : Nat = 0 };
  // Admin principal stored as Text (empty = unset, first caller of setAdminPrincipal becomes admin)
  let adminPrincipal = { var value : Text = "" };

  // --- Stripe payment sessions state ---
  let stripeSessions = List.empty<PaymentTypes.StripeSession>();
  let nextSessionId = { var value : Nat = 0 };

  include BookingApi(bookings, nextBookingId);
  include ContactApi(leads, nextLeadId);
  include TestimonialApi(testimonials, nextTestimonialId, adminPrincipal);
  include PaymentApi(stripeSessions, nextSessionId, bookings);
};
