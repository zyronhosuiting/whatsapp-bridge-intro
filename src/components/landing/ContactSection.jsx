import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { MessageCircle, FileText, ListChecks, Clock } from 'lucide-react';

const steps = [
  { icon: FileText, label: '現有系統與 API 文件' },
  { icon: ListChecks, label: '需採集的資料欄位與驗證規則' },
  { icon: Clock, label: '7×24 服務範圍與人工接手策略' },
  { icon: MessageCircle, label: '試點場景與上線時程' },
];

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="contact" className="py-24 lg:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="text-primary font-mono text-sm tracking-wider uppercase mb-4">
              Get Started
            </p>
            <h2 className="font-heading text-4xl lg:text-5xl tracking-tight mb-6">
              聯繫與下一步
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              若您希望為團隊或客戶導入「用 WhatsApp 說話，就能完成原本要在後台做的事」，歡迎與我們討論以下事項：
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid sm:grid-cols-2 gap-4 mb-12"
          >
            {steps.map((step, i) => (
              <div key={i} className="bg-card rounded-xl border border-border p-5 flex items-center gap-4 hover:border-primary/30 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <step.icon className="w-5 h-5 text-primary" />
                </div>
                <span className="text-sm font-medium">{step.label}</span>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center"
          >
            <div className="inline-flex flex-col items-center gap-4 bg-card rounded-3xl border border-primary/20 p-10 shadow-lg shadow-primary/5">
              <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center">
                <MessageCircle className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="font-heading text-2xl">準備好開始了嗎？</h3>
              <p className="text-muted-foreground text-sm max-w-md">
                讓我們幫您把複雜的系統操作，變成一場自然的 WhatsApp 對話。
              </p>
              <a
                href="mailto:contact@example.com"
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-3 text-sm font-medium transition-colors"
              >
                聯繫我們
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}