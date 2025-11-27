import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, BarChart3, Globe, Leaf, Target, TrendingUp, Users, Zap, Eye, PieChart, Video, ImageIcon } from "lucide-react";
import heroImage from "@/assets/hero-sustainability.jpg";

const Hero = () => (
  <section className="relative min-h-screen flex items-center bg-gradient-hero overflow-hidden">
    <div className="absolute inset-0 opacity-20">
      <img src={heroImage} alt="Sustainability Data Visualization" className="w-full h-full object-cover" />
    </div>
    <div className="container mx-auto px-6 relative z-10">
      <div className="max-w-4xl mx-auto text-center text-white">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Transform Your 
          <span className="bg-gradient-to-r from-accent-light to-accent bg-clip-text text-transparent"> Sustainability Story</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 opacity-90 leading-relaxed">
          We help manufacturing companies communicate their sustainability impact through data-driven storytelling, 
          global standards, and compelling visual narratives.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-elevation">
            Start Your Journey <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
            View Our Work
          </Button>
        </div>
      </div>
    </div>
  </section>
);

const WhySustainability = () => (
  <section className="py-20 bg-background">
    <div className="container mx-auto px-6">
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
          Why Sustainability Communication Matters
        </h2>
        <p className="text-xl text-muted-foreground leading-relaxed">
          In today's market, your sustainability story isn't just nice-to-have—it's business critical. 
          Global consumers, investors, and partners demand transparency and accountability.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {[
          {
            icon: Globe,
            title: "Global Standards",
            description: "We use internationally recognized frameworks ensuring your communication resonates worldwide."
          },
          {
            icon: TrendingUp,
            title: "Market Advantage",
            description: "Proper sustainability communication drives customer preference and investor confidence."
          },
          {
            icon: Target,
            title: "Regulatory Compliance",
            description: "Stay ahead of evolving sustainability reporting requirements across markets."
          }
        ].map((item, index) => (
          <Card key={index} className="text-center p-6 shadow-soft hover:shadow-elevation transition-all duration-300">
            <CardHeader>
              <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                <item.icon className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-xl">{item.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">{item.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

const Services = () => (
  <section className="py-20 bg-muted/30">
    <div className="container mx-auto px-6">
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
          Our Service Offerings
        </h2>
        <p className="text-xl text-muted-foreground">
          From data collection to compelling storytelling—we handle every aspect of your sustainability communication journey.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {[
          {
            icon: BarChart3,
            title: "Data Collection & Analysis",
            description: "We help you collect, validate, and analyze sustainability data using global frameworks like GRI, SASB, and TCFD.",
            features: ["ESG Data Mapping", "Carbon Footprint Analysis", "Supply Chain Assessment", "Impact Measurement"]
          },
          {
            icon: Eye,
            title: "Data Visualization",
            description: "Transform complex sustainability data into clear, compelling visual stories that engage your stakeholders.",
            features: ["Interactive Dashboards", "Sustainability Reports", "Impact Infographics", "Performance Scorecards"]
          },
          {
            icon: PieChart,
            title: "Infographic Design",
            description: "Create stunning infographics that communicate your sustainability achievements and commitments effectively.",
            features: ["Process Infographics", "Impact Timelines", "Comparison Charts", "Goal Tracking Visuals"]
          },
          {
            icon: Video,
            title: "Motion Graphics & Videos",
            description: "Bring your sustainability story to life with engaging motion graphics and video content.",
            features: ["Animated Explainers", "Impact Stories", "Process Animations", "Leadership Messages"]
          }
        ].map((service, index) => (
          <Card key={index} className="p-8 shadow-soft hover:shadow-elevation transition-all duration-300">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-secondary rounded-xl flex items-center justify-center">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-2xl">{service.title}</CardTitle>
              </div>
              <CardDescription className="text-base leading-relaxed">
                {service.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {service.features.map((feature, idx) => (
                  <Badge key={idx} variant="secondary" className="text-sm">
                    {feature}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

export default function ColorfulHomepage() {
  return (
    <div className="min-h-screen">
      <Hero />
      <WhySustainability />
      <Services />
    </div>
  );
}