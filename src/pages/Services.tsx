import { Card } from '../components/Card';
import { MonitorSmartphone, Cloud, Server, Settings, BrainCircuit, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

const services = [
  { icon: MonitorSmartphone, title: 'Application Development', desc: 'Custom software, web applications, and mobile apps built with modern tech stacks like React, Node.js, and next-gen databases.' },
  { icon: Cloud, title: 'Cloud & Cybersecurity', desc: 'Secure cloud migrations to AWS, Azure, and GCP. Enterprise-level threat protection and zero-trust security architectures.' },
  { icon: Server, title: 'Infrastructure Services', desc: 'Robust network architecture, optical fiber routing, and secure data center solutions for high-availability requirements.' },
  { icon: Settings, title: 'Managed Services', desc: 'End-to-end IT support, proactive system maintenance, monitoring, and helpdesk solutions to keep operations running 24/7.' },
  { icon: BrainCircuit, title: 'IT Consulting', desc: 'Strategic IT roadmaps, digital transformation consulting, and technical audits to align technology with business goals.' },
  { icon: MapPin, title: 'GIS Solutions', desc: 'Advanced geographic information systems, spatial data analysis, and custom mapping for modern utility and telecom businesses.' },
];

export function Services() {
  return (
    <div className="pt-32 pb-24 border-t border-transparent">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="max-w-3xl mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-gray-400">
            End-to-end technological capabilities tailored to empower modern enterprises and accelerate growth.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((svc, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="h-full cursor-pointer hover:border-accent/40 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-accent mb-6 group-hover:bg-accent/10 transition-colors">
                  <svc.icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">{svc.title}</h3>
                <p className="text-gray-400 leading-relaxed">{svc.desc}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}