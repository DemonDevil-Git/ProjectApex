import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Activity, Scale, Dumbbell, ArrowUpCircle, Zap, Flame, Target, Shield,
  Swords, Anchor, ShieldCheck, RefreshCw, ChevronUpSquare, BatteryCharging,
  Utensils, AlertTriangle
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('day1');

  const tabs = [
    { id: 'day1', label: 'DAY 1: 上半身A' },
    { id: 'day2', label: 'DAY 2: 下半身A' },
    { id: 'day3', label: 'DAY 3: 恢复有氧' },
    { id: 'day4', label: 'DAY 4: 上半身B' },
    { id: 'day5', label: 'DAY 5: 下半身B' },
    { id: 'day67', label: 'DAY 6-7: 休息' },
  ];

  return (
    <div className="bg-dark-900 font-sans selection:bg-apex-500 selection:text-white pb-20 overflow-hidden">
      {/* Navigation */}
      <nav className="fixed w-full z-50 top-0 bg-dark-900/80 backdrop-blur-md border-b border-dark-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2 text-apex-500">
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }}>
                <Activity className="w-6 h-6" />
              </motion.div>
              <span className="font-display font-bold text-xl tracking-wider text-white">PROJECT<span className="text-apex-500">APEX</span></span>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8 text-sm font-medium tracking-wide">
                <a href="#stats" className="hover:text-apex-500 transition-colors">数据看板</a>
                <a href="#strategy" className="hover:text-apex-500 transition-colors">训练策略</a>
                <a href="#matrix" className="hover:text-apex-500 transition-colors">每周矩阵</a>
                <a href="#nutrition" className="hover:text-apex-500 transition-colors">营养配比</a>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero-bg pt-32 pb-20 px-4 sm:px-6 lg:px-8 min-h-[60vh] flex flex-col justify-center border-b border-dark-700 relative">
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dark-800 border border-dark-700 text-xs font-semibold text-apex-500 tracking-widest uppercase mb-6"
          >
            <motion.span 
              animate={{ opacity: [0.3, 1, 0.3] }} 
              transition={{ duration: 1.5, repeat: Infinity }} 
              className="w-2 h-2 rounded-full bg-apex-500"
            ></motion.span>
            Phase 1: Absolute Strength
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-5xl md:text-7xl font-bold text-white uppercase tracking-tight mb-4 leading-tight"
          >
            超越极限 <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-apex-500 to-amber-300">重塑钢铁之躯</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 max-w-2xl text-lg text-zinc-400 font-light border-l-2 border-apex-500 pl-4"
          >
            目标：极速减脂降重至 70kg 以下，同时实现卧推 100kg、推肩 50kg 及负重引体 20kg 的绝对力量跨越。结合跳绳 HIIT 与硬核 5x5 力量举体系。
          </motion.p>
        </div>
      </header>

      {/* Section 1: Stats Dashboard */}
      <section id="stats" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-3xl font-bold uppercase tracking-wider">数据看板 <span className="text-dark-700 ml-2">/ STATS</span></h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Stat Card 1 */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-dark-800 p-6 rounded-2xl border border-dark-700 hover:border-apex-500/50 transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className="text-zinc-400 text-sm font-medium">体重 (BW)</div>
              <motion.div animate={{ rotate: [-10, 10, -10] }} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}>
                <Scale className="text-apex-500 w-5 h-5 opacity-70 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-display font-bold text-white">75</span><span className="text-zinc-500">kg</span>
            </div>
            <div className="mt-4 pt-4 border-t border-dark-700 flex justify-between text-sm">
              <span className="text-zinc-500">目标</span>
              <span className="text-green-400 font-semibold">&lt; 70 kg</span>
            </div>
          </motion.div>

          {/* Stat Card 2 */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="bg-dark-800 p-6 rounded-2xl border border-dark-700 hover:border-apex-500/50 transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className="text-zinc-400 text-sm font-medium">平板卧推 (Bench)</div>
              <motion.div animate={{ y: [0, -4, 0], rotate: [-5, 5, -5] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}>
                <Dumbbell className="text-apex-500 w-5 h-5 opacity-70 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-display font-bold text-white">80</span><span className="text-zinc-500">kg</span>
            </div>
            <div className="mt-4 pt-4 border-t border-dark-700 flex justify-between text-sm">
              <span className="text-zinc-500">目标 (做组)</span>
              <span className="text-apex-500 font-semibold">100 kg</span>
            </div>
          </motion.div>

          {/* Stat Card 3 */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="bg-dark-800 p-6 rounded-2xl border border-dark-700 hover:border-apex-500/50 transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className="text-zinc-400 text-sm font-medium">引体向上 (Pull-up)</div>
              <motion.div animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}>
                <ArrowUpCircle className="text-apex-500 w-5 h-5 opacity-70 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-display font-bold text-white">自重</span><span className="text-zinc-500"></span>
            </div>
            <div className="mt-4 pt-4 border-t border-dark-700 flex justify-between text-sm">
              <span className="text-zinc-500">目标 (做组)</span>
              <span className="text-apex-500 font-semibold">+ 20 kg</span>
            </div>
          </motion.div>

          {/* Stat Card 4 */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }} className="bg-dark-800 p-6 rounded-2xl border border-dark-700 hover:border-apex-500/50 transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className="text-zinc-400 text-sm font-medium">杠铃推肩 (OHP)</div>
              <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }} transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}>
                <Zap className="text-apex-500 w-5 h-5 opacity-70 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-display font-bold text-white">40</span><span className="text-zinc-500">kg</span>
            </div>
            <div className="mt-4 pt-4 border-t border-dark-700 flex justify-between text-sm">
              <span className="text-zinc-500">目标 (做组)</span>
              <span className="text-apex-500 font-semibold">50 kg</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 2: Strategy */}
      <section id="strategy" className="bg-dark-800 py-16 border-y border-dark-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold uppercase tracking-wider mb-10 text-center">核心训练策略 <span className="text-dark-700 ml-2">/ STRATEGY</span></h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Strategy 1 */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="flex flex-col items-center text-center">
              <motion.div 
                animate={{ boxShadow: ['0 0 10px rgba(245,158,11,0.1)', '0 0 25px rgba(245,158,11,0.4)', '0 0 10px rgba(245,158,11,0.1)'] }} 
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-16 h-16 rounded-full bg-dark-900 border border-apex-500 flex items-center justify-center mb-6"
              >
                <motion.div animate={{ scale: [1, 1.15, 1], rotate: [-5, 5, -5] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                  <Flame className="text-apex-500 w-8 h-8" />
                </motion.div>
              </motion.div>
              <h3 className="text-xl font-bold text-white mb-3">跳绳 HIIT 燃脂</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                以高强度间歇（HIIT）形式进行跳绳。快速跳1分钟，休息30秒。既能高效燃烧脂肪，又能增强小腿爆发力和核心收紧能力。仅在非下肢训练日进行，保护恢复。
              </p>
            </motion.div>
            
            {/* Strategy 2 */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="flex flex-col items-center text-center">
              <motion.div 
                animate={{ boxShadow: ['0 0 10px rgba(245,158,11,0.1)', '0 0 25px rgba(245,158,11,0.4)', '0 0 10px rgba(245,158,11,0.1)'] }} 
                transition={{ repeat: Infinity, duration: 2, delay: 0.3 }}
                className="w-16 h-16 rounded-full bg-dark-900 border border-apex-500 flex items-center justify-center mb-6"
              >
                <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2 }}>
                  <Target className="text-apex-500 w-8 h-8" />
                </motion.div>
              </motion.div>
              <h3 className="text-xl font-bold text-white mb-3">5x5 绝对力量体系</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                打破传统的8-10次肌肥大训练。三大项（卧推、硬拉、推肩）全面切换为 5组 x 5次 的高负荷模式，刺激中枢神经系统，突破重量瓶颈。
              </p>
            </motion.div>

            {/* Strategy 3 */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="flex flex-col items-center text-center">
              <motion.div 
                animate={{ boxShadow: ['0 0 10px rgba(245,158,11,0.1)', '0 0 25px rgba(245,158,11,0.4)', '0 0 10px rgba(245,158,11,0.1)'] }} 
                transition={{ repeat: Infinity, duration: 2, delay: 0.6 }}
                className="w-16 h-16 rounded-full bg-dark-900 border border-apex-500 flex items-center justify-center mb-6"
              >
                <motion.div animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}>
                  <Shield className="text-apex-500 w-8 h-8" />
                </motion.div>
              </motion.div>
              <h3 className="text-xl font-bold text-white mb-3">360° 核心装甲</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                核心不仅仅是腹肌。每次力量训练后加入15分钟核心特训：健腹轮抗伸展、罗马椅强化后腰竖脊肌、农夫行走强化抗侧屈，打造推举的坚实基石。
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 3: Training Matrix */}
      <section id="matrix" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-display text-3xl font-bold uppercase tracking-wider mb-8">每周训练矩阵 <span className="text-dark-700 ml-2">/ MATRIX</span></h2>
        
        <div className="flex space-x-2 overflow-x-auto hide-scrollbar mb-8 pb-2">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap px-6 py-3 rounded-xl font-bold text-sm transition-all ${
                activeTab === tab.id
                  ? 'bg-apex-500 text-black'
                  : 'bg-dark-800 text-zinc-400 hover:bg-dark-700 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="bg-dark-800 border border-dark-700 rounded-2xl p-6 lg:p-8 min-h-[400px] overflow-hidden">
          <AnimatePresence mode="wait">
            {activeTab === 'day1' && (
              <motion.div 
                key="day1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-dark-900 rounded-lg border border-dark-700 text-apex-500">
                    <motion.div animate={{ rotate: [0, 15, 0, -15, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
                      <Swords />
                    </motion.div>
                  </div>
                  <h3 className="text-2xl font-bold text-white">上半身A (主攻卧推) + 短间歇跳绳</h3>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start gap-4 p-4 rounded-xl bg-dark-900/50 hover:bg-dark-700 transition-colors">
                    <span className="w-10 h-10 rounded-full bg-apex-500/10 text-apex-500 font-bold flex items-center justify-center shrink-0">1</span>
                    <div>
                      <h4 className="font-bold text-white text-lg">平板杠铃卧推</h4>
                      <p className="text-zinc-400 text-sm mt-1">5组 x 5次 | 目标起步重量：85kg。做到满 5x5 后下周加 2.5kg。</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 p-4 rounded-xl bg-dark-900/50 hover:bg-dark-700 transition-colors">
                    <span className="w-10 h-10 rounded-full bg-dark-700 text-zinc-400 font-bold flex items-center justify-center shrink-0">2</span>
                    <div>
                      <h4 className="font-bold text-white text-lg">自重引体向上</h4>
                      <p className="text-zinc-400 text-sm mt-1">3组 x 8-10次 | 宽距或对握，控制离心，感受背部发力不借力。</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 p-4 rounded-xl bg-dark-900/50 hover:bg-dark-700 transition-colors">
                    <span className="w-10 h-10 rounded-full bg-dark-700 text-zinc-400 font-bold flex items-center justify-center shrink-0">3</span>
                    <div>
                      <h4 className="font-bold text-white text-lg">哑铃上斜卧推 + 坐姿划船</h4>
                      <p className="text-zinc-400 text-sm mt-1">各 3-4组 x 8-10次 | 强化上胸、三角肌前束与中背部支撑。</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 p-4 rounded-xl border border-apex-500/30 bg-apex-500/5 transition-colors mt-6">
                    <span className="w-10 h-10 rounded-full bg-apex-500/20 text-apex-500 font-bold flex items-center justify-center shrink-0">
                      <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                        <Flame className="w-5 h-5" />
                      </motion.div>
                    </span>
                    <div>
                      <h4 className="font-bold text-apex-500 text-lg">核心与燃脂收尾</h4>
                      <p className="text-zinc-300 text-sm mt-1">
                        <strong>核心：</strong>健腹轮 3组 + 罗马椅挺身 3组。<br />
                        <strong>跳绳 (模式A)：</strong>15分钟间歇跳 (快跳1分钟，休息30秒)。
                      </p>
                    </div>
                  </li>
                </ul>
              </motion.div>
            )}

            {activeTab === 'day2' && (
              <motion.div 
                key="day2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-dark-900 rounded-lg border border-dark-700 text-apex-500">
                    <motion.div animate={{ y: [0, 3, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
                      <Anchor />
                    </motion.div>
                  </div>
                  <h3 className="text-2xl font-bold text-white">下半身A (主攻深蹲) - 保护下肢无跳绳</h3>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start gap-4 p-4 rounded-xl bg-dark-900/50 hover:bg-dark-700 transition-colors">
                    <span className="w-10 h-10 rounded-full bg-apex-500/10 text-apex-500 font-bold flex items-center justify-center shrink-0">1</span>
                    <div>
                      <h4 className="font-bold text-white text-lg">杠铃深蹲</h4>
                      <p className="text-zinc-400 text-sm mt-1">4组 x 5-8次 | 保持在 RPE 8 的强度，不做到力竭，为上肢和跳绳保留中枢神经精力。</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 p-4 rounded-xl bg-dark-900/50 hover:bg-dark-700 transition-colors">
                    <span className="w-10 h-10 rounded-full bg-dark-700 text-zinc-400 font-bold flex items-center justify-center shrink-0">2</span>
                    <div>
                      <h4 className="font-bold text-white text-lg">罗马尼亚硬拉 (RDL)</h4>
                      <p className="text-zinc-400 text-sm mt-1">4组 x 8-10次 | 极度强化腰背、腘绳肌，打造核心后侧防线。</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 p-4 rounded-xl bg-dark-900/50 hover:bg-dark-700 transition-colors">
                    <span className="w-10 h-10 rounded-full bg-dark-700 text-zinc-400 font-bold flex items-center justify-center shrink-0">3</span>
                    <div>
                      <h4 className="font-bold text-white text-lg">保加利亚分腿蹲</h4>
                      <p className="text-zinc-400 text-sm mt-1">3组 x 每侧 10次 | 强化单边稳定性，改善左右不平衡。</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 p-4 rounded-xl border border-dark-600 bg-dark-900/80 transition-colors mt-6">
                    <span className="w-10 h-10 rounded-full bg-dark-700 text-white font-bold flex items-center justify-center shrink-0">
                      <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2 }}>
                        <ShieldCheck className="w-5 h-5" />
                      </motion.div>
                    </span>
                    <div>
                      <h4 className="font-bold text-white text-lg">深层核心稳定</h4>
                      <p className="text-zinc-400 text-sm mt-1">
                        绳索抗旋转推举 (Pallof Press) 3组 + 负重平板支撑 (背部放10-15kg杠铃片) 3组 x 45秒。
                      </p>
                    </div>
                  </li>
                </ul>
              </motion.div>
            )}

            {activeTab === 'day3' && (
              <motion.div 
                key="day3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <div className="w-20 h-20 rounded-full bg-dark-900 border border-apex-500 flex items-center justify-center mb-6 text-apex-500">
                    <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 4, ease: "linear" }}>
                      <RefreshCw className="w-10 h-10" />
                    </motion.div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">积极恢复与有氧日</h3>
                  <p className="text-zinc-400 max-w-md mx-auto mb-6">力量增长发生在休息期间。今天不碰杠铃，专注于血液循环和关节养护。</p>
                  
                  <div className="bg-dark-900 p-6 rounded-xl border border-dark-700 text-left w-full max-w-lg">
                    <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                      <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                        <Activity className="text-apex-500 w-5 h-5" />
                      </motion.div> 
                      训练内容：
                    </h4>
                    <ul className="space-y-3 text-sm text-zinc-400">
                      <li className="flex items-start gap-2"><span className="text-apex-500">•</span> 跳绳 (模式B)：20分钟中等配速节奏跳 (跳5分，休1分 x4)。</li>
                      <li className="flex items-start gap-2"><span className="text-apex-500">•</span> 筋膜放松：使用泡沫轴深度滚压小腿肚、腘绳肌和中背部。</li>
                      <li className="flex items-start gap-2"><span className="text-apex-500">•</span> 静态拉伸：胸大肌、背阔肌、髋屈肌针对性拉伸。</li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'day4' && (
              <motion.div 
                key="day4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-dark-900 rounded-lg border border-dark-700 text-apex-500">
                    <motion.div animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
                      <ChevronUpSquare />
                    </motion.div>
                  </div>
                  <h3 className="text-2xl font-bold text-white">上半身B (主攻推肩与负重引体)</h3>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start gap-4 p-4 rounded-xl bg-dark-900/50 hover:bg-dark-700 transition-colors">
                    <span className="w-10 h-10 rounded-full bg-apex-500/10 text-apex-500 font-bold flex items-center justify-center shrink-0">1</span>
                    <div>
                      <h4 className="font-bold text-white text-lg">杠铃站姿推肩 (OHP)</h4>
                      <p className="text-zinc-400 text-sm mt-1">5组 x 5次 | 目标起步：42.5kg。收紧臀部和腹部，禁止过度塌腰借力。</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 p-4 rounded-xl bg-dark-900/50 hover:bg-dark-700 transition-colors">
                    <span className="w-10 h-10 rounded-full bg-dark-700 text-zinc-400 font-bold flex items-center justify-center shrink-0">2</span>
                    <div>
                      <h4 className="font-bold text-white text-lg">负重引体向上</h4>
                      <p className="text-zinc-400 text-sm mt-1">5组 x 5次 | 目标起步挂重：5kg-7.5kg。使用腰带挂重，保证下巴过杠，全程控制。</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 p-4 rounded-xl bg-dark-900/50 hover:bg-dark-700 transition-colors">
                    <span className="w-10 h-10 rounded-full bg-dark-700 text-zinc-400 font-bold flex items-center justify-center shrink-0">3</span>
                    <div>
                      <h4 className="font-bold text-white text-lg">窄距卧推 / 绳索面拉</h4>
                      <p className="text-zinc-400 text-sm mt-1">窄推 3组x8-10次 强化三头肌卧推锁定；面拉 3组x15次 保护肩袖。</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 p-4 rounded-xl border border-apex-500/30 bg-apex-500/5 transition-colors mt-6">
                    <span className="w-10 h-10 rounded-full bg-apex-500/20 text-apex-500 font-bold flex items-center justify-center shrink-0">
                      <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                        <Flame className="w-5 h-5" />
                      </motion.div>
                    </span>
                    <div>
                      <h4 className="font-bold text-apex-500 text-lg">核心与燃脂收尾</h4>
                      <p className="text-zinc-300 text-sm mt-1">
                        <strong>核心：</strong>悬垂举腿 3组 x 做到力竭。<br />
                        <strong>跳绳 (模式A)：</strong>15分钟间歇跳 (快跳1分钟，休息30秒)。
                      </p>
                    </div>
                  </li>
                </ul>
              </motion.div>
            )}

            {activeTab === 'day5' && (
              <motion.div 
                key="day5"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-dark-900 rounded-lg border border-dark-700 text-apex-500">
                    <motion.div animate={{ rotate: [-15, 15, -15] }} transition={{ repeat: Infinity, duration: 2 }}>
                      <Dumbbell />
                    </motion.div>
                  </div>
                  <h3 className="text-2xl font-bold text-white">下半身B (主攻硬拉) - 强化全身静力</h3>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start gap-4 p-4 rounded-xl bg-dark-900/50 hover:bg-dark-700 transition-colors">
                    <span className="w-10 h-10 rounded-full bg-apex-500/10 text-apex-500 font-bold flex items-center justify-center shrink-0">1</span>
                    <div>
                      <h4 className="font-bold text-white text-lg">传统硬拉 / 相扑硬拉</h4>
                      <p className="text-zinc-400 text-sm mt-1">5组 x 5次 | 真正考验并提升整体核心、握力及后腰力量的王牌动作。</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 p-4 rounded-xl bg-dark-900/50 hover:bg-dark-700 transition-colors">
                    <span className="w-10 h-10 rounded-full bg-dark-700 text-zinc-400 font-bold flex items-center justify-center shrink-0">2</span>
                    <div>
                      <h4 className="font-bold text-white text-lg">腿举 (Leg Press)</h4>
                      <p className="text-zinc-400 text-sm mt-1">3组 x 10-12次 | 在硬拉耗尽核心后，安全地榨干股四头肌。</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 p-4 rounded-xl bg-dark-900/50 hover:bg-dark-700 transition-colors">
                    <span className="w-10 h-10 rounded-full bg-dark-700 text-zinc-400 font-bold flex items-center justify-center shrink-0">3</span>
                    <div>
                      <h4 className="font-bold text-white text-lg">哑铃农夫行走</h4>
                      <p className="text-zinc-400 text-sm mt-1">3组 x 30米 | 提极重哑铃行走，挑战核心抗侧屈、全身稳定性与前臂抓握力。</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 p-4 rounded-xl border border-dark-600 bg-dark-900/80 transition-colors mt-6">
                    <span className="w-10 h-10 rounded-full bg-dark-700 text-white font-bold flex items-center justify-center shrink-0">
                      <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2 }}>
                        <ShieldCheck className="w-5 h-5" />
                      </motion.div>
                    </span>
                    <div>
                      <h4 className="font-bold text-white text-lg">下背部泵血</h4>
                      <p className="text-zinc-400 text-sm mt-1">
                        罗马椅挺身 3组 x 15次 (自重即可，重点挤压收缩背部肌肉，促充血恢复)。
                      </p>
                    </div>
                  </li>
                </ul>
              </motion.div>
            )}

            {activeTab === 'day67' && (
              <motion.div 
                key="day67"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <div className="w-20 h-20 rounded-full bg-dark-900 border border-dark-700 flex items-center justify-center mb-6 text-zinc-500">
                    <motion.div animate={{ opacity: [0.3, 1, 0.3], scale: [0.95, 1.05, 0.95] }} transition={{ repeat: Infinity, duration: 2 }}>
                      <BatteryCharging className="w-10 h-10" />
                    </motion.div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">周末：绝对休息日</h3>
                  <p className="text-zinc-400 max-w-md mx-auto mb-6">经过一周的高强度5x5训练和HIIT，你的中枢神经系统需要彻底断电重启。</p>
                  
                  <div className="inline-block bg-dark-900 px-6 py-4 rounded-xl border border-dark-700 text-sm text-zinc-400">
                    可进行低强度休闲活动（如散步30分钟），<br /><strong className="text-white">严格禁止</strong>进行任何杠铃训练或高心率冲刺。
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Section 4: Nutrition */}
      <section id="nutrition" className="bg-dark-800 py-16 border-t border-dark-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold uppercase tracking-wider mb-10">营养配比引擎 <span className="text-dark-700 ml-2">/ FUEL</span></h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="mb-8">
                <div className="text-zinc-400 text-sm mb-1 uppercase tracking-widest font-bold">目标日摄入 (TDEE: ~2550)</div>
                <div className="text-5xl font-display font-bold text-white">2100 <span className="text-xl text-apex-500 uppercase tracking-normal">Kcal</span></div>
                <p className="text-sm text-zinc-500 mt-2">每月预期减重速度：1.5kg - 2.0kg。保证热量缺口的同时，为力量突破提供弹药。</p>
              </div>

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-white font-bold flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-red-500"></div> 蛋白质 (Protein)</span>
                    <span className="text-zinc-400">160g / 30%</span>
                  </div>
                  <div className="h-2 w-full bg-dark-900 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }} 
                      whileInView={{ width: '30%' }} 
                      viewport={{ once: true }} 
                      transition={{ duration: 1.5, ease: "easeOut" }} 
                      className="h-full bg-red-500 rounded-full"
                    ></motion.div>
                  </div>
                  <p className="text-xs text-zinc-500 mt-1">鸡胸肉、瘦牛肉、鸡蛋清、乳清蛋白粉。</p>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-white font-bold flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-apex-500"></div> 碳水化合物 (Carbs)</span>
                    <span className="text-zinc-400">220g / 42%</span>
                  </div>
                  <div className="h-2 w-full bg-dark-900 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }} 
                      whileInView={{ width: '42%' }} 
                      viewport={{ once: true }} 
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }} 
                      className="h-full bg-apex-500 rounded-full"
                    ></motion.div>
                  </div>
                  <p className="text-xs text-zinc-500 mt-1">燕麦、糙米、红薯。<strong>核心策略：60%碳水集中在训练前后一餐。</strong></p>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-white font-bold flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-yellow-500"></div> 脂肪 (Fats)</span>
                    <span className="text-zinc-400">65g / 28%</span>
                  </div>
                  <div className="h-2 w-full bg-dark-900 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }} 
                      whileInView={{ width: '28%' }} 
                      viewport={{ once: true }} 
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.4 }} 
                      className="h-full bg-yellow-500 rounded-full"
                    ></motion.div>
                  </div>
                  <p className="text-xs text-zinc-500 mt-1">维持睾酮水平：蛋黄、坚果、牛油果、橄榄油。</p>
                </div>
              </div>
            </div>

            <div className="bg-dark-900 p-8 rounded-2xl border border-dark-700 relative overflow-hidden">
              <motion.div 
                animate={{ rotate: 360 }} 
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                className="absolute -right-10 -top-10 opacity-5"
              >
                <Utensils className="w-64 h-64" />
              </motion.div>
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2 relative z-10">
                <motion.div animate={{ opacity: [0.4, 1, 0.4], scale: [0.95, 1.05, 0.95] }} transition={{ duration: 2, repeat: Infinity }}>
                  <AlertTriangle className="text-apex-500" />
                </motion.div>
                阶段检查协议
              </h3>
              <ul className="space-y-4 text-sm text-zinc-400 relative z-10 leading-relaxed">
                <li className="pl-4 border-l-2 border-dark-600">
                  <strong className="text-white block mb-1">力量停滞预警：</strong>
                  如果连续两次训练卧推重量无法提升甚至掉次，说明热量缺口过大或神经疲劳。对应策略：训练日增加 40g 碳水 (150 kcal)。
                </li>
                <li className="pl-4 border-l-2 border-dark-600">
                  <strong className="text-white block mb-1">体重停滞预警：</strong>
                  如果体重连续两周完全不降。对应策略：从非训练日的碳水总量中扣除 100 kcal，或将休息日的跳绳时间增加 10 分钟。
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark-900 border-t border-dark-700 py-10 text-center">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-display font-bold text-2xl tracking-widest text-dark-700 mb-2">DISCIPLINE EQUALS FREEDOM</h2>
          <p className="text-xs text-zinc-600">Generated for APEX Protocol • Personal Fitness Dashboard</p>
        </div>
      </footer>
    </div>
  );
}
