import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/booking";

module {
  public type Booking = Types.Booking;

  public func add(
    bookings : List.List<Booking>,
    nextId : Nat,
    name : Text,
    email : Text,
    phone : Text,
    serviceCategory : Text,
    preferredDate : Text,
    preferredTime : Text,
    consultantName : Text,
    queryDescription : Text,
    consultationType : Types.ConsultationType,
    paymentStatus : Types.PaymentStatus,
  ) : Nat {
    let booking : Booking = {
      id = nextId;
      name;
      email;
      phone;
      serviceCategory;
      preferredDate;
      preferredTime;
      consultantName;
      queryDescription;
      consultationType;
      paymentStatus;
      status = "pending";
      createdAt = Time.now();
    };
    bookings.add(booking);
    nextId;
  };

  public func getAll(bookings : List.List<Booking>) : [Booking] {
    bookings.toArray();
  };
};
