import { Award, Users, Clock, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  const stats = [
    {
      icon: <Users className="h-8 w-8 text-gold" />,
      number: "500+",
      label: "Happy Clients",
    },
    {
      icon: <Award className="h-8 w-8 text-gold" />,
      number: "1000+",
      label: "Projects Completed",
    },
    {
      icon: <Clock className="h-8 w-8 text-gold" />,
      number: "10+",
      label: "Years Experience",
    },
    {
      icon: <Star className="h-8 w-8 text-gold" />,
      number: "4.9",
      label: "Client Rating",
    },
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            About{" "}
            <span className="bg-gradient-gold bg-clip-text text-transparent">
              Luxe Concept
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* About Content */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
              Crafting Excellence in Every Detail
            </h3>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                At Luxe Concept, we believe that exceptional design is the
                cornerstone of successful brands. For over a decade, we've been
                helping businesses elevate their presence through premium
                branding, printing, and gifting solutions.
              </p>

              <p>
                Our team of experienced designers and craftsmen are passionate
                about delivering results that exceed expectations. We combine
                creative innovation with meticulous attention to detail,
                ensuring every project reflects the highest standards of quality
                and sophistication.
              </p>

              <p>
                From startups looking to establish their identity to established
                corporations seeking to refresh their brand, we provide
                comprehensive solutions that drive results and create lasting
                impressions.
              </p>
            </div>

            {/* Values */}
            <div className="mt-8 space-y-4">
              <h4 className="text-xl font-semibold text-foreground mb-4">
                Our Core Values
              </h4>
              <div className="space-y-3">
                {[
                  "Excellence in every project, no matter the scale",
                  "Innovation through creative problem-solving",
                  "Quality that speaks for itself",
                  "Partnership built on trust and transparency",
                ].map((value, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-2 h-2 bg-gold rounded-full mr-4 flex-shrink-0"></div>
                    <span className="text-foreground">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <Card
                key={index}
                className="text-center bg-gradient-card border-border/50 hover:shadow-elegant transition-luxury"
              >
                <CardContent className="p-6">
                  <div className="flex justify-center mb-4">{stat.icon}</div>
                  <div className="text-3xl font-bold text-foreground mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm text-muted-foreground font-medium">
                    {stat.label}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Team Section */}
        {/* <div className="mt-20 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
            Meet Our Expert Team
          </h3>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Our diverse team brings together decades of experience in design, printing, and client relations. 
            Each member is dedicated to bringing your vision to life with precision and creativity.
          </p>
        </div> */}
      </div>
    </section>
  );
};

export default About;
