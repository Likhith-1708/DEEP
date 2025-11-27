import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Mail, BarChart3, Globe, Target, TrendingUp, Users, Award, Lightbulb, Menu, X, Database, Palette, Video, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/Deepwoods Logo (2).png";

const services = [
  {
    id: "01",
    title: "Data Collection & Analysis",
    icon: Database,
    subtitle: "Foundation of Authentic Communication",
    description: "We establish the data infrastructure that powers credible sustainability communication. Our comprehensive approach ensures accuracy, compliance, and meaningful insights that form the backbone of your sustainability narrative.",
    capabilities: [
      { name: "ESG Framework Implementation", description: "Deploy GRI, SASB, TCFD, and other global standards tailored to your industry and organizational context." },
      { name: "Carbon Accounting & LCA", description: "Comprehensive carbon footprint analysis and life cycle assessments using internationally recognized methodologies." },
      { name: "Supply Chain Mapping", description: "End-to-end supply chain sustainability assessment and risk identification across your value network." },
      { name: "Impact Measurement Systems", description: "Design and implement measurement systems that track environmental, social, and economic impacts with precision." },
      { name: "Regulatory Compliance Monitoring", description: "Stay ahead of evolving regulations with automated compliance tracking and reporting systems." },
      { name: "Data Quality Assurance", description: "Rigorous verification processes ensure data integrity and third-party audit readiness." },
    ],
    process: [
      "Initial sustainability audit and gap analysis",
      "Framework selection and customization",
      "Data collection system design and implementation",
      "Training and capacity building for your team",
      "Ongoing monitoring and continuous improvement"
    ]
  },
  {
    id: "02",
    title: "Data Visualization",
    icon: BarChart3,
    subtitle: "Transforming Complexity into Clarity",
    description: "We convert complex sustainability datasets into compelling visual narratives that engage stakeholders and drive informed decision-making. Our visualizations make the invisible visible and the complex accessible.",
    capabilities: [
      { name: "Interactive Dashboards", description: "Real-time sustainability performance dashboards with drill-down capabilities for different stakeholder groups." },
      { name: "Executive Reporting Suites", description: "Boardroom-ready reports that communicate key sustainability metrics and progress against strategic objectives." },
      { name: "Stakeholder-Specific Views", description: "Customized data presentations for investors, customers, regulators, and internal teams." },
      { name: "Trend Analysis & Forecasting", description: "Advanced analytics that identify patterns, predict future performance, and highlight intervention opportunities." },
      { name: "Benchmarking Visualizations", description: "Industry and peer comparisons that position your performance in broader market context." },
      { name: "Mobile-Optimized Interfaces", description: "Responsive designs ensuring accessibility across all devices and platforms." },
    ],
    process: [
      "Data audit and architecture assessment",
      "Stakeholder requirement gathering and persona mapping",
      "Information architecture and user experience design",
      "Development and integration with existing systems",
      "Testing, training, and deployment"
    ]
  },
  {
    id: "03",
    title: "Creative Communication",
    icon: Palette,
    subtitle: "Award-Winning Visual Storytelling",
    description: "Our creative team transforms sustainability data into visually compelling narratives that capture attention, build understanding, and inspire action. We make sustainability stories memorable and shareable.",
    capabilities: [
      { name: "Infographic Design Systems", description: "Comprehensive visual identity systems specifically designed for sustainability communication across all touchpoints." },
      { name: "Annual Report Design", description: "Award-worthy sustainability reports that combine regulatory compliance with compelling visual storytelling." },
      { name: "Brand Integration Strategies", description: "Seamlessly integrate sustainability messaging with existing brand guidelines and communication frameworks." },
      { name: "Multi-Channel Creative Campaigns", description: "Coordinated creative campaigns across digital, print, and presentation formats for maximum impact." },
      { name: "Scientific Illustration", description: "Complex environmental processes and impacts visualized through precision scientific illustration and diagram design." },
      { name: "Interactive Content Design", description: "Engaging digital experiences that allow stakeholders to explore sustainability data at their own pace." },
    ],
    process: [
      "Creative briefing and strategic alignment",
      "Concept development and stakeholder validation",
      "Design system creation and brand integration",
      "Production and quality assurance",
      "Launch support and performance optimization"
    ]
  },
  {
    id: "04",
    title: "Motion & Video",
    icon: Video,
    subtitle: "Bringing Data to Life Through Motion",
    description: "We create sophisticated motion graphics and video content that transforms static sustainability data into dynamic, engaging narratives that capture attention and drive understanding across global audiences.",
    capabilities: [
      { name: "Animated Data Storytelling", description: "Transform complex sustainability metrics into compelling animated narratives that guide viewers through your impact story." },
      { name: "Executive Message Videos", description: "Professional video production for C-suite sustainability communications and stakeholder presentations." },
      { name: "Process Visualization", description: "Animated explanations of sustainability processes, technologies, and methodologies for technical and non-technical audiences." },
      { name: "Impact Documentation", description: "Documentary-style video content showcasing real sustainability initiatives and their community and environmental impacts." },
      { name: "Motion Graphics Suites", description: "Comprehensive motion design systems that can be deployed across presentations, websites, and social media." },
      { name: "Virtual Facility Tours", description: "Immersive video experiences that showcase sustainability initiatives within manufacturing facilities and operations." },
    ],
    process: [
      "Content strategy and scriptwriting",
      "Storyboard development and client approval",
      "Production planning and resource allocation",
      "Animation, filming, and post-production",
      "Review, revision, and final delivery"
    ]
  },
];


