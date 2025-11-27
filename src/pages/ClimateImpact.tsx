import { Button } from "@/components/ui/button";
import { ArrowRight, TreePine, Zap, Droplets, Recycle, BarChart3, Globe2 } from "lucide-react";
import { Link } from "react-router-dom";

const ClimateImpact = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-sm z-50 border-b border-gray-100">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <Link to="/" className="flex items-center gap-3">
              <img src="/src/assets/logo-climate.svg" alt="SustainComm Climate" className="h-8 w-8" />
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
            <span className="text-black">Climate Impact</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="pb-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-6xl md:text-7xl font-light text-black mb-8 tracking-tight">
              Climate Impact
            </h1>
            <p className="text-xl text-gray-600 font-light leading-relaxed max-w-3xl mx-auto">
              How effective sustainability communication accelerates climate action 
              and creates measurable environmental impact at scale.
            </p>
          </div>
        </div>
      </section>

      {/* The Multiplier Effect */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-black mb-8 tracking-tight">
              The Communication Multiplier Effect
            </h2>
            <p className="text-xl text-gray-600 font-light">
              When sustainability efforts are properly communicated, they inspire action beyond the organization
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-gray-100">
                  <TreePine className="h-10 w-10 text-black" />
                </div>
                <h3 className="text-lg font-normal text-black mb-3">Direct Impact</h3>
                <p className="text-gray-600 font-light text-sm">
                  Your organization's measurable environmental improvements
                </p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-gray-100">
                  <Globe2 className="h-10 w-10 text-black" />
                </div>
                <h3 className="text-lg font-normal text-black mb-3">Supply Chain</h3>
                <p className="text-gray-600 font-light text-sm">
                  Inspiring suppliers and partners to adopt similar practices
                </p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-gray-100">
                  <BarChart3 className="h-10 w-10 text-black" />
                </div>
                <h3 className="text-lg font-normal text-black mb-3">Market Influence</h3>
                <p className="text-gray-600 font-light text-sm">
                  Setting industry standards and driving sector-wide change
                </p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-gray-100">
                  <Recycle className="h-10 w-10 text-black" />
                </div>
                <h3 className="text-lg font-normal text-black mb-3">System Change</h3>
                <p className="text-gray-600 font-light text-sm">
                  Contributing to broader circular economy transformation
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Real Impact Through Communication */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-light text-black mb-8 tracking-tight">
                  Real Impact Through Communication
                </h2>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed font-light">
                  Our approach to sustainability communication goes beyond reporting—we create 
                  narratives that drive tangible climate action and environmental improvement.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <Zap className="h-6 w-6 text-black mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="text-lg font-normal text-black mb-2">Energy Transition Stories</h3>
                      <p className="text-gray-600 font-light">Highlighting renewable energy adoption creates peer pressure and demonstrates ROI, accelerating industry-wide transition.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Droplets className="h-6 w-6 text-black mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="text-lg font-normal text-black mb-2">Water Conservation Impact</h3>
                      <p className="text-gray-600 font-light">Documenting water-saving innovations inspires regional adoption and helps address India's water crisis at scale.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Recycle className="h-6 w-6 text-black mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="text-lg font-normal text-black mb-2">Circular Economy Leadership</h3>
                      <p className="text-gray-600 font-light">Showcasing waste reduction creates market demand for circular practices and sustainable materials.</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-8">
                <div className="bg-gray-50 p-8 rounded-sm">
                  <div className="text-4xl font-light text-black mb-2">2.3M</div>
                  <div className="text-sm text-gray-600 font-light mb-4">tonnes CO₂ equivalent</div>
                  <p className="text-gray-600 font-light text-sm">
                    Collective emission reductions achieved by MSME clients after implementing 
                    our communication strategies and inspiring supply chain action
                  </p>
                </div>
                <div className="bg-gray-50 p-8 rounded-sm">
                  <div className="text-4xl font-light text-black mb-2">450%</div>
                  <div className="text-sm text-gray-600 font-light mb-4">increase in sustainable practices</div>
                  <p className="text-gray-600 font-light text-sm">
                    Average improvement in sustainability metrics among supply chain partners 
                    after client communications highlighted best practices
                  </p>
                </div>
                <div className="bg-gray-50 p-8 rounded-sm">
                  <div className="text-4xl font-light text-black mb-2">Rs 840Cr</div>
                  <div className="text-sm text-gray-600 font-light mb-4">in green investments unlocked</div>
                  <p className="text-gray-600 font-light text-sm">
                    Capital mobilized by clients for sustainability initiatives following 
                    improved communication and stakeholder engagement
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Climate Action Framework */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-black mb-8 tracking-tight">
              Our Climate Action Framework
            </h2>
            <p className="text-xl text-gray-600 font-light">
              How we ensure every communication effort contributes to meaningful climate action
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div>
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mb-6">
                  <span className="text-white font-light text-lg">1</span>
                </div>
                <h3 className="text-xl font-normal text-black mb-4">Measure & Verify</h3>
                <p className="text-gray-600 font-light leading-relaxed mb-4">
                  Use science-based targets and internationally recognized standards to ensure 
                  all sustainability claims are accurate and verifiable.
                </p>
                <ul className="text-sm text-gray-500 font-light space-y-1">
                  <li>• Carbon footprint assessment</li>
                  <li>• Water usage analysis</li>
                  <li>• Waste stream mapping</li>
                  <li>• Energy efficiency metrics</li>
                </ul>
              </div>
              
              <div>
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mb-6">
                  <span className="text-white font-light text-lg">2</span>
                </div>
                <h3 className="text-xl font-normal text-black mb-4">Communicate & Inspire</h3>
                <p className="text-gray-600 font-light leading-relaxed mb-4">
                  Transform data into compelling stories that motivate stakeholders to take 
                  their own climate action and support sustainable practices.
                </p>
                <ul className="text-sm text-gray-500 font-light space-y-1">
                  <li>• Impact visualization</li>
                  <li>• Stakeholder engagement</li>
                  <li>• Industry leadership positioning</li>
                  <li>• Success story amplification</li>
                </ul>
              </div>
              
              <div>
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mb-6">
                  <span className="text-white font-light text-lg">3</span>
                </div>
                <h3 className="text-xl font-normal text-black mb-4">Scale & Multiply</h3>
                <p className="text-gray-600 font-light leading-relaxed mb-4">
                  Leverage communication to create systemic change by influencing supply chains, 
                  competitors, and industry standards.
                </p>
                <ul className="text-sm text-gray-500 font-light space-y-1">
                  <li>• Supply chain engagement</li>
                  <li>• Industry standard setting</li>
                  <li>• Policy influence</li>
                  <li>• Market transformation</li>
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
              Amplify Your Climate Impact
            </h2>
            <p className="text-xl text-gray-300 mb-12 font-light leading-relaxed">
              Turn your sustainability efforts into a catalyst for broader climate action. 
              Let's create communication that drives real environmental change.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button 
                size="lg" 
                className="bg-white text-black hover:bg-gray-100 font-normal"
              >
                Discuss Your Impact <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Link to="/about/future-vision">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-white text-white hover:bg-white hover:text-black font-normal"
                >
                  Explore Future Vision
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ClimateImpact;