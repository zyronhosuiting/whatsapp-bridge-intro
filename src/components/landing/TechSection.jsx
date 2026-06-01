import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Wifi, Brain, Database, Cloud, Shield, Layers } from 'lucide-react';

const techItems = [
  { icon: Wifi, label: 'WhatsApp 連線', value: '基於 Baileys 多裝置協議，QR 掃描綁定' },
  { icon: Brain, label: 'AI 引擎', value: 'OpenAI / Anthropic / Google，或自建 Agent' },
  { icon: Database, label: '資料儲存', value: 'PostgreSQL — 對話、設定、日誌' },
  { icon: Cloud, label: '部署', value: '雲端常駐，24/7 無需本機開機' },
  { icon: Shield, label: '安全機制', value: '速率限制、模擬打字、黑白名單、密碼保護' },
  { icon: Layers, label: '訊息合併', value: '多則訊息智能合併，避免碎片化回覆' },
];

export default function TechSection({ dashboardImage }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="tech" className="py-24 lg:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-20"
        >
          <p className="text-primary font-mono text-sm tracking-wider uppercase mb-4">
            Technical Specifications
          </p>
          <h2 className="font-heading text-4xl lg:text-5xl tracking-tight mb-6">
            技術特點
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Tech grid */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {techItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  className="bg-card rounded-xl border border-border p-5 hover:border-primary/30 transition-all duration-300"
                >
                  <item.icon className="w-5 h-5 text-primary mb-3" />
                  <div className="font-medium text-sm mb-1">{item.label}</div>
                  <div className="text-xs text-muted-foreground leading-relaxed">{item.value}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Dashboard preview */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="relative">
              <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-2xl shadow-primary/5">
                <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border bg-muted/30">
                  <div className="w-3 h-3 rounded-full bg-destructive/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
                  <div className="w-3 h-3 rounded-full bg-primary/60" />
                  <span className="ml-3 text-xs text-muted-foreground font-mono">管理後台 — 營運儀表板</span>
                </div>
                <img
                  src={dashboardImage}
                  alt="Operations dashboard preview"
                  className="w-full opacity-90"
                />
              </div>

              {/* Floating status */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 1 }}
                className="absolute -bottom-4 left-2 lg:-left-4 bg-card rounded-xl border border-primary/20 shadow-lg px-4 py-3"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-xs font-medium">連線狀態：活躍</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}