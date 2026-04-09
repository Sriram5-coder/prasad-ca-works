module {
  public type PaymentStatus = {
    #pending;
    #paid;
    #na;
  };

  public type ConsultationType = {
    #serviceSpecific;
    #generalGuidance;
  };

  public type Booking = {
    id : Nat;
    name : Text;
    email : Text;
    phone : Text;
    serviceCategory : Text;
    preferredDate : Text;
    preferredTime : Text;
    consultantName : Text;
    queryDescription : Text;
    consultationType : ConsultationType;
    paymentStatus : PaymentStatus;
    status : Text;
    createdAt : Int;
  };
};
