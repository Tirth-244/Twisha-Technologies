import { Card } from '../components/Card';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const cases = [
  { 
    client: 'FinTech Global',
    industry: 'Financial Services',
    problem: 'Legacy monolithic architecture restricting transaction volume.',
    solution: 'Migrated to AWS microservices and deployed a React dashboard.',
    result: '300% increase in transaction capacity and zero downtime during peak hours.'
  },
  { 
    client: 'Logisys Nexus',
    industry: 'Supply Chain',
    problem: 'Poor visibility across warehouses and frequent network outages.',
    solution: 'Implemented SD-WAN and a custom GIS tracking solution.',
    result: 'Real-time global tracking achieved with 99.99% network uptime.'
  },
  { 
    client: 'CityCare Medical',
    industry: 'Healthcare',
    problem: 'Vulnerable patient data systems and disconnected campus networks.',
    solution: 'Designed zero-trust cybersecurity framework and deployed campus WiFi 6.',
    result: 'HIPAA compliant infrastructure with seamless roaming for clinicians.'
  }
];

export function CaseStudies() {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Proven Success</h1>
          <p className="text-lg text-gray-400 max-w-2xl">
            Explore how we've helped industry leaders solve complex technical challenges and achieve digital dominance.
          </p>
        </motion.div>

        <div className="space-y-8">
          {cases.map((study, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once:true }} transition={{ delay: i * 0.1 }}>
              <Card className="grid lg:grid-cols-4 gap-8 group cursor-pointer hover:border-white/20">
                <div className="lg:col-span-1 border-b lg:border-b-0 lg:border-r border-white/10 pb-6 lg:pb-0 lg:pr-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-accent mb-2 block">{study.industry}</span>
                  <h3 className="text-2xl font-bold text-white mb-4">{study.client}</h3>
                  <div className="inline-flex items-center gap-2 text-sm text-gray-400 group-hover:text-white transition-colors">
                    Read Study <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
                <div className="lg:col-span-3 grid sm:grid-cols-3 gap-6">
                  <div>
                    <h4 className="text-white font-semibold mb-2">The Problem</h4>
                    <p className="text-sm text-gray-400">{study.problem}</p>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-2">Our Solution</h4>
                    <p className="text-sm text-gray-400">{study.solution}</p>
                  </div>
                  <div>
                    <h4 className="text-accent font-semibold mb-2">The Result</h4>
                    <p className="text-sm text-gray-300 font-medium">{study.result}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}