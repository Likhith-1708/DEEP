import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Building2, Factory, Leaf, Recycle, Truck, Zap } from "lucide-react";

const industries = [
  {
    id: "automotive",
    name: "Automotive",
    icon: Truck,
    description: "EV transition communications, supply chain sustainability, and carbon reduction stories.",
    cases: [
      "Electric vehicle manufacturing sustainability report",
      "Supply chain carbon footprint visualization", 
      "Circular economy implementation story"
    ]
  },
  {
    id: "textiles",
    name: "Textiles & Apparel",
    icon: Recycle,
    description: "Sustainable materials, circular fashion, and ethical production communications.",
    cases: [
      "Organic cotton sourcing impact study",
      "Water conservation program visualization",
      "Waste reduction initiative documentation"
    ]
  },
  {
    id: "electronics",
    name: "Electronics",
    icon: Zap,
    description: "E-waste management, energy efficiency, and responsible sourcing communications.",
    cases: [
      "Product lifecycle assessment presentation",
      "E-waste recycling program infographics",
      "Energy efficiency improvement documentation"
    ]
  },
  {
    id: "food",
    name: "Food Processing",
    icon: Leaf,
    description: "Sustainable packaging, food waste reduction, and ethical sourcing stories.",
    cases: [
      "Packaging sustainability transformation",
      "Food waste reduction program results",
      "Local sourcing impact visualization"
    ]
  },
  {
    id: "chemicals",
    name: "Chemicals",
    icon: Factory,
    description: "Green chemistry, emission reductions, and safety improvement communications.",
    cases: [
      "Green chemistry adoption case study",
      "Emission reduction program documentation",
      "Safety improvement initiative visualization"
    ]
  },
  {
    id: "construction",
    name: "Construction Materials",
    icon: Building2,
    description: "Sustainable building materials, energy efficiency, and circular construction.",
    cases: [
      "Sustainable concrete development story",
      "Construction waste reduction program",
      "Energy-efficient building materials showcase"
    ]
  }
];

const Portfolio = () => {
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null);

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Industry Portfolio
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Explore our case studies across diverse manufacturing sectors. Each project demonstrates 
            our expertise in translating complex sustainability data into compelling narratives.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {industries.map((industry) => (
            <Card 
              key={industry.id}
              className={`cursor-pointer transition-all duration-300 shadow-soft hover:shadow-elevation ${
                selectedIndustry === industry.id ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => setSelectedIndustry(selectedIndustry === industry.id ? null : industry.id)}
            >
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                    <industry.icon className="h-5 w-5 text-white" />
                  </div>
                  <CardTitle className="text-lg">{industry.name}</CardTitle>
                </div>
                <CardDescription className="text-sm leading-relaxed">
                  {industry.description}
                </CardDescription>
              </CardHeader>
              {selectedIndustry === industry.id && (
                <CardContent className="pt-0">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm text-primary mb-3">Recent Case Studies:</h4>
                    {industry.cases.map((caseStudy, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                        <p className="text-sm text-muted-foreground">{caseStudy}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button className="bg-gradient-primary hover:opacity-90">
            Request Detailed Case Studies <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;