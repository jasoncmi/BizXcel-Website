import { motion } from "motion/react";
import { 
  BarChart3, 
  Database, 
  LineChart, 
  ShieldCheck, 
  Zap, 
  Globe, 
  ArrowRight,
  Menu,
  X,
  CheckCircle2
} from "lucide-react";
import { useState, useEffect } from "react";

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <BarChart3 className="text-accent w-6 h-6" />
          </div>
          <span className={`text-2xl font-display font-bold ${isScrolled ? "text-primary" : "text-primary"}`}>
            Biz<span className="text-accent">Xcel</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {["Services", "Solutions", "Case Studies", "About"].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`} className="text-sm font-medium hover:text-accent transition-colors">
              {item}
            </a>
          ))}
          <button className="bg-primary text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/10">
            Get Started
          </button>
        </div>

        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-white border-t p-6 flex flex-col gap-4 md:hidden shadow-xl"
        >
          {["Services", "Solutions", "Case Studies", "About"].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`} className="text-lg font-medium" onClick={() => setIsMenuOpen(false)}>
              {item}
            </a>
          ))}
          <button className="bg-primary text-white px-6 py-3 rounded-xl font-semibold">
            Get Started
          </button>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => (
  <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full" />
    </div>

    <div className="max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold uppercase tracking-wider mb-6">
            <Zap className="w-3 h-3" />
            Empowering Data-Driven Decisions
          </div>
          <h1 className="text-5xl lg:text-7xl font-display font-bold leading-[1.1] mb-8 text-primary">
            Transform Your Data Into <span className="text-accent italic">Strategic Assets.</span>
          </h1>
          <p className="text-lg text-slate-600 mb-10 max-w-xl leading-relaxed">
            BizXcel provides end-to-end BI solutions that help modern enterprises navigate complexity, uncover insights, and drive sustainable growth through analytics.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-primary text-white px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform flex items-center gap-2 shadow-xl shadow-primary/20">
              Explore Solutions <ArrowRight className="w-5 h-5" />
            </button>
            <button className="bg-white border border-slate-200 px-8 py-4 rounded-full font-bold hover:bg-slate-50 transition-colors">
              View Case Studies
            </button>
          </div>
          
          <div className="mt-12 flex items-center gap-8 border-t border-slate-100 pt-8">
            <div>
              <div className="text-2xl font-bold text-primary">500+</div>
              <div className="text-sm text-slate-500">Clients Worldwide</div>
            </div>
            <div className="w-px h-8 bg-slate-200" />
            <div>
              <div className="text-2xl font-bold text-primary">98%</div>
              <div className="text-sm text-slate-500">Satisfaction Rate</div>
            </div>
            <div className="w-px h-8 bg-slate-200" />
            <div>
              <div className="text-2xl font-bold text-primary">15+</div>
              <div className="text-sm text-slate-500">Years Experience</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border border-white/20">
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000" 
              alt="Data Analytics Dashboard" 
              className="w-full h-auto"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-accent rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" />
          <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-700" />
        </motion.div>
      </div>
    </div>
  </section>
);

