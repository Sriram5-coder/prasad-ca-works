import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/contact";

module {
  public type ContactLead = Types.ContactLead;

  public func add(
    leads : List.List<ContactLead>,
    nextId : Nat,
    name : Text,
    email : Text,
    phone : Text,
    subject : Text,
    message : Text,
  ) : Nat {
    let lead : ContactLead = {
      id = nextId;
      name;
      email;
      phone;
      subject;
      message;
      createdAt = Time.now();
    };
    leads.add(lead);
    nextId;
  };

  public func getAll(leads : List.List<ContactLead>) : [ContactLead] {
    leads.toArray();
  };
};
