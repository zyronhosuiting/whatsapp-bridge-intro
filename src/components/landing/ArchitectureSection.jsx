import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { MessageCircle, Cpu, Database, Globe, ArrowDown } from 'lucide-react';

export default function ArchitectureSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="architecture" className="py-24 lg:py-32 bg-muted/30" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-20"
        >
          <p className="text-primary font-mono text-sm tracking-wider uppercase mb-4">
            System Architecture
          </p>
          <h2 className="font-heading text-4xl lg:text-5xl tracking-tight mb-6">
            運作方式
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            用戶以日常方式傳送訊息，系統在背後完成一切複雜的整合工作。
          </p>
        </motion.div>

        {/* Architecture diagram */}
        <div className="max-w-4xl mx-auto">
          {/* Top: User */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="flex justify-center mb-6"
          >
            <div className="bg-card rounded-2xl border border-border px-8 py-5 flex items-center gap-4 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="font-heading text-lg">終端用戶</div>
                <div className="text-sm text-muted-foreground">WhatsApp · 熟悉介面</div>
              </div>
            </div>
          </motion.div>

          {/* Connector line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.4 }}
            className="flex justify-center mb-6 origin-top"
          >
            <div className="flex flex-col items-center gap-1">
              <div className="w-px h-12 bg-gradient-to-b from-primary/50 to-primary" />
              <ArrowDown className="w-4 h-4 text-primary" />
            </div>
          </motion.div>

          {/* Middle: Core System */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.5 }}
            className="mb-6"
          >
            <div className="bg-card rounded-3xl border-2 border-primary/20 p-5 lg:p-10 shadow-xl shadow-primary/5 relative overflow-hidden">
              <motion.div
                animate={{ opacity: [0.05, 0.1, 0.05] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent"
              />
              <div className="relative z-10">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-mono text-xs mb-3">
                    <Cpu className="w-3.5 h-3.5" />
                    CORE BRIDGE
                  </div>
                  <h3 className="font-heading text-2xl">本系統（橋接層）</h3>
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  {[
                    { label: '收發訊息', desc: 'Baileys 多裝置協議' },
                    { label: 'AI 理解與回覆', desc: 'LLM + 對話記憶' },
                    { label: '資料整理轉換', desc: '結構化 JSON 輸出' },
                  ].map((item) => (
                    <div key={item.label} className="bg-background/60 rounded-xl p-4 text-center border border-border/50">
                      <div className="font-medium text-sm mb-1">{item.label}</div>
                      <div className="text-xs text-muted-foreground">{item.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Connector lines to bottom */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ delay: 0.7, duration: 0.4 }}
            className="flex justify-center mb-6 origin-top"
          >
            <div className="flex flex-col items-center gap-1">
              <div className="w-px h-12 bg-gradient-to-b from-primary to-primary/50" />
              <ArrowDown className="w-4 h-4 text-primary" />
            </div>
          </motion.div>

          {/* Bottom: External Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8 }}
          >
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { icon: Cpu, title: 'LLM 引擎', desc: '工作流與知識庫', color: 'bg-primary/10' },
                { icon: Globe, title: 'REST API', desc: '第三方服務', color: 'bg-primary/10' },
                { icon: Database, title: 'PostgreSQL', desc: '訊息與紀錄', color: 'bg-primary/10' },
              ].map((service) => (
                <div key={service.title} className="bg-card rounded-2xl border border-border p-6 text-center hover:border-primary/30 transition-all duration-300">
                  <div className={`w-12 h-12 rounded-xl ${service.color} flex items-center justify-center mx-auto mb-4`}>
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="font-heading text-lg mb-1">{service.title}</div>
                  <div className="text-sm text-muted-foreground">{service.desc}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
          className="mt-16 max-w-3xl mx-auto"
        >
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
            {[
              '用戶傳送訊息',
              '系統決定 AI 回覆',
              'AI 理解意圖',
              '回覆 + 資料寫入',
              '儀表板即時監控',
            ].map((step, i) => (
              <div key={i} className="flex sm:flex-col items-center gap-3 sm:text-center sm:justify-center">
                <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                  <span className="font-mono text-xs text-primary font-bold">{i + 1}</span>
                </div>
                <p className="text-xs text-muted-foreground leading-snug">{step}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}