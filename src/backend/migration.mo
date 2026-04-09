import List "mo:core/List";
import BookingTypes "types/booking";
import ContactTypes "types/contact";
import TestimonialTypes "types/testimonial";
import PaymentTypes "types/payment";

module {
  // Old types defined inline (from .old/src/backend/types/booking.mo)
  type OldBooking = {
    id : Nat;
    name : Text;
    email : Text;
    phone : Text;
    serviceCategory : Text;
    preferredDate : Text;
    preferredTime : Text;
    consultantName : Text;
    queryDescription : Text;
    status : Text;
    createdAt : Int;
  };

  type OldActor = {
    bookings : List.List<OldBooking>;
    nextBookingId : { var value : Nat };
    leads : List.List<ContactTypes.ContactLead>;
    nextLeadId : { var value : Nat };
  };

  type NewActor = {
    bookings : List.List<BookingTypes.Booking>;
    nextBookingId : { var value : Nat };
    leads : List.List<ContactTypes.ContactLead>;
    nextLeadId : { var value : Nat };
    testimonials : List.List<TestimonialTypes.Testimonial>;
    nextTestimonialId : { var value : Nat };
    adminPrincipal : { var value : Text };
    stripeSessions : List.List<PaymentTypes.StripeSession>;
    nextSessionId : { var value : Nat };
  };

  public func run(old : OldActor) : NewActor {
    let bookings = old.bookings.map<OldBooking, BookingTypes.Booking>(
      func(b) {
        {
          b with
          consultationType = #serviceSpecific : BookingTypes.ConsultationType;
          paymentStatus = #na : BookingTypes.PaymentStatus;
        }
      }
    );
    {
      bookings;
      nextBookingId = old.nextBookingId;
      leads = old.leads;
      nextLeadId = old.nextLeadId;
      testimonials = List.empty<TestimonialTypes.Testimonial>();
      nextTestimonialId = { var value = 0 };
      adminPrincipal = { var value = "" };
      stripeSessions = List.empty<PaymentTypes.StripeSession>();
      nextSessionId = { var value = 0 };
    };
  };
};
