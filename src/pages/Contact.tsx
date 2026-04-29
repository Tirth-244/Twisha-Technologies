import { motion } from 'motion/react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { MapPin, Phone, Mail } from 'lucide-react';

export function Contact() {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Get in Touch</h1>
          <p className="text-lg text-gray-400">
            Ready to upgrade your infrastructure or start a new project? Our team of experts is ready to assist you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            <Card className="h-full bg-white/[0.03]">
              <h2 className="text-2xl font-bold mb-8 text-white">Send us a message</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">First Name</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all" placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Last Name</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all" placeholder="Doe" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Work Email</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all" placeholder="john@company.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                  <textarea rows={5} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all resize-none" placeholder="Tell us about your project..."></textarea>
                </div>
                <Button className="w-full" size="lg">Send Message</Button>
              </form>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="space-y-8">
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              <Card hover={false} className="bg-secondary/10 border-none items-center text-center p-8">
                <Phone className="w-10 h-10 text-accent mb-4" />
                <h3 className="font-semibold text-white mb-2">Sales</h3>
                <p className="text-gray-400 text-sm">sales@twishatech.com</p>
                <p className="text-gray-400 text-sm mt-1">+1 (800) 123-4567</p>
              </Card>
              <Card hover={false} className="bg-accent/10 border-none items-center text-center p-8">
                <Mail className="w-10 h-10 text-blue-400 mb-4" />
                <h3 className="font-semibold text-white mb-2">Support</h3>
                <p className="text-gray-400 text-sm">support@twishatech.com</p>
                <p className="text-gray-400 text-sm mt-1">24/7 Priority Line</p>
              </Card>
            </div>

            <Card hover={false} className="h-64 border-white/10 p-0 overflow-hidden relative">
              {/* Fake map using a gradient and an icon for sleek UI */}
              <div className="absolute inset-0 bg-primary/80 z-10 flex flex-col items-center justify-center pointer-events-none">
                <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 mb-4">
                  <MapPin className="w-8 h-8 text-accent" />
                </div>
                <h4 className="font-bold text-white mb-2">Global Headquarters</h4>
                <p className="text-gray-400 text-sm flex items-center justify-center">123 Innovation Drive, Tech Park<br/>Cityville, CA 94043</p>
              </div>
              <div className="w-full h-full bg-[#111] opacity-50 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}