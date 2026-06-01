import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { X, Check } from 'lucide-react';

const differences = [
  { basic: '只能照腳本或 FAQ 回覆', platform: '可理解自由文本並動態追問補齊資料' },
  { basic: '對話結束即消失', platform: '對話持久化，支援分析與知識沉澱' },
  { basic: '與後台系統脫節', platform: '作為 Adapter，對接既有管理與第三方服務' },
  { basic: '需用戶配合新介面', platform: '用戶零遷移——留在 WhatsApp 即可' },
];

export default function DifferenceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-24 lg:py-32 bg-muted/30" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-mono text-sm tracking-wider uppercase mb-4">
            Beyond Chatbots
          </p>
          <h2 className="font-heading text-4xl lg:text-5xl tracking-tight mb-6">
            與「單純聊天機器人」的差異
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="hidden sm:grid grid-cols-2 gap-4 mb-4 px-4">
            <div className="text-sm font-mono text-muted-foreground uppercase tracking-wider text-center">
              單純聊天機器人
            </div>
            <div className="text-sm font-mono text-primary uppercase tracking-wider text-center">
              本平台
            </div>
          </div>

          {/* Rows */}
          <div className="space-y-3">
            {differences.map((diff, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3"
              >
                {/* Basic */}
                <div className="bg-card rounded-xl border border-border p-5 flex items-start gap-3 opacity-60">
                  <div className="w-6 h-6 rounded-md bg-destructive/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <X className="w-3.5 h-3.5 text-destructive" />
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{diff.basic}</p>
                </div>
                {/* Platform */}
                <div className="bg-card rounded-xl border border-primary/20 p-5 flex items-start gap-3 shadow-sm shadow-primary/5">
                  <div className="w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <p className="text-sm text-foreground leading-relaxed font-medium">{diff.platform}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}