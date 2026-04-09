import List "mo:core/List";
import ContactLib "../lib/contact";
import ContactTypes "../types/contact";

mixin (
  leads : List.List<ContactTypes.ContactLead>,
  nextLeadId : { var value : Nat },
) {
  public shared func submitContactLead(
    name : Text,
    email : Text,
    phone : Text,
    subject : Text,
    message : Text,
  ) : async Nat {
    let id = nextLeadId.value;
    let returnedId = ContactLib.add(
      leads,
      id,
      name,
      email,
      phone,
      subject,
      message,
    );
    nextLeadId.value += 1;
    returnedId;
  };

  public shared query func getContactLeads() : async [ContactTypes.ContactLead] {
    ContactLib.getAll(leads);
  };
};
