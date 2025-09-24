import { Palette, Printer, Gift } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import brandingImage from "@/assets/branding-portfolio.jpg";
import printingImage from "@/assets/printing-services.jpg";
import giftingImage from "@/assets/gifting-collection.jpg";

const Services = () => {
  const services = [
    {
      icon: <Palette className="h-12 w-12 text-gold" />,
      title: "Branding",
      description: "Complete brand identity solutions from logo design to brand guidelines. We create cohesive visual identities that resonate with your audience.",
      image: brandingImage,
      features: ["Logo Design", "Brand Guidelines", "Visual Identity", "Marketing Materials"]
    },
    {
      icon: <Printer className="h-12 w-12 text-gold" />,
      title: "Printing",
      description: "High-quality printing services with premium finishes. From business cards to large format displays, we ensure exceptional quality.",
      image: printingImage,
      features: ["Business Cards", "Brochures", "Large Format", "Premium Finishes"]
    },
    {
      icon: <Gift className="h-12 w-12 text-gold" />,
      title: "Gifting",
      description: "Curated corporate gifting solutions that leave lasting impressions. Elegant packaging and personalized touches for memorable gifts.",
      image: giftingImage,
      features: ["Corporate Gifts", "Custom Packaging", "Branded Items", "Event Gifts"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our <span className="bg-gradient-gold bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive solutions for all your branding, printing, and gifting needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={service.title} 
              className="group hover:shadow-luxury transition-luxury cursor-pointer bg-gradient-card border-border/50 overflow-hidden"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={`${service.title} services`}
                  className="w-full h-full object-cover transition-luxury group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-luxury/60 group-hover:bg-gradient-luxury/40 transition-luxury"></div>
                <div className="absolute top-4 left-4 bg-background/90 p-3 rounded-lg shadow-elegant">
                  {service.icon}
                </div>
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm text-foreground">
                      <div className="w-1.5 h-1.5 bg-gold rounded-full mr-3 flex-shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;