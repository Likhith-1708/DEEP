import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Mail,
  Globe,
  Target,
  TrendingUp,
  Users,
  Award,
  Lightbulb,
  Menu,
  X
} from "lucide-react";
import logo from "@/assets/Deepwoods Logo (2).png"; // THIS IS THE LOGO

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <>
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-sm z-50 border-b border-gray-100 h-20 flex items-center">
        <div className="container mx-auto px-6 flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="Deepwoods Logo" className="h-6 sm:h-10 md:h-12 lg:h-14 w-auto object-contain" />
          </Link>
          <div className="hidden md:flex gap-8">
            <Link to="/" className="text-gray-600 hover:text-black transition-colors">Home</Link>
            <Link to="/about" className="text-black font-normal">About</Link>
            <Link to="/expertise" className="text-gray-600 hover:text-black transition-colors">Expertise</Link>
          </div>
          <div className="md:hidden">
            <button
              aria-label="Open menu"
              onClick={() => setMobileMenuOpen(true)}
              className="text-black"
            >
              <Menu className="h-8 w-8" />
            </button>
          </div>
        </div>
      </nav>
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black bg-opacity-30"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="absolute top-0 left-0 h-full w-64 bg-white shadow-lg flex flex-col px-8 pt-8">
            <button
              aria-label="Close menu"
              className="self-end mb-8"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X className="h-8 w-8 text-black" />
            </button>
            <Link to="/" className="text-black font-normal mb-6" onClick={() => setMobileMenuOpen(false)}>Home</Link>
            <Link to="/about" className="text-black font-normal mb-6" onClick={() => setMobileMenuOpen(false)}>About</Link>
            <Link to="/expertise" className="text-black font-normal mb-6" onClick={() => setMobileMenuOpen(false)}>Expertise</Link>
          </div>
        </div>
      )}
    </>
  );
}

