import { motion } from 'motion/react';
import { Card } from '../components/Card';
import { Users, Target, Rocket } from 'lucide-react';

export function About() {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Pioneering Digital Transformation</h1>
            <p className="text-lg text-gray-400 leading-relaxed mb-6">
              Founded with the vision to bridge the gap between legacy systems and modern digital demands, Twisha Technologies has grown into a premier IT services partner for enterprises globally.
            </p>
            <p className="text-lg text-gray-400 leading-relaxed">
              We specialize in custom software, rock-solid infrastructure, and intelligent cloud architecture, operating at the intersection of business strategy and deep technological capability.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.2 }}>
            <div className="grid grid-cols-2 gap-4">
              <Card className="text-center p-8 bg-secondary/10 border-secondary/20">
                <h3 className="text-4xl font-bold text-white mb-2">150+</h3>
                <p className="text-gray-400 text-sm">Enterprise Clients</p>
              </Card>
              <Card className="text-center p-8 bg-accent/10 border-accent/20">
                <h3 className="text-4xl font-bold text-white mb-2">500+</h3>
                <p className="text-gray-400 text-sm">Projects Delivered</p>
              </Card>
              <Card className="text-center p-8 bg-white/5 col-span-2">
                <h3 className="text-4xl font-bold text-white mb-2">10+ Years</h3>
                <p className="text-gray-400 text-sm">Industry Experience</p>
              </Card>
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="text-center items-center">
            <Target className="w-12 h-12 text-accent mb-6" />
            <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
            <p className="text-gray-400">To equip businesses with robust, secure, and scalable technology foundations that accelerate modern growth.</p>
          </Card>
          <Card className="text-center items-center">
            <Rocket className="w-12 h-12 text-blue-400 mb-6" />
            <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
            <p className="text-gray-400">To be the globally recognized gold standard for enterprise IT architecture and digital innovation consulting.</p>
          </Card>
          <Card className="text-center items-center">
            <Users className="w-12 h-12 text-white mb-6" />
            <h3 className="text-2xl font-bold mb-4">Our Values</h3>
            <p className="text-gray-400">Integrity, continuous excellence, and relentless focus on client success and long-term partnership.</p>
          </Card>
        </div>
      </div>
    </div>
  );
}