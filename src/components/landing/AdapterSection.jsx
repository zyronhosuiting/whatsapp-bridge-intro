import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { MessageCircle, ArrowRight, Database, Cpu, QrCode } from 'lucide-react';

const clients = [
  {
    name: '陳先生',
    message: '想申請 500 萬工程融資，公司統編 12345678',
    output: `{ "type": "貸款申請",\n  "company_id": "12345678",\n  "amount": 5000000,\n  "status": "待審核" }`,
    color: 'bg-blue-500',
  },
  {
    name: '林小姐',
    message: 'LN-4021 這筆款項什麼時候入帳？',
    output: `{ "type": "還款查詢",\n  "case_id": "LN-4021",\n  "action": "lookup_repayment",\n  "status": "處理中" }`,
    color: 'bg-primary',
  },
  {
    name: '張先生',
    message: '違約了會有什麼賠償條款？',
    output: `{ "type": "合約問答",\n  "topic": "違約賠償",\n  "action": "knowledge_query",\n  "status": "已回覆" }`,
    color: 'bg-purple-500',
  },
];

export default function AdapterSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-24 lg:py-32 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-mono text-sm tracking-wider uppercase mb-4">
            Data Translation Layer
          </p>
          <h2 className="font-heading text-4xl lg:text-5xl tracking-tight mb-6">
            資料轉譯層
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            三位客戶，三種需求，同時傳訊——系統各自理解、分類，輸出對應的結構化資料，直送後端系統。
          </p>
        </motion.div>

        {/* Main flow: Clients → Phone → Engine → Outputs */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-4 max-w-6xl mx-auto overflow-x-auto">

          {/* Left: 3 client bubbles */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-3 w-full lg:w-64 lg:flex-shrink-0"
          >
            {clients.map((c, i) => (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
                className="bg-card rounded-2xl border border-border p-4"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-6 h-6 rounded-full ${c.color} flex items-center justify-center`}>
                    <span className="text-white text-[10px] font-bold">{c.name[0]}</span>
                  </div>
                  <span className="text-xs font-medium text-foreground">{c.name}</span>
                  <MessageCircle className="w-3 h-3 text-muted-foreground ml-auto" />
                </div>
                <div className={`${c.color} text-white rounded-xl rounded-tl-md px-3 py-2 text-xs leading-relaxed`}>
                  {c.message}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Arrow */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
            className="hidden lg:flex flex-col items-center gap-1"
          >
            <div className="h-px w-12 bg-gradient-to-r from-border to-primary/50" />
            <ArrowRight className="w-4 h-4 text-primary" />
          </motion.div>

          {/* Center: Phone with QR */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col items-center gap-4 flex-shrink-0"
          >
            {/* Phone mockup */}
            <div className="relative w-36 bg-card border-2 border-border rounded-[2rem] p-3 shadow-xl shadow-primary/10">
              <div className="w-8 h-1.5 bg-border rounded-full mx-auto mb-3" />
              <div className="bg-muted/50 rounded-xl p-3 flex flex-col items-center gap-2">
                <QrCode className="w-10 h-10 text-primary" />
                <span className="text-[9px] font-mono text-muted-foreground text-center">掃描 QR 綁定</span>
                <div className="w-full h-px bg-border" />
                <div className="space-y-1 w-full">
                  {['●●●', '●●●●', '●●'].map((dots, i) => (
                    <div key={i} className="flex items-center gap-1">
                      <div className={`w-2 h-2 rounded-full ${clients[i]?.color || 'bg-muted'}`} />
                      <span className="text-[8px] text-muted-foreground font-mono">{dots}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="w-6 h-6 bg-border rounded-full mx-auto mt-3" />
            </div>

            {/* AI Engine badge */}
            <div className="flex flex-col items-center gap-1">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center relative">
                <Cpu className="w-7 h-7 text-primary" />
                <motion.div
                  animate={{ scale: [1, 1.4, 1], opacity: [0.2, 0.5, 0.2] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 rounded-2xl bg-primary/10"
                />
              </div>
              <span className="font-mono text-[10px] text-primary">AI 理解 · 分類 · 轉換</span>
            </div>
          </motion.div>

          {/* Arrow */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6 }}
            className="hidden lg:flex items-center gap-1"
          >
            <div className="h-px w-12 bg-gradient-to-r from-primary/50 to-border" />
            <ArrowRight className="w-4 h-4 text-primary" />
          </motion.div>

          {/* Right: 3 structured outputs */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col gap-3 w-full lg:w-72 lg:flex-shrink-0"
          >
            {clients.map((c, i) => (
              <motion.div
                key={c.name + '-out'}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + i * 0.15 }}
                className="bg-card rounded-2xl border border-primary/20 p-4 shadow-sm shadow-primary/5"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Database className="w-3.5 h-3.5 text-primary" />
                  <span className="font-mono text-[10px] text-primary uppercase tracking-wider">結構化輸出</span>
                  <div className={`w-2 h-2 rounded-full ${c.color} ml-auto`} />
                </div>
                <pre className="font-mono text-[10px] leading-relaxed text-foreground bg-muted/50 rounded-lg p-3 overflow-x-auto whitespace-pre-wrap">
                  {c.output}
                </pre>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bailey explanation note */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="mt-14 max-w-3xl mx-auto bg-primary/5 border border-primary/20 rounded-2xl p-6 lg:p-8"
        >
          <p className="font-mono text-xs text-primary uppercase tracking-widest mb-3">關於 Bailey</p>
          <h3 className="font-heading text-2xl mb-3">這套系統的核心橋接引擎</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Bailey 是驅動整個 WhatsApp 連接橋的底層引擎——負責維持 WhatsApp 的持久連線、解析每一則傳入訊息、
            管理多用戶並發對話，並將原始對話資料交由 AI 層處理後，輸出結構化資料推送至目標業務系統。
            它不對終端用戶可見，卻是整個方案得以穩定運作的關鍵基礎。
          </p>
        </motion.div>
      </div>
    </section>
  );
}