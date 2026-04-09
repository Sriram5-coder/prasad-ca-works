import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/testimonial";

module {
  public type Testimonial = Types.Testimonial;

  public func submit(
    testimonials : List.List<Testimonial>,
    nextId : Nat,
    name : Text,
    company : Text,
    industry : Text,
    feedback : Text,
    rating : ?Nat,
  ) : Nat {
    let t : Testimonial = {
      id = nextId;
      name;
      company;
      industry;
      feedback;
      rating;
      createdAt = Time.now();
      isApproved = false;
    };
    testimonials.add(t);
    nextId;
  };

  public func getApproved(testimonials : List.List<Testimonial>) : [Testimonial] {
    testimonials.filter(func(t) { t.isApproved }).toArray();
  };

  public func getAll(testimonials : List.List<Testimonial>) : [Testimonial] {
    testimonials.toArray();
  };

  public func delete(testimonials : List.List<Testimonial>, id : Nat) : Bool {
    let before = testimonials.size();
    let kept = testimonials.filter(func(t) { t.id != id });
    let found = before != kept.size();
    testimonials.clear();
    testimonials.append(kept);
    found;
  };

  public func approve(testimonials : List.List<Testimonial>, id : Nat) : Bool {
    var found = false;
    testimonials.mapInPlace(func(t) {
      if (t.id == id) {
        found := true;
        { t with isApproved = true };
      } else {
        t;
      }
    });
    found;
  };
};
