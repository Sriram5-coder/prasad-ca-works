module {
  public type Testimonial = {
    id : Nat;
    name : Text;
    company : Text;
    industry : Text;
    feedback : Text;
    rating : ?Nat;
    createdAt : Int;
    isApproved : Bool;
  };
};
