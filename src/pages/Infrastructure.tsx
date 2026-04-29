import { Card } from '../components/Card';
import { Network, Server, Cable, Camera, Wifi } from 'lucide-react';
import { motion } from 'motion/react';

const infraSections = [
  { icon: Network, title: 'Metro Network Architecture', features: ['High-capacity ring topologies', 'Sub-millisecond latency', 'Redundant pathway designs'] },
  { icon: Cable, title: 'Optical Fiber Solutions', features: ['End-to-end dark fiber deployment', 'OTDR testing and splicing', 'Underground & aerial installations'] },
  { icon: Server, title: 'Data Centers', features: ['Tier III/IV aligned designs', 'HVAC cooling management', 'Precision power distribution'] },
  { icon: Camera, title: 'CCTV & Surveillance', features: ['AI-powered thermal cameras', 'Centralized NVR systems', 'Perimeter intrusion detection'] },
  { icon: Wifi, title: 'Enterprise Connectivity', features: ['Secure SD-WAN arrays', 'Campus-wide WiFi 6/7', 'Microwave backhaul setups'] },
];

export function Infrastructure() {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/20 text-blue-400 text-sm font-medium mb-6">
            Physical & Digital Convergence
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Network Infrastructure Solutions</h1>
          <p className="text-lg text-gray-400">
            We build the physical foundation of the digital world. From massive fiber rollouts to intelligent enterprise networking.
          </p>
        </motion.div>

        <div className="space-y-6">
          {infraSections.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            >
              <Card className="flex flex-col md:flex-row gap-8 items-center bg-white/[0.02] border-white/5">
                <div className="w-20 h-20 shrink-0 rounded-2xl bg-secondary/30 flex items-center justify-center text-blue-400">
                  <item.icon className="w-10 h-10" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                  <ul className="grid sm:grid-cols-3 gap-4">
                    {item.features.map((feat, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-gray-400 justify-center md:justify-start">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}