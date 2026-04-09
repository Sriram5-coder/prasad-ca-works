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

  public type StripeSession = {
    sessionId : Text;
    bookingId : Nat;
    amount : Nat;
    currency : Text;
    status : PaymentStatus;
    checkoutUrl : Text;
    createdAt : Int;
  };
};
