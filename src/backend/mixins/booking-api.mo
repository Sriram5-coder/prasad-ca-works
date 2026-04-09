import List "mo:core/List";
import BookingLib "../lib/booking";
import BookingTypes "../types/booking";

mixin (
  bookings : List.List<BookingTypes.Booking>,
  nextBookingId : { var value : Nat },
) {
  /// Submit a service-specific consultation booking (no payment required).
  public shared func submitBooking(
    name : Text,
    email : Text,
    phone : Text,
    serviceCategory : Text,
    preferredDate : Text,
    preferredTime : Text,
    consultantName : Text,
    queryDescription : Text,
  ) : async Nat {
    let id = nextBookingId.value;
    let returnedId = BookingLib.add(
      bookings,
      id,
      name,
      email,
      phone,
      serviceCategory,
      preferredDate,
      preferredTime,
      consultantName,
      queryDescription,
      #serviceSpecific,
      #na,
    );
    nextBookingId.value += 1;
    returnedId;
  };

  /// Submit a general guidance consultation booking (₹149 — caller must complete Stripe payment).
  public shared func submitGeneralGuidanceBooking(
    name : Text,
    email : Text,
    phone : Text,
    preferredDate : Text,
    preferredTime : Text,
    queryDescription : Text,
  ) : async Nat {
    let id = nextBookingId.value;
    let returnedId = BookingLib.add(
      bookings,
      id,
      name,
      email,
      phone,
      "General Guidance",
      preferredDate,
      preferredTime,
      "",
      queryDescription,
      #generalGuidance,
      #pending,
    );
    nextBookingId.value += 1;
    returnedId;
  };

  /// Admin query: returns all bookings.
  public shared query func getBookings() : async [BookingTypes.Booking] {
    BookingLib.getAll(bookings);
  };
};
