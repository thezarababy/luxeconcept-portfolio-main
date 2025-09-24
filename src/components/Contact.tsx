import { useState } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import Swal from "sweetalert2";

const Contact = () => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const form = e.target;
    const data = {
      firstName: form.firstName.value,
      lastName: form.lastName.value,
      email: form.email.value,
      company: form.company.value,
      service: form.service.value,
      message: form.message.value,
    };

    try {
      const response = await fetch("https://formspree.io/f/xeorqdkg", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        Swal.fire({
          title: "Message Sent!",
          text: "Thanks for reaching out, we’ll get back to you soon 😊",
          icon: "success",
          confirmButtonText: "Okay",
        });
        form.reset(); // clear form
      } else {
        Swal.fire({
          title: "Oops!",
          text: "Something went wrong. Please try again later.",
          icon: "error",
          confirmButtonText: "Close",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Network Error",
        text: "Check your internet connection and try again.",
        icon: "warning",
        confirmButtonText: "Retry",
      });
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: <Phone className="h-6 w-6 text-gold" />,
      title: "Call Us",
      details: ["+1 (555) 123-4567", "+1 (555) 987-6543"],
    },
    {
      icon: <Mail className="h-6 w-6 text-gold" />,
      title: "Email Us",
      details: ["hello@luxeconcept.com", "projects@luxeconcept.com"],
    },
    {
      icon: <MapPin className="h-6 w-6 text-gold" />,
      title: "Visit Us",
      details: ["123 Design Boulevard", "Creative District, NY 10001"],
    },
    {
      icon: <Clock className="h-6 w-6 text-gold" />,
      title: "Business Hours",
      details: ["Mon - Fri: 9:00 AM - 6:00 PM", "Sat - Sun: Closed"],
    },
  ];

  return (
    <section
      id="contact"
      className="py-20 bg-gradient-luxury text-primary-foreground"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Get In{" "}
            <span className="bg-gradient-gold bg-clip-text text-transparent">
              Touch
            </span>
          </h2>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto">
            Ready to elevate your brand? Let's discuss your project and create
            something exceptional together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="bg-background/5 backdrop-blur-sm border-primary-foreground/20">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-primary-foreground mb-6">
                Start Your Project
              </h3>

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-amber-400">
                      First Name
                    </Label>
                    <Input
                      id="firstName"
                      name="firstName"
                      required
                      placeholder="Enter your first name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="text-amber-400">
                      Last Name
                    </Label>
                    <Input
                      id="lastName"
                      name="lastName"
                      required
                      placeholder="Enter your last name"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-amber-400">
                    Email
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="john@company.com"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company" className="text-amber-400">
                    Company
                  </Label>
                  <Input
                    id="company"
                    name="company"
                    placeholder="Your Company Name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="service" className="text-amber-400">
                    Service Interest
                  </Label>
                  <select
                    id="service"
                    name="service"
                    className="w-full px-3 py-2 bg-background/10 border rounded-md"
                  >
                    <option value="">Select a service</option>
                    <option value="branding">Branding</option>
                    <option value="printing">Printing</option>
                    <option value="gifting">Gifting</option>
                    <option value="all">All Services</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-amber-400">
                    Project Details
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Tell us about your project..."
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={loading}
                  className="w-full bg-gold text-gold-foreground"
                >
                  {loading ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {contactInfo.map((info, index) => (
              <Card
                key={index}
                className="bg-background/5 backdrop-blur-sm border-primary-foreground/20"
              >
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-gold/20 p-3 rounded-lg flex-shrink-0">
                      {info.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold">{info.title}</h4>
                      {info.details.map((detail, idx) => (
                        <p
                          key={idx}
                          className="text-sm text-primary-foreground/80"
                        >
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Consultation CTA */}
            <Card className="bg-gradient-gold border-gold/30">
              <CardContent className="p-6 text-center">
                <h4 className="text-xl font-bold text-gold-foreground mb-2">
                  Ready to Get Started?
                </h4>
                <p className="text-gold-foreground/80 mb-4">
                  Schedule a consultation to discuss your project in detail.
                </p>
                <Button
                  asChild
                  variant="outline"
                  className="border-gold-foreground/30 text-gold-foreground"
                >
                  <a
                    href="https://calendly.com/jyokoduwa/30min"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Schedule Consultation
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
