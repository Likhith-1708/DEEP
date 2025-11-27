import { Button } from "@/components/ui/button";
import { ArrowRight, Rocket, Network, Globe, Lightbulb, TrendingUp, Users } from "lucide-react";
import { Link } from "react-router-dom";

const FutureVision = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-sm z-50 border-b border-gray-100">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <Link to="/" className="flex items-center gap-3">
              <img src="/src/assets/logo-future.svg" alt="SustainComm Future" className="h-8 w-8" />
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
            <span className="text-black">Future Vision</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="pb-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-6xl md:text-7xl font-light text-black mb-8 tracking-tight">
              Future Vision
            </h1>
            <p className="text-xl text-gray-600 font-light leading-relaxed max-w-3xl mx-auto">
              Building the pathway from local excellence to global sustainability leadership—
              where every small step creates exponential impact for our planet's future.
            </p>
          </div>
        </div>
      </section>

      {/* Vision 2030 */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-black mb-8 tracking-tight">
              Vision 2030
            </h2>
            <p className="text-xl text-gray-600 font-light">
              A world where sustainability excellence is recognized, rewarded, and replicated globally
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h3 className="text-2xl font-light text-black mb-6">The Transformation We're Building</h3>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed font-light">
                  By 2030, we envision a manufacturing ecosystem where sustainability isn't just 
                  a compliance requirement—it's a competitive advantage that drives innovation, 
                  profitability, and genuine environmental progress.
                </p>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed font-light">
                  Starting with Indian MSMEs, we're creating a communication framework that will 
                  democratize access to global markets based on verified sustainability performance, 
                  not just cost advantages.
                </p>
              </div>
              <div className="space-y-8">
                <div className="text-center">
                  <div className="text-5xl font-light text-black mb-4">10,000+</div>
                  <p className="text-gray-600 font-light">MSMEs with world-class sustainability communication by 2030</p>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-light text-black mb-4">50 Countries</div>
                  <p className="text-gray-600 font-light">Global presence helping manufacturers communicate sustainability impact</p>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-light text-black mb-4">Carbon Neutral</div>
                  <p className="text-gray-600 font-light">Our collective client network achieving net-zero manufacturing</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Ripple Effect */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-black mb-8 tracking-tight">
              The Ripple Effect
            </h2>
            <p className="text-xl text-gray-600 font-light">
              How small steps by MSMEs create waves of change across global supply chains
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="text-center">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Lightbulb className="h-10 w-10 text-black" />
                </div>
                <h3 className="text-xl font-normal text-black mb-4">Innovation Catalyst</h3>
                <p className="text-gray-600 font-light leading-relaxed">
                  When sustainability efforts are properly communicated, they inspire innovation 
                  across entire industries, creating breakthrough solutions for environmental challenges.
                </p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Network className="h-10 w-10 text-black" />
                </div>
                <h3 className="text-xl font-normal text-black mb-4">Supply Chain Transformation</h3>
                <p className="text-gray-600 font-light leading-relaxed">
                  Each MSME that improves its sustainability communication influences hundreds 
                  of suppliers and partners, creating exponential impact across supply networks.
                </p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Globe className="h-10 w-10 text-black" />
                </div>
                <h3 className="text-xl font-normal text-black mb-4">Global Standard Setting</h3>
                <p className="text-gray-600 font-light leading-relaxed">
                  Transparent sustainability communication from emerging markets raises the bar 
                  globally, forcing developed markets to match higher environmental standards.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* From Local to Global */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-12">
                <div className="border-l-4 border-black pl-8">
                  <h3 className="text-xl font-normal text-black mb-3">Phase 1: India Leadership (2024-2026)</h3>
                  <p className="text-gray-600 font-light leading-relaxed">
                    Establish India as a global benchmark for sustainability communication among 
                    manufacturing MSMEs. Build the world's largest database of verified sustainability 
                    practices in emerging market manufacturing.
                  </p>
                </div>
                <div className="border-l-4 border-gray-300 pl-8">
                  <h3 className="text-xl font-normal text-black mb-3">Phase 2: Regional Expansion (2026-2028)</h3>
                  <p className="text-gray-600 font-light leading-relaxed">
                    Expand across South Asia, Southeast Asia, and Africa—regions with similar 
                    MSME challenges. Create cross-border sustainability communication standards 
                    and best practice sharing networks.
                  </p>
                </div>
                <div className="border-l-4 border-gray-300 pl-8">
                  <h3 className="text-xl font-normal text-black mb-3">Phase 3: Global Platform (2028-2030)</h3>
                  <p className="text-gray-600 font-light leading-relaxed">
                    Launch the world's first global sustainability communication platform for 
                    manufacturers of all sizes, setting the standard for how environmental impact 
                    is measured, communicated, and rewarded in global commerce.
                  </p>
                </div>
              </div>
              
              <div>
                <h2 className="text-4xl md:text-5xl font-light text-black mb-8 tracking-tight">
                  From Local to Global
                </h2>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed font-light">
                  Our journey begins with transforming how Indian MSMEs communicate their 
                  sustainability efforts, but our vision extends far beyond national borders.
                </p>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed font-light">
                  We're building the infrastructure for a new kind of global trade—one where 
                  environmental stewardship and transparency are as important as price and quality.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="h-5 w-5 text-black" />
                    <span className="text-gray-600 font-light">Market-driven sustainability adoption</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="h-5 w-5 text-black" />
                    <span className="text-gray-600 font-light">Democratic access to global markets</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Rocket className="h-5 w-5 text-black" />
                    <span className="text-gray-600 font-light">Innovation-driven environmental solutions</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology & Innovation */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-black mb-8 tracking-tight">
              Technology-Enabled Future
            </h2>
            <p className="text-xl text-gray-600 font-light">
              Leveraging emerging technologies to make sustainability communication more 
              accessible, accurate, and impactful
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-xl font-normal text-black mb-6">AI-Powered Insights</h3>
                <ul className="space-y-4 text-gray-600 font-light">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-black rounded-full mt-2 flex-shrink-0"></div>
                    <span>Automated sustainability data analysis and reporting</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-black rounded-full mt-2 flex-shrink-0"></div>
                    <span>Predictive impact modeling for sustainability initiatives</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-black rounded-full mt-2 flex-shrink-0"></div>
                    <span>Real-time benchmarking against global best practices</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-normal text-black mb-6">Blockchain Verification</h3>
                <ul className="space-y-4 text-gray-600 font-light">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-black rounded-full mt-2 flex-shrink-0"></div>
                    <span>Immutable sustainability credentials and certifications</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-black rounded-full mt-2 flex-shrink-0"></div>
                    <span>Supply chain transparency and traceability</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-black rounded-full mt-2 flex-shrink-0"></div>
                    <span>Verified impact measurement and third-party validation</span>
                  </li>
                </ul>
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
              Build the Future
              <span className="block">With Us</span>
            </h2>
            <p className="text-xl text-gray-300 mb-12 font-light leading-relaxed">
              Join us in creating a world where sustainability excellence drives business success 
              and environmental progress. Every step you take today shapes tomorrow's planet.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button 
                size="lg" 
                className="bg-white text-black hover:bg-gray-100 font-normal"
              >
                Start Your Journey <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Link to="/about/our-mission">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-white text-white hover:bg-white hover:text-black font-normal"
                >
                  Learn About Our Mission
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FutureVision;