const About = () => (
  <div className="min-h-screen bg-white">
    <Navbar />

    {/* Hero Section */}
    <section className="pt-32 pb-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-6xl md:text-7xl font-light text-black mb-8 tracking-tight">
            About Us
          </h1>
          <p className="text-xl text-gray-600 font-light leading-relaxed max-w-3xl mx-auto">
            We are a specialized sustainability communication agency bridging the gap between 
            complex environmental data and compelling brand narratives for manufacturers worldwide.
          </p>
        </div>
      </div>
    </section>

    {/* Our Story */}
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-light text-black mb-8 tracking-tight">
                Our Story
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed font-light">
                Founded with a vision to democratize sustainability communication, we recognized 
                that many manufacturing companies—especially MSMEs in India—possess remarkable 
                sustainability initiatives but lack the expertise to communicate them effectively.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed font-light">
                Our team combines deep sustainability knowledge with creative storytelling, 
                helping organizations transform their environmental data into powerful narratives 
                that resonate with global audiences and drive business growth.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed font-light">
                We believe that every sustainable action deserves to be heard, and every 
                organization deserves access to world-class communication tools.
              </p>
            </div>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <Target className="h-6 w-6 text-black mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-normal text-black mb-2">Global Standards, Local Understanding</h3>
                  <p className="text-gray-600 font-light">We apply international frameworks like GRI, SASB, and TCFD while understanding regional business contexts.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <TrendingUp className="h-6 w-6 text-black mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-normal text-black mb-2">Growth Through Transparency</h3>
                  <p className="text-gray-600 font-light">We help companies turn sustainability compliance into competitive advantage and market differentiation.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Globe className="h-6 w-6 text-black mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-normal text-black mb-2">From Local to Global</h3>
                  <p className="text-gray-600 font-light">Starting with Indian MSMEs, we're building capabilities to serve manufacturers worldwide.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Our Values */}
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-black mb-8 tracking-tight">
            Our Values
          </h2>
          <p className="text-xl text-gray-600 font-light">
            The principles that guide everything we do
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
          <div className="text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Lightbulb className="h-8 w-8 text-black" />
            </div>
            <h3 className="text-xl font-normal text-black mb-4">Authenticity</h3>
            <p className="text-gray-600 font-light leading-relaxed">
              We believe in honest, data-driven storytelling that builds genuine trust with stakeholders.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Users className="h-8 w-8 text-black" />
            </div>
            <h3 className="text-xl font-normal text-black mb-4">Accessibility</h3>
            <p className="text-gray-600 font-light leading-relaxed">
              Making sustainability communication accessible to organizations of all sizes and capabilities.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Award className="h-8 w-8 text-black" />
            </div>
            <h3 className="text-xl font-normal text-black mb-4">Excellence</h3>
            <p className="text-gray-600 font-light leading-relaxed">
              Delivering world-class creative work that meets the highest international standards.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* Team Philosophy */}
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-light text-black mb-8 tracking-tight">
            Our Team
          </h2>
          <p className="text-xl text-gray-600 mb-12 font-light leading-relaxed">
            A multidisciplinary team of sustainability experts, data analysts, creative directors, 
            and communication specialists united by a common mission.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
            <div>
              <h3 className="text-xl font-normal text-black mb-4">Sustainability Expertise</h3>
              <p className="text-gray-600 font-light leading-relaxed">
                Our sustainability consultants bring deep knowledge of global frameworks, 
                regulatory requirements, and industry best practices across manufacturing sectors.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-normal text-black mb-4">Creative Excellence</h3>
              <p className="text-gray-600 font-light leading-relaxed">
                Our creative team includes award-winning art directors, designers, and 
                motion graphics specialists with experience in global brand communication.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Explore More */}
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-black mb-8 tracking-tight">
            Explore Our Story
          </h2>
          <p className="text-xl text-gray-600 font-light">
            Dive deeper into what drives us and our vision for the future
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <Link to="/about/our-mission" className="group">
            <div className="bg-gray-50 p-8 rounded-sm hover:bg-gray-100 transition-colors">
              <Target className="h-8 w-8 text-black mb-4" />
              <h3 className="text-xl font-normal text-black mb-3 group-hover:underline">Our Mission</h3>
              <p className="text-gray-600 font-light leading-relaxed">
                Why we work in sustainability communication and how we bridge the gap between practices and recognition.
              </p>
            </div>
          </Link>
          <Link to="/about/climate-impact" className="group">
            <div className="bg-gray-50 p-8 rounded-sm hover:bg-gray-100 transition-colors">
              <Globe className="h-8 w-8 text-black mb-4" />
              <h3 className="text-xl font-normal text-black mb-3 group-hover:underline">Climate Impact</h3>
              <p className="text-gray-600 font-light leading-relaxed">
                How we can play a role in climate action through effective sustainability communication.
              </p>
            </div>
          </Link>
          <Link to="/about/future-vision" className="group">
            <div className="bg-gray-50 p-8 rounded-sm hover:bg-gray-100 transition-colors">
              <TrendingUp className="h-8 w-8 text-black mb-4" />
              <h3 className="text-xl font-normal text-black mb-3 group-hover:underline">Future Vision</h3>
              <p className="text-gray-600 font-light leading-relaxed">
                How every step in a greener direction helps build a sustainable future for all.
              </p>
            </div>
          </Link>
        </div>
      </div>
    </section>

    {/* Call to Action */}
    <section className="py-24 bg-black text-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-8 tracking-tight">
            Ready to Transform Your
            <span className="block">Sustainability Story?</span>
          </h2>
          <p className="text-xl text-gray-300 mb-12 font-light leading-relaxed">
            Let's discuss how we can help you communicate your sustainability initiatives 
            to the world with clarity, impact, and authenticity.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-black hover:bg-gray-100 font-normal"
            >
              Start a Conversation <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-white text-white hover:bg-white hover:text-black font-normal"
            >
              <Mail className="mr-2 h-4 w-4" /> hello@sustaincomm.com
            </Button>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default About;
