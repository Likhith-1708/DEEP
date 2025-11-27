import { Button } from "@/components/ui/button";
import { ArrowRight, Target, Users, Globe, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

const OurMission = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-sm z-50 border-b border-gray-100">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <Link to="/" className="flex items-center gap-3">
              <img src="/src/assets/logo-mission.svg" alt="SustainComm Mission" className="h-8 w-8" />
              <span className="text-2xl font-light text-black">SustainComm</span>
            </Link>
            <div className="hidden md:flex gap-8">
              <Link to="/" className="text-gray-600 hover:text-black transition-colors">Home</Link>
              <Link to="/about" className="text-gray-600 hover:text-black transition-colors">About</Link>
              <Link to="/expertise" className="text-gray-600 hover:text-black transition-colors">Expertise</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Breadcrumb */}
      <div className="pt-24 pb-8 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-sm text-gray-500 font-light">
            <Link to="/about" className="hover:text-black transition-colors">About</Link>
            <span className="mx-2">/</span>
            <span className="text-black">Our Mission</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="pb-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-6xl md:text-7xl font-light text-black mb-8 tracking-tight">
              Our Mission
            </h1>
            <p className="text-xl text-gray-600 font-light leading-relaxed max-w-3xl mx-auto">
              Bridging the communication gap between exceptional sustainability practices 
              and the recognition they deserve in the global marketplace.
            </p>
          </div>
        </div>
      </section>

      {/* The Communication Gap */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-light text-black mb-8 tracking-tight">
                  The Communication Gap
                </h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed font-light">
                  Many manufacturing companies, especially MSMEs in India, are implementing 
                  remarkable sustainability initiatives—renewable energy adoption, waste 
                  reduction programs, water conservation, and circular economy practices.
                </p>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed font-light">
                  Yet these stories remain untold. Without proper communication, these 
                  efforts don't translate into market advantages, investor interest, or 
                  the recognition they deserve from global supply chains.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed font-light">
                  This is where we come in—transforming sustainability data into powerful 
                  narratives that resonate with international audiences.
                </p>
              </div>
              <div className="space-y-12">
                <div className="text-center">
                  <div className="text-5xl font-light text-black mb-4">78%</div>
                  <p className="text-gray-600 font-light">of Indian MSMEs have sustainability initiatives but lack proper documentation</p>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-light text-black mb-4">45%</div>
                  <p className="text-gray-600 font-light">of global buyers prioritize sustainable suppliers but can't find verified information</p>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-light text-black mb-4">3x</div>
                  <p className="text-gray-600 font-light">higher market valuation for companies with transparent sustainability reporting</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why We Exist */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-black mb-8 tracking-tight">
              Why We Exist
            </h2>
            <p className="text-xl text-gray-600 font-light">
              We believe every sustainability effort deserves to be seen, understood, and valued
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <Target className="h-6 w-6 text-black mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-normal text-black mb-2">Democratize Sustainability Communication</h3>
                  <p className="text-gray-600 font-light">Making world-class sustainability storytelling accessible to organizations of all sizes, not just Fortune 500 companies.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Users className="h-6 w-6 text-black mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-normal text-black mb-2">Empower MSMEs</h3>
                  <p className="text-gray-600 font-light">Giving small and medium manufacturers the tools to compete on a global stage through transparent sustainability communication.</p>
                </div>
              </div>
            </div>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <Globe className="h-6 w-6 text-black mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-normal text-black mb-2">Build Global Standards</h3>
                  <p className="text-gray-600 font-light">Using internationally recognized frameworks to ensure Indian sustainability efforts are understood and valued worldwide.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <TrendingUp className="h-6 w-6 text-black mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-normal text-black mb-2">Drive Market Recognition</h3>
                  <p className="text-gray-600 font-light">Converting sustainability compliance from a cost center into a competitive advantage and revenue driver.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-black mb-8 tracking-tight">
              Our Approach
            </h2>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="text-center">
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-white font-light text-lg">1</span>
                </div>
                <h3 className="text-xl font-normal text-black mb-4">Data-First Foundation</h3>
                <p className="text-gray-600 font-light leading-relaxed">
                  We start with rigorous data collection using global standards like GRI, SASB, and TCFD to ensure credibility and international recognition.
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-white font-light text-lg">2</span>
                </div>
                <h3 className="text-xl font-normal text-black mb-4">Story-Driven Communication</h3>
                <p className="text-gray-600 font-light leading-relaxed">
                  Transform complex data into compelling narratives that resonate with different stakeholders—investors, customers, and partners.
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-white font-light text-lg">3</span>
                </div>
                <h3 className="text-xl font-normal text-black mb-4">Global Distribution</h3>
                <p className="text-gray-600 font-light leading-relaxed">
                  Ensure your sustainability story reaches the right audiences through strategic communication across multiple channels and formats.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-black text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-light mb-8 tracking-tight">
              Join the Communication Revolution
            </h2>
            <p className="text-xl text-gray-300 mb-12 font-light leading-relaxed">
              Let's transform your sustainability efforts into the recognition and 
              market advantage they deserve.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button 
                size="lg" 
                className="bg-white text-black hover:bg-gray-100 font-normal"
              >
                Start Your Story <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Link to="/about/climate-impact">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-white text-white hover:bg-white hover:text-black font-normal"
                >
                  Learn About Climate Impact
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurMission;