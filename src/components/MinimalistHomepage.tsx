import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Truck, Recycle, Zap, Leaf, Factory, Building2, Menu, X } from "lucide-react";
import manufacturingBg from "@/assets/manufacturing-bg.jpg";
import logo from "@/assets/Deepwoods Logo (2).png";

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-sm z-50 border-b border-gray-100 h-20 flex items-center">
        <div className="container mx-auto px-6 flex justify-between items-center h-20">
          <img
            src={logo}
            alt="Logo"
            className="h-4 sm:h-8 md:h-10 lg:h-12 w-auto object-contain"

          />
          <div className="hidden md:flex gap-8">
            <a href="#home" className="text-black font-normal">Home</a>
            <a href="/about" className="text-gray-600 hover:text-black transition-colors">About</a>
            <a href="/expertise" className="text-gray-600 hover:text-black transition-colors">Expertise</a>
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
            <a href="#home" className="text-black font-normal mb-6" onClick={() => setMobileMenuOpen(false)}>Home</a>
            <a href="/about" className="text-gray-600 hover:text-black transition-colors mb-6" onClick={() => setMobileMenuOpen(false)}>About</a>
            <a href="/expertise" className="text-gray-600 hover:text-black transition-colors mb-6" onClick={() => setMobileMenuOpen(false)}>Expertise</a>
          </div>
        </div>
      )}
    </>
  );
}

const MinimalistHero = () => (
  <section className="relative min-h-screen bg-white overflow-hidden flex flex-col pt-32 md:pt-0">
    <div className="absolute inset-0 opacity-5 -z-10">
      <img src={manufacturingBg} alt="Manufacturing Background" className="w-full h-full object-cover" />
    </div>
    <div className="flex-1 w-full flex flex-col lg:flex-row items-stretch container mx-auto px-6 relative z-10">
      <div className="lg:w-[55%] flex flex-col justify-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-light text-black leading-none mb-8 tracking-tight">
          Sustainability
          <span className="block font-normal">Communication</span>
          <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-gray-500 mt-4">Redefined</span>
        </h1>
        <p className="text-lg sm:text-xl text-gray-600 mb-12 leading-relaxed font-light">
          We transform complex sustainability data into compelling narratives that resonate globally.
          From MSME manufacturers to international markets.
        </p>
        
      </div>
      <div className="lg:w-[45%] flex items-center justify-end mt-10 lg:mt-0 relative">
        <div className="relative w-full flex justify-end">
          <div className="w-full max-w-lg h-64 md:h-80 lg:h-96">
            <img
              src={manufacturingBg}
              alt="Manufacturing Excellence"
              className="w-full h-full object-cover grayscale rounded-lg"
            />
            <div className="absolute -bottom-8 -left-8 w-24 h-24 md:w-32 md:h-32 bg-black rounded-full opacity-10" />
            <div className="absolute -top-8 -right-8 w-14 h-14 md:w-20 md:h-20 bg-gray-300 rounded-full opacity-30" />
          </div>
        </div>
      </div>
    </div>
  </section>
);

