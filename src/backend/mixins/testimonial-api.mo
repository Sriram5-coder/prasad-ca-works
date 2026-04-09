import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import TestimonialLib "../lib/testimonial";
import TestimonialTypes "../types/testimonial";

mixin (
  testimonials : List.List<TestimonialTypes.Testimonial>,
  nextTestimonialId : { var value : Nat },
  adminPrincipal : { var value : Text },
) {
  /// Public: any visitor can submit a testimonial (goes into pending/unapproved state)
  public shared func submitTestimonial(
    name : Text,
    company : Text,
    industry : Text,
    feedback : Text,
    rating : ?Nat,
  ) : async Nat {
    let id = nextTestimonialId.value;
    let returnedId = TestimonialLib.submit(
      testimonials,
      id,
      name,
      company,
      industry,
      feedback,
      rating,
    );
    nextTestimonialId.value += 1;
    returnedId;
  };

  /// Public query: returns only approved testimonials for the website
  public shared query func getApprovedTestimonials() : async [TestimonialTypes.Testimonial] {
    TestimonialLib.getApproved(testimonials);
  };

  /// Admin only: returns all testimonials including unapproved
  public shared ({ caller }) func adminGetAllTestimonials() : async [TestimonialTypes.Testimonial] {
    if (adminPrincipal.value != "" and caller.toText() != adminPrincipal.value) {
      Runtime.trap("Unauthorized");
    };
    TestimonialLib.getAll(testimonials);
  };

  /// Admin only: approve a pending testimonial
  public shared ({ caller }) func adminApproveTestimonial(id : Nat) : async Bool {
    if (adminPrincipal.value != "" and caller.toText() != adminPrincipal.value) {
      Runtime.trap("Unauthorized");
    };
    TestimonialLib.approve(testimonials, id);
  };

  /// Admin only: delete a testimonial
  public shared ({ caller }) func adminDeleteTestimonial(id : Nat) : async Bool {
    if (adminPrincipal.value != "" and caller.toText() != adminPrincipal.value) {
      Runtime.trap("Unauthorized");
    };
    TestimonialLib.delete(testimonials, id);
  };

  /// Admin only: set the admin principal (first-time setup or transfer).
  /// If no admin is set yet, the caller becomes admin. Otherwise, only current admin can change it.
  public shared ({ caller }) func setAdminPrincipal(newAdmin : Text) : async () {
    if (adminPrincipal.value != "" and caller.toText() != adminPrincipal.value) {
      Runtime.trap("Unauthorized");
    };
    adminPrincipal.value := newAdmin;
  };
};
