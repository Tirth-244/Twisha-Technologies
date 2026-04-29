import { motion } from 'motion/react';
import { Activity, ShieldCheck, Zap, Cloud, Hexagon } from 'lucide-react';

export function HeroRightVisual() {
  // Animation variants for staggered fade-in
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  // Floating animation configuration
  const floatTransition = (delay: number) => ({
    y: [-8, 8, -8],
    transition: {
      duration: 4 + Math.random() * 2, // Slight randomized duration for organic feel
      repeat: Infinity,
      ease: 'easeInOut',
      delay,
    },
  });

  return (
    <div className="relative w-full max-w-lg aspect-square mx-auto flex items-center justify-center pointer-events-none">
      {/* Background ambient glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-purple-600/20 rounded-full blur-[100px]" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative w-full h-full flex items-center justify-center"
      >
        {/* Center Element */}
        <motion.div
          variants={itemVariants}
          className="relative z-10"
        >
          <motion.div
            animate={{ 
              rotate: [0, 5, 0, -5, 0],
              y: [-5, 5, -5] 
            }}
            transition={{
              rotate: { duration: 10, repeat: Infinity, ease: "linear" },
              y: { duration: 5, repeat: Infinity, ease: "easeInOut" }
            }}
            className="w-48 h-48 md:w-56 md:h-56 rounded-3xl bg-gradient-to-br from-blue-600 to-purple-600 p-1 shadow-2xl shadow-blue-500/30 relative"
          >
            <div className="w-full h-full bg-primary/40 backdrop-blur-sm rounded-[22px] flex flex-col items-center justify-center border border-white/10">
              <Hexagon className="w-20 h-20 text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]" strokeWidth={1.5} />
            </div>
          </motion.div>
        </motion.div>

        {/* 1. Top Left: Uptime */}
        <motion.div
          variants={itemVariants}
          className="absolute z-20 top-[10%] left-[-5%] md:left-[-10%]"
        >
          <motion.div 
            animate={floatTransition(0)}
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl shadow-xl shadow-black/50 hover:shadow-green-500/20 transition-all cursor-auto pointer-events-auto"
          >
            <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center border border-green-500/30">
              <Activity className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Uptime</p>
              <p className="text-lg font-bold text-white">99.9%</p>
            </div>
          </motion.div>
        </motion.div>

        {/* 2. Top Right: Security */}
        <motion.div
          variants={itemVariants}
          className="absolute z-20 top-[20%] right-[-5%] md:right-[-10%]"
        >
          <motion.div 
            animate={floatTransition(1.5)}
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl shadow-xl shadow-black/50 hover:shadow-blue-500/20 transition-all cursor-auto pointer-events-auto"
          >
            <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
              <ShieldCheck className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Security</p>
              <p className="text-lg font-bold text-white">ISO 27001</p>
            </div>
          </motion.div>
        </motion.div>

        {/* 3. Bottom Left: Performance */}
        <motion.div
          variants={itemVariants}
          className="absolute z-20 bottom-[20%] left-[0%] md:left-[-5%]"
        >
          <motion.div 
            animate={floatTransition(0.8)}
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl shadow-xl shadow-black/50 hover:shadow-purple-500/20 transition-all cursor-auto pointer-events-auto"
          >
            <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center border border-purple-500/30">
              <Zap className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Performance</p>
              <p className="text-lg font-bold text-white">Fast</p>
            </div>
          </motion.div>
        </motion.div>

        {/* 4. Bottom Right: Cloud */}
        <motion.div
          variants={itemVariants}
          className="absolute z-20 bottom-[10%] right-[5%] md:right-[-5%]"
        >
          <motion.div 
            animate={floatTransition(2.2)}
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl shadow-xl shadow-black/50 hover:shadow-orange-500/20 transition-all cursor-auto pointer-events-auto"
          >
            <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center border border-orange-500/30">
              <Cloud className="w-5 h-5 text-orange-400" />
            </div>
            <div>
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Cloud</p>
              <p className="text-lg font-bold text-white">Ready</p>
            </div>
          </motion.div>
        </motion.div>

      </motion.div>
    </div>
  );
}