const MinimalistServices = () => (
  <section className="py-32 bg-gray-50">
    <div className="container mx-auto px-6">
      <div className="max-w-4xl mx-auto text-center mb-24">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-light text-black mb-8 tracking-tight">
          Our Expertise
        </h2>
        <p className="text-lg sm:text-xl text-gray-600 font-light leading-relaxed">
          Four core services that transform how you communicate sustainability
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-6xl mx-auto">
        {[
          {
            number: "01",
            title: "Data Collection & Analysis",
            description: "Comprehensive sustainability data gathering using global standards like GRI, SASB, and TCFD. We ensure accuracy, compliance, and meaningful insights.",
            capabilities: ["ESG Frameworks", "Carbon Accounting", "Supply Chain Mapping", "Impact Assessment"]
          },
          {
            number: "02",
            title: "Data Visualization",
            description: "Transform complex datasets into clear, actionable visual narratives that engage stakeholders and drive decision-making.",
            capabilities: ["Interactive Dashboards", "Sustainability Reports", "Performance Metrics", "Trend Analysis"]
          },
          {
            number: "03",
            title: "Creative Communication",
            description: "Award-winning creative team designs infographics and visual content that makes sustainability data accessible and compelling.",
            capabilities: ["Infographic Design", "Brand Integration", "Visual Storytelling", "Print & Digital"]
          },
          {
            number: "04",
            title: "Motion & Video",
            description: "Bring your sustainability story to life through sophisticated motion graphics and video content that captures attention.",
            capabilities: ["Motion Graphics", "Documentary Style", "Animated Explainers", "Executive Messaging"]
          }
        ].map((service, index) => (
          <div key={index} className="group">
            <div className="mb-8">
              <span className="text-6xl sm:text-7xl font-light text-gray-200 group-hover:text-gray-300 transition-colors duration-300">
                {service.number}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-normal text-black mb-4 tracking-tight">
              {service.title}
            </h3>
            <p className="text-base sm:text-lg text-gray-600 mb-6 leading-relaxed font-light">
              {service.description}
            </p>
            <div className="space-y-2">
              {service.capabilities.map((capability, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-1 h-1 bg-black rounded-full" />
                  <span className="text-sm sm:text-base text-gray-500 font-light">{capability}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const IndianBusinessSection = () => (
  <section className="py-32 bg-gray-50">
    <div className="container mx-auto px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-light text-black mb-8 tracking-tight">
              Why Indian Business Needs
              <span className="block">Sustainability Communication</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed font-light">
              India's manufacturing sector stands at a critical juncture. Global markets increasingly
              demand transparency, and Indian businesses risk being left behind without proper
              sustainability communication.
            </p>
            <div className="space-y-6">
              {[
                { title: "Export Market Access", text: "European and US markets now require detailed sustainability disclosures for supplier onboarding and retention." },
                { title: "Investment & Financing", text: "Banks and investors increasingly factor ESG performance into lending and investment decisions." },
                { title: "Regulatory Compliance", text: "SEBI's BRSR mandate and upcoming carbon border adjustments require sophisticated reporting capabilities." },
                { title: "Competitive Differentiation", text: "Companies with strong sustainability narratives command premium pricing and customer loyalty." }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="w-2 h-2 bg-black rounded-full mt-3 flex-shrink-0" />
                  <div>
                    <h3 className="text-base sm:text-lg font-normal text-black mb-2">{item.title}</h3>
                    <p className="text-sm sm:text-base text-gray-600 font-light">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-8">
            <div className="bg-white p-8 border border-gray-200">
              <h4 className="text-xl sm:text-2xl font-normal text-black mb-4">The Challenge</h4>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-6 font-light">
                Most Indian MSMEs have strong sustainability practices but lack the expertise
                to communicate them effectively to global stakeholders.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-light text-black mb-2">67%</div>
                  <div className="text-sm text-gray-500 font-light">Of buyers require sustainability reporting</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-light text-black mb-2">43%</div>
                  <div className="text-sm text-gray-500 font-light">Of Indian companies lack proper documentation</div>
                </div>
              </div>
            </div>
            <div className="bg-black text-white p-8">
              <h4 className="text-xl sm:text-2xl font-normal mb-4">The Opportunity</h4>
              <p className="text-base sm:text-lg text-gray-300 leading-relaxed font-light">
                Transform compliance burden into competitive advantage through strategic
                sustainability communication that opens doors to global markets.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const MinimalistPortfolio = () => {
  const industries = [
    { name: "Automotive", icon: Truck, projects: 12 },
    { name: "Textiles", icon: Recycle, projects: 8 },
    { name: "Electronics", icon: Zap, projects: 15 },
    { name: "Food Processing", icon: Leaf, projects: 6 },
    { name: "Chemicals", icon: Factory, projects: 9 },
    { name: "Construction", icon: Building2, projects: 11 }
  ];
  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-light text-black mb-8 tracking-tight">
            Industry Portfolio
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 font-light">
            Confidential case studies across manufacturing sectors
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {industries.map((industry, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="border border-gray-200 hover:border-black transition-colors duration-300 p-8 text-center">
                <industry.icon className="h-8 w-8 text-gray-400 group-hover:text-black transition-colors duration-300 mx-auto mb-4" />
                <h3 className="text-base sm:text-lg font-normal text-black mb-2">{industry.name}</h3>
                <p className="text-xs sm:text-sm text-gray-500 font-light">{industry.projects} Projects</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-16">
          <Button
            variant="outline"
            size="lg"
            className="border-black text-black hover:bg-black hover:text-white"
          >
            Request Case Studies
          </Button>
        </div>
      </div>
    </section>
  );
};

const MinimalistContact = () => (
  <section className="py-32 bg-black text-white">
    <div className="container mx-auto px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-light mb-8 tracking-tight">
          Let's Create Something
          <span className="block">Extraordinary</span>
        </h2>
        <p className="text-lg sm:text-xl text-gray-300 mb-12 font-light leading-relaxed">
          Ready to transform your sustainability communication?
          <br />We're here to help you tell your story.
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
            <Mail className="mr-2 h-4 w-4" /> hello@company.com
          </Button>
        </div>
      </div>
    </div>
  </section>
);

export default function MinimalistHomepage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <MinimalistHero />
      <MinimalistServices />
      <IndianBusinessSection />
      <MinimalistPortfolio />
      <MinimalistContact />
    </div>
  );
}