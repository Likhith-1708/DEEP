import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Mail, Phone } from "lucide-react";

const Contact = () => (
  <section className="py-20 bg-gradient-secondary">
    <div className="container mx-auto px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
          Ready to Transform Your Sustainability Story?
        </h2>
        <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
          Let's discuss how we can help you communicate your sustainability impact 
          through compelling data-driven narratives.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button size="lg" className="bg-gradient-primary hover:opacity-90 shadow-elevation">
            Start Your Project <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button variant="outline" size="lg">
            <Mail className="mr-2 h-4 w-4" /> Get In Touch
          </Button>
        </div>

        <Card className="max-w-2xl mx-auto shadow-soft">
          <CardHeader>
            <CardTitle>Why Choose Us?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">Global Standards</Badge>
                <Badge variant="secondary">Data-Driven</Badge>
                <Badge variant="secondary">MSME Focused</Badge>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">Creative Excellence</Badge>
                <Badge variant="secondary">Industry Expertise</Badge>
                <Badge variant="secondary">Global Reach</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  </section>
);

export default Contact;