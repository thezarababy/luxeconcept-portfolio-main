import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Portfolio = () => {
  const projects = [
    {
      title: "Elegant Corporate Identity",
      category: "Branding",
      description: "Complete brand overhaul for a luxury consulting firm",
      tags: ["Logo Design", "Stationery", "Brand Guidelines"]
    },
    {
      title: "Premium Product Catalog",
      category: "Printing", 
      description: "High-end catalog with foil stamping and premium paper",
      tags: ["Catalog Design", "Foil Stamping", "Premium Paper"]
    },
    {
      title: "Executive Gift Collection",
      category: "Gifting",
      description: "Curated luxury gifts for Fortune 500 company",
      tags: ["Corporate Gifts", "Custom Packaging", "Luxury Items"]
    },
    {
      title: "Restaurant Brand Identity",
      category: "Branding",
      description: "Modern brand design for upscale dining establishment", 
      tags: ["Logo Design", "Menu Design", "Signage"]
    },
    {
      title: "Annual Report Design",
      category: "Printing",
      description: "Sophisticated annual report with interactive elements",
      tags: ["Editorial Design", "Data Visualization", "Premium Printing"]
    },
    {
      title: "Client Appreciation Gifts",
      category: "Gifting", 
      description: "Personalized gift sets for law firm's top clients",
      tags: ["Personalization", "Premium Packaging", "Brand Integration"]
    }
  ];

  return (
    <section id="portfolio" className="py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our <span className="bg-gradient-gold bg-clip-text text-transparent">Portfolio</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Showcasing our expertise across branding, printing, and gifting projects
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={project.title} 
              className="group hover:shadow-luxury transition-luxury cursor-pointer bg-gradient-card border-border/50 overflow-hidden"
            >
              <CardContent className="p-6">
                <div className="mb-4">
                  <Badge 
                    variant="secondary" 
                    className="bg-gold/10 text-gold border-gold/20 mb-3"
                  >
                    {project.category}
                  </Badge>
                  <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-gold transition-smooth">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge 
                      key={tag}
                      variant="outline" 
                      className="text-xs border-muted text-muted-foreground hover:border-gold hover:text-gold transition-smooth"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-lg text-muted-foreground mb-4">
            Ready to start your next project?
          </p>
          <button 
            onClick={() => {
              const element = document.querySelector("#contact");
              element?.scrollIntoView({ behavior: "smooth" });
            }}
            className="bg-gradient-gold text-gold-foreground px-8 py-4 rounded-lg font-medium shadow-gold hover:shadow-luxury transition-luxury"
          >
            Let's Discuss Your Vision
          </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;