const Services = () => {
  const services = [
    {
      icon: <Database className="w-8 h-8" />,
      title: "Data Engineering",
      desc: "Build robust data pipelines and warehouses that scale with your business needs.",
      color: "bg-blue-50 text-blue-600"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "BI & Visualization",
      desc: "Turn raw numbers into interactive stories that drive immediate action.",
      color: "bg-emerald-50 text-emerald-600"
    },
    {
      icon: <LineChart className="w-8 h-8" />,
      title: "Predictive Analytics",
      desc: "Leverage AI and ML to forecast trends and stay ahead of the competition.",
      color: "bg-purple-50 text-purple-600"
    },
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: "Data Governance",
      desc: "Ensure security, compliance, and quality across your entire data ecosystem.",
      color: "bg-orange-50 text-orange-600"
    }
  ];

  return (
    <section id="services" className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl lg:text-5xl font-display font-bold mb-6 text-primary">
            Comprehensive Solutions for the <span className="text-accent">Modern Enterprise</span>
          </h2>
          <p className="text-lg text-slate-600">
            We don't just provide tools; we provide the strategic framework and technical expertise to make your data work for you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all"
            >
              <div className={`w-16 h-16 ${s.color} rounded-2xl flex items-center justify-center mb-6`}>
                {s.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 text-primary">{s.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FeatureSection = () => (
  <section className="py-24 overflow-hidden">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-20 items-center">
        <div className="relative">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative z-10 rounded-3xl overflow-hidden shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1000" 
              alt="Team Collaboration" 
              className="w-full h-auto"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <div className="absolute -bottom-10 -right-10 bg-primary text-white p-8 rounded-3xl shadow-2xl max-w-xs hidden md:block">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                <Globe className="w-5 h-5 text-primary" />
              </div>
              <span className="font-bold">Global Reach</span>
            </div>
            <p className="text-sm text-slate-300">
              Supporting enterprises across 4 continents with localized BI strategies.
            </p>
          </div>
        </div>

        <div>
          <h2 className="text-4xl lg:text-5xl font-display font-bold mb-8 text-primary">
            Why Leading Companies <span className="text-accent underline decoration-primary/10 underline-offset-8">Choose BizXcel</span>
          </h2>
          <div className="space-y-6">
            {[
              { title: "Strategic Partnership", desc: "We act as an extension of your team, not just a vendor." },
              { title: "Proven Methodology", desc: "Our 'Data-First' approach ensures ROI from day one." },
              { title: "Technology Agnostic", desc: "We work with your existing stack or help you build a new one." },
              { title: "Continuous Innovation", desc: "Access to the latest in AI, ML, and real-time analytics." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4"
              >
                <div className="mt-1">
                  <CheckCircle2 className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-primary mb-1">{item.title}</h4>
                  <p className="text-slate-600">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <button className="mt-10 bg-primary text-white px-8 py-4 rounded-full font-bold hover:bg-primary/90 transition-all">
            Learn More About Us
          </button>
        </div>
      </div>
    </div>
  </section>
);

const CTA = () => (
  <section className="py-24">
    <div className="max-w-7xl mx-auto px-6">
      <div className="bg-primary rounded-[3rem] p-12 lg:p-24 relative overflow-hidden text-center">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 blur-[100px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 blur-[100px] rounded-full" />
        
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-4xl lg:text-6xl font-display font-bold text-white mb-8">
            Ready to Unlock Your <span className="text-accent">Data's Potential?</span>
          </h2>
          <p className="text-xl text-slate-300 mb-12">
            Schedule a free 30-minute strategy session with our BI experts today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-accent text-primary px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-xl shadow-accent/20">
              Book Your Session
            </button>
            <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-5 rounded-full font-bold text-lg hover:bg-white/20 transition-all">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-slate-50 pt-24 pb-12 border-t border-slate-200">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 lg:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <BarChart3 className="text-accent w-5 h-5" />
            </div>
            <span className="text-xl font-display font-bold text-primary">
              Biz<span className="text-accent">Xcel</span>
            </span>
          </div>
          <p className="text-slate-500 mb-6 leading-relaxed">
            Leading the way in business intelligence and data strategy for the next generation of digital enterprises.
          </p>
          <div className="flex gap-4">
            {/* Social Icons Placeholder */}
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center hover:border-accent hover:text-accent cursor-pointer transition-all">
                <Globe className="w-5 h-5" />
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-bold text-primary mb-6">Services</h4>
          <ul className="space-y-4 text-slate-500">
            <li><a href="#" className="hover:text-accent transition-colors">Data Engineering</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">BI Visualization</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Predictive Analytics</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Cloud Strategy</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-primary mb-6">Company</h4>
          <ul className="space-y-4 text-slate-500">
            <li><a href="#" className="hover:text-accent transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Careers</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Case Studies</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-primary mb-6">Newsletter</h4>
          <p className="text-slate-500 mb-4 text-sm">Get the latest BI insights delivered to your inbox.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-white border border-slate-200 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-accent/50"
            />
            <button className="bg-primary text-white p-2 rounded-lg hover:bg-primary/90 transition-all">
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
        <p>© 2026 BizXcel Solutions Inc. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function BizXcelLanding() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <FeatureSection />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