const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <>
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-sm z-50 border-b border-gray-100 h-20 flex items-center">
        <div className="container mx-auto px-6 flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="Deepwoods Logo" className="h-6 w-auto object-contain" />
          </Link>
          <div className="hidden md:flex gap-8">
            <Link to="/" className="text-gray-600 hover:text-black transition-colors">Home</Link>
            <Link to="/about" className="text-gray-600 hover:text-black transition-colors">About</Link>
            <Link to="/expertise" className="text-black font-normal">Expertise</Link>
          </div>
          <div className="md:hidden">
            <button aria-label="Open menu" onClick={() => setMobileMenuOpen(true)} className="text-black">
              <Menu className="h-8 w-8" />
            </button>
          </div>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black bg-opacity-30" onClick={() => setMobileMenuOpen(false)} />
          <div className="absolute top-0 left-0 h-full w-64 bg-white shadow-lg flex flex-col px-8 pt-8">
            <button aria-label="Close menu" className="self-end mb-8" onClick={() => setMobileMenuOpen(false)}>
              <X className="h-8 w-8 text-black" />
            </button>
            <Link to="/" className="text-black font-normal mb-6" onClick={() => setMobileMenuOpen(false)}>Home</Link>
            <Link to="/about" className="text-gray-600 hover:text-black transition-colors mb-6" onClick={() => setMobileMenuOpen(false)}>About</Link>
            <Link to="/expertise" className="text-gray-600 hover:text-black transition-colors mb-6" onClick={() => setMobileMenuOpen(false)}>Expertise</Link>
          </div>
        </div>
      )}
    </>
  );
};

const Expertise = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-6xl md:text-7xl font-light text-black mb-8 tracking-tight">
              Our Expertise
            </h1>
            <p className="text-xl text-gray-600 font-light leading-relaxed">
              Four integrated services that transform sustainability data into powerful global communication
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      {services.map((service, index) => (
        <section key={service.id} className={`py-24 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                <div className="lg:col-span-4">
                  <div className="sticky top-32">
                    <span className="text-6xl font-light text-gray-200 block mb-4">{service.id}</span>
                    <service.icon className="h-12 w-12 text-black mb-6" />
                    <h2 className="text-4xl font-light text-black mb-4 tracking-tight">{service.title}</h2>
                    <h3 className="text-xl text-gray-600 mb-6 font-light">{service.subtitle}</h3>
                    <p className="text-gray-600 leading-relaxed font-light">{service.description}</p>
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <div className="space-y-12">
                    <div>
                      <h4 className="text-2xl font-normal text-black mb-8">Core Capabilities</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {service.capabilities.map((capability, idx) => (
                          <Card key={idx} className="border-gray-200 hover:border-black transition-colors duration-300">
                            <CardHeader className="pb-3">
                              <CardTitle className="text-lg font-normal text-black">{capability.name}</CardTitle>
                            </CardHeader>
                            <CardContent>
                              <CardDescription className="text-gray-600 font-light">{capability.description}</CardDescription>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-2xl font-normal text-black mb-6">Our Process</h4>
                      <div className="space-y-4">
                        {service.process.map((step, idx) => (
                          <div key={idx} className="flex items-start gap-4">
                            <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center text-sm font-normal flex-shrink-0 mt-1">
                              {idx + 1}
                            </div>
                            <p className="text-gray-600 font-light leading-relaxed pt-1">{step}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Integration Section */}
      <section className="py-24 bg-black text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-light mb-8 tracking-tight">
              Integrated Excellence
            </h2>
            <p className="text-xl text-gray-300 mb-16 font-light leading-relaxed">
              Our four services work seamlessly together, creating a comprehensive 
              sustainability communication ecosystem that delivers measurable results.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 text-white mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-normal text-white mb-2">End-to-End Solutions</h3>
                    <p className="text-gray-300 font-light">From raw data to final delivery, we manage every aspect of your sustainability communication journey.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Globe className="h-6 w-6 text-white mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-normal text-white mb-2">Global Standards</h3>
                    <p className="text-gray-300 font-light">Every deliverable meets international standards while respecting local market nuances and requirements.</p>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Target className="h-6 w-6 text-white mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-normal text-white mb-2">Stakeholder-Centric</h3>
                    <p className="text-gray-300 font-light">Each service is designed with your key stakeholders in mind, ensuring maximum impact and engagement.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <BarChart3 className="h-6 w-6 text-white mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-normal text-white mb-2">Measurable Impact</h3>
                    <p className="text-gray-300 font-light">We track and optimize the performance of every communication touchpoint for continuous improvement.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16">
              <Button size="lg" className="bg-white text-black hover:bg-gray-100 font-normal">
                Discuss Your Project <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Expertise;
