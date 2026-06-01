import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Brain,
  ArrowLeftRight,
  Shield,
  BarChart3,
  Settings,
} from 'lucide-react';

const capabilities = [
  {
    icon: Brain,
    title: '智能對話與自動回覆',
    description: '支援 OpenAI、Claude、Gemini 等大型語言模型，具備對話記憶與品牌語氣設定。模擬真人打字節奏，自然互動。',
    tag: 'AI Engine',
    image: '/images/capability-1.png',
  },
  {
    icon: ArrowLeftRight,
    title: '溝通通道與系統轉接',
    description: '在 WhatsApp 中逐步引導用戶提供必要資訊，自動校驗整理為結構化資料，推送至 CRM、工單或第三方服務。',
    tag: 'Adapter',
    image: '/images/capability-2.png',
  },
  {
    icon: Shield,
    title: '全天候服務與即時查詢',
    description: '常駐伺服器 24/7 運行，處理 FAQ、政策說明、即時訂單查詢。需真人介入時自動暫停 AI，無縫接手。',
    tag: 'Always On',
    image: '/images/capability-3.png',
  },
  {
    icon: BarChart3,
    title: '行為數據與風險洞察',
    description: '追蹤每位用戶的問題頻率、回應積極度與資料更新規律，自動建立互動輪廓——協助判斷用戶的可信度與合作潛力，讓決策有數據依據。',
    tag: 'Analytics',
    image: '/images/capability-4.png',
  },
  {
    icon: Settings,
    title: '營運管理後台',
    description: 'QR Code 快速綁定、即時日誌監控、單一聊天開關 AI、調整模型與提示詞。內部團隊專用，終端客戶無需接觸。',
    tag: 'Dashboard',
    image: '/images/capability-5.png',
  },
];

export default function CapabilitiesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="capabilities" className="py-24 lg:py-32 bg-muted/30" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-20"
        >
          <p className="text-primary font-mono text-sm tracking-wider uppercase mb-4">
            System Capabilities
          </p>
          <h2 className="font-heading text-4xl lg:text-5xl tracking-tight mb-6">
            系統能做什麼？
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            不只是聊天機器人，而是完整的溝通轉接與營運管理平台。
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group ${i === 4 ? 'md:col-span-2 lg:col-span-1' : ''}`}
            >
              <div className="bg-card rounded-2xl border border-border h-full hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 relative overflow-hidden flex flex-col">
                {/* Image */}
                <div className="h-40 overflow-hidden bg-muted/40">
                  <img src={cap.image} alt={cap.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>

                <div className="p-8 flex flex-col flex-1 relative">
                  {/* Tag */}
                  <span className="font-mono text-[10px] text-primary tracking-widest uppercase absolute top-6 right-6">
                    {cap.tag}
                  </span>

                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/15 transition-colors">
                    <cap.icon className="w-5 h-5 text-primary" />
                  </div>

                  <h3 className="font-heading text-xl mb-3">{cap.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{cap.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}