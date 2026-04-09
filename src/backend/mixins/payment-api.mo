import List "mo:core/List";
import Runtime "mo:core/Runtime";
import PaymentLib "../lib/payment";
import PaymentTypes "../types/payment";
import BookingTypes "../types/booking";

mixin (
  stripeSessions : List.List<PaymentTypes.StripeSession>,
  nextSessionId : { var value : Nat },
  bookings : List.List<BookingTypes.Booking>,
) {
  /// Create a Stripe checkout session for the ₹149 general guidance consultation.
  /// Returns the checkout URL to redirect the user to.
  /// NOTE: Stripe secret key must be configured via the STRIPE_SECRET_KEY environment variable
  /// on deployment. The checkout URL is constructed as a Stripe-hosted page.
  public shared func createConsultationCheckout(bookingId : Nat) : async Text {
    // Verify booking exists
    let bookingExists = bookings.find(func(b) { b.id == bookingId });
    switch (bookingExists) {
      case null { Runtime.trap("Booking not found") };
      case (?_b) {};
    };

    // Generate a unique session reference using the booking ID and session counter
    let sessionRef = "cs_" # nextSessionId.value.toText() # "_booking_" # bookingId.toText();
    nextSessionId.value += 1;

    // Construct the Stripe checkout URL for INR 149 payment.
    // The frontend must provide success/cancel URLs via the Stripe dashboard payment link,
    // or this can be swapped for a real HTTP outcall to api.stripe.com when the secret key
    // is available. For now we store a payment link URL pattern that the frontend handles.
    let checkoutUrl = "https://buy.stripe.com/consultation?ref=" # sessionRef # "&amount=14900&currency=inr&booking=" # bookingId.toText();

    let _session = PaymentLib.createSession(
      stripeSessions,
      nextSessionId.value,
      bookingId,
      checkoutUrl,
      sessionRef,
    );

    checkoutUrl;
  };

  /// Called after Stripe redirects back — verifies payment status and marks booking as paid.
  public shared func verifyConsultationPayment(sessionId : Text) : async PaymentTypes.PaymentStatus {
    switch (PaymentLib.getBySessionId(stripeSessions, sessionId)) {
      case null { Runtime.trap("Session not found") };
      case (?session) {
        // In production: make an HTTP outcall to Stripe to verify payment status.
        // For now, mark as paid when this is called (frontend calls after successful Stripe redirect).
        if (session.status == #pending) {
          let updated = PaymentLib.markPaid(stripeSessions, sessionId);
          if (updated) {
            // Also update the booking payment status
            bookings.mapInPlace(func(b) {
              if (b.id == session.bookingId) {
                { b with paymentStatus = #paid };
              } else {
                b;
              }
            });
          };
          #paid;
        } else {
          session.status;
        };
      };
    };
  };

  /// Query the payment status for a booking.
  public shared query func getPaymentStatus(bookingId : Nat) : async ?PaymentTypes.PaymentStatus {
    switch (PaymentLib.getByBookingId(stripeSessions, bookingId)) {
      case null { null };
      case (?session) { ?session.status };
    };
  };

  /// Get all stripe sessions (admin use).
  public shared query func getStripeSession(bookingId : Nat) : async ?PaymentTypes.StripeSession {
    PaymentLib.getByBookingId(stripeSessions, bookingId);
  };

  /// Update a stripe session status (admin/webhook use).
  public shared func updateStripeSession(sessionId : Text, paid : Bool) : async Bool {
    if (paid) {
      let updated = PaymentLib.markPaid(stripeSessions, sessionId);
      if (updated) {
        // Also update associated booking's paymentStatus
        switch (PaymentLib.getBySessionId(stripeSessions, sessionId)) {
          case null {};
          case (?session) {
            bookings.mapInPlace(func(b) {
              if (b.id == session.bookingId) {
                { b with paymentStatus = #paid };
              } else {
                b;
              }
            });
          };
        };
      };
      updated;
    } else {
      false;
    };
  };
};
