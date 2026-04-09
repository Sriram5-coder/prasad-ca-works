import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/payment";

module {
  public type StripeSession = Types.StripeSession;
  public type PaymentStatus = Types.PaymentStatus;

  public func createSession(
    sessions : List.List<StripeSession>,
    nextId : Nat,
    bookingId : Nat,
    checkoutUrl : Text,
    sessionId : Text,
  ) : StripeSession {
    let session : StripeSession = {
      sessionId;
      bookingId;
      amount = 149;
      currency = "inr";
      status = #pending;
      checkoutUrl;
      createdAt = Time.now();
    };
    sessions.add(session);
    session;
  };

  public func getByBookingId(
    sessions : List.List<StripeSession>,
    bookingId : Nat,
  ) : ?StripeSession {
    sessions.find(func(s) { s.bookingId == bookingId });
  };

  public func getBySessionId(
    sessions : List.List<StripeSession>,
    sessionId : Text,
  ) : ?StripeSession {
    sessions.find(func(s) { s.sessionId == sessionId });
  };

  public func markPaid(
    sessions : List.List<StripeSession>,
    sessionId : Text,
  ) : Bool {
    var found = false;
    sessions.mapInPlace(func(s) {
      if (s.sessionId == sessionId) {
        found := true;
        { s with status = #paid };
      } else {
        s;
      }
    });
    found;
  };
};
