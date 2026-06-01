import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { X, Check, Monitor, MessageSquare, Clock, RefreshCw } from 'lucide-react';

const comparisons = [
  {
    traditional: '要求客戶登入網頁後台、點選多層選單',
    modern: '客戶直接傳訊息，如同與真人對話',
    iconOld: Monitor,
    iconNew: MessageSquare,
  },
  {
    traditional: '需培訓、適應新介面與流程',
    modern: '零學習成本——WhatsApp 已是日常習慣',
    iconOld: RefreshCw,
    iconNew: Check,
  },
  {
    traditional: '非上班時間無人回應',
    modern: '24/7 智能助理持續服務',
    iconOld: Clock,
    iconNew: Clock,
  },
  {
    traditional: '各系統資料格式不一，人工轉錄',
    modern: '助理依規則採集、驗證、轉換後推送至目標系統',
    iconOld: X,
    iconNew: Check,
  },
];

export default function WhySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="why" className="py-24 lg:py-32 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-20"
        >
          <p className="text-primary font-mono text-sm tracking-wider uppercase mb-4">
            Paradigm Shift
          </p>
          <h2 className="font-heading text-4xl lg:text-5xl tracking-tight mb-6">
            為什麼選擇 WhatsApp 作為入口？
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            最好的資料收集介面，是用戶已經每天在用的那一個。<br />
            用戶不必為了您的服務而「適應」新軟體；<br />
            您的服務主動適應用戶已在使用的生活習慣。
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {comparisons.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative"
            >
              <div className="bg-card rounded-2xl border border-border p-6 lg:p-8 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 h-full">
                {/* Old way */}
                <div className="flex items-start gap-3 mb-5 pb-5 border-b border-border/50">
                  <div className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <X className="w-4 h-4 text-destructive" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-muted-foreground mb-1.5 uppercase tracking-wider">傳統做法</div>
                    <p className="text-muted-foreground text-sm leading-relaxed line-through decoration-destructive/30">{item.traditional}</p>
                  </div>
                </div>
                {/* New way */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-primary mb-1.5 uppercase tracking-wider">本方案</div>
                    <p className="text-foreground text-sm leading-relaxed font-medium">{item.modern}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}