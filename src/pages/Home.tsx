import { motion } from 'motion/react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { 
  MonitorSmartphone, Cloud, Server, Settings, 
  MapPin, BrainCircuit, ArrowRight, ShieldCheck, 
  Zap, Clock, TrendingUp 
} from 'lucide-react';

const services = [
  { icon: MonitorSmartphone, title: 'Application Development', desc: 'Custom software and mobile apps built for scale.' },
  { icon: Cloud, title: 'Cloud & Cybersecurity', desc: 'Secure cloud migrations and enterprise-level protection.' },
  { icon: Server, title: 'Infrastructure Services', desc: 'Robust network architecture and data center solutions.' },
  { icon: Settings, title: 'Managed Services', desc: 'End-to-end IT support and proactive maintenance.' },
  { icon: BrainCircuit, title: 'Consulting', desc: 'Strategic IT roadmaps and digital transformation.' },
  { icon: MapPin, title: 'GIS Solutions', desc: 'Advanced geographic information systems for modern businesses.' },
];

const features = [
  { icon: Zap, title: 'Scalable Systems', desc: 'Architecture designed to grow exponentially with your business.' },
  { icon: Clock, title: '24/7 Support', desc: 'Round-the-clock monitoring and dedicated technical assistance.' },
  { icon: ShieldCheck, title: 'Enterprise Expertise', desc: 'Proven track record with Fortune 500 companies.' },
  { icon: TrendingUp, title: 'Cost Efficiency', desc: 'Optimized operations to maximize your technology ROI.' },
];

export function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium">
                <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span></span>
                Enterprise Grade IT
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight tracking-tight">
                Transforming Businesses with <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-blue-400">Scalable</span> Digital Solutions
              </h1>
              <p className="text-lg text-gray-400 max-w-xl leading-relaxed">
                Empower your organization with next-generation infrastructure, cloud architecture, and custom applications designed for reliability and scale.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Button size="lg">Start Your Project</Button>
                <Button variant="secondary" size="lg">Book a Consultation</Button>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-secondary/30 to-accent/30 rounded-3xl blur-3xl" />
              <div className="relative glass-card aspect-square rounded-3xl border-white/20 p-8 flex items-center justify-center overflow-hidden">
                 <div className="grid grid-cols-2 gap-6 w-full h-full">
                    {[1,2,3,4].map(i => (
                      <motion.div key={i} className="bg-white/5 rounded-2xl border border-white/10"
                        animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, delay: i * 0.5 }}
                      />
                    ))}
                 </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-[#080d1a]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Services</h2>
            <p className="text-gray-400">Comprehensive technology solutions designed to modernize your business operations.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <Card key={i} className="group cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-secondary/30 flex items-center justify-center text-accent mb-6 group-hover:scale-110 group-hover:bg-accent/20 transition-all">
                  <svc.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{svc.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-1">{svc.desc}</p>
                <div className="flex items-center text-accent text-sm font-medium mt-auto group-hover:gap-2 transition-all gap-1">
                  Learn more <ArrowRight className="w-4 h-4" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 border-y border-white/5 relative overflow-hidden">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1/3 h-1/2 bg-accent/5 blur-[120px]" />
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="grid lg:grid-cols-3 gap-16">
            <div className="lg:col-span-1 space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">Why Industry Leaders Choose Us</h2>
              <p className="text-gray-400 leading-relaxed">
                We combine deep technical expertise with strategic thinking to deliver resilient, scalable, and cost-effective IT environments.
              </p>
              <Button variant="outline">Learn our methodology</Button>
            </div>
            <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
              {features.map((feat, i) => (
                <Card key={i} hover={false} className="bg-transparent border-white/5">
                  <feat.icon className="w-8 h-8 text-accent mb-4" />
                  <h3 className="text-lg font-semibold mb-2">{feat.title}</h3>
                  <p className="text-sm text-gray-400">{feat.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <div className="glass-card p-12 md:p-20 border-white/20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-accent/20 to-transparent opacity-50" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Let’s Build Your Digital Future</h2>
              <p className="text-lg text-gray-300 mb-10 max-w-2xl mx-auto">
                Join hundreds of enterprises that trust Twisha Technologies for their mission-critical infrastructure and applications.
              </p>
              <Button size="lg" className="px-12">Get in Touch Today</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}