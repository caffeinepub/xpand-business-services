import Text "mo:core/Text";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Principal "mo:core/Principal";

actor {
  type ContactForm = {
    name : Text;
    phone : Text;
    email : Text;
    service : Text;
    message : Text;
    timestamp : Time.Time;
  };

  let leads = Map.empty<Text, ContactForm>();
  var idCounter = 0;

  module ContactForm {
    public func compare(form1 : ContactForm, form2 : ContactForm) : Order.Order {
      Text.compare(form1.email, form2.email);
    };
  };

  public shared ({ caller }) func submitContactForm(name : Text, phone : Text, email : Text, service : Text, message : Text) : async Text {
    let id = idCounter.toText();
    idCounter += 1;
    let contactForm : ContactForm = {
      name;
      phone;
      email;
      service;
      message;
      timestamp = Time.now();
    };
    leads.add(id, contactForm);
    id;
  };

  public shared ({ caller }) func getContactById(id : Text) : async ContactForm {
    switch (leads.get(id)) {
      case (null) { Runtime.trap("Contact does not exist") };
      case (?contactForm) { contactForm };
    };
  };

  public shared ({ caller }) func deleteContactById(id : Text) : async () {
    if (not leads.containsKey(id)) { Runtime.trap("Contact does not exist") };
    leads.remove(id);
  };

  public query ({ caller }) func getAllContacts() : async [ContactForm] {
    leads.values().toArray().sort();
  };
};
