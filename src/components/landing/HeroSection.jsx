import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Blueprint grid background */}
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: 'linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)',
        backgroundSize: '80px 80px'
      }} />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-medium mb-8">
              <Zap className="w-3.5 h-3.5" />
              溝通通道與資料轉接層
            </div>

            <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight mb-6">
              用 WhatsApp
              <br />
              <span className="text-primary">取代</span>複雜後台介面
            </h1>

            <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-lg mb-10">
              用客戶最熟悉的 WhatsApp，取代複雜的網頁後台與新系統學習成本。客戶用對話輸入原始資料，系統自動轉換成結構化格式，直接對接業務系統——告別複雜 UI，告別學習成本。
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#capabilities">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 h-12 text-base gap-2">
                  了解更多
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </a>
            </div>

            {/* Stats */}
            <div className="flex gap-10 mt-12 pt-8 border-t border-border/50">
              {[
                { value: '24/7', label: '全天候服務' },
                { value: '0', label: '學習成本' },
                { value: '∞', label: '系統可擴展' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-heading text-3xl text-primary">{stat.value}</div>
                  <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Chat mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative bg-card rounded-3xl border border-border shadow-2xl shadow-primary/5 p-6 max-w-sm mx-auto lg:ml-auto">
              {/* Phone header */}
              <div className="flex items-center gap-3 pb-4 border-b border-border/50 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-medium text-sm">智能助理</div>
                  <div className="text-xs text-primary">在線中</div>
                </div>
              </div>

              {/* Chat messages */}
              <div className="space-y-3">
                <ChatBubble side="right" delay={0.4}>
                  我們公司想申請建築工程貸款，金額大概 500 萬
                </ChatBubble>
                <ChatBubble side="left" delay={0.8}>
                  收到！請問貴公司的統一編號與負責人姓名？
                </ChatBubble>
                <ChatBubble side="right" delay={1.2}>
                  12345678，陳大明
                </ChatBubble>
                <ChatBubble side="left" delay={1.6}>
                  已建立申請案 #LN-4021，初步審核將於 2 個工作天內完成，結果會直接通知您 ✓
                </ChatBubble>
              </div>

              {/* Typing indicator */}
              <div className="mt-4 pt-3 border-t border-border/30">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/40 animate-pulse" />
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/40 animate-pulse" style={{ animationDelay: '0.2s' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/40 animate-pulse" style={{ animationDelay: '0.4s' }} />
                  </div>
                  資料已同步至貸款核心系統
                </div>
              </div>
            </div>

            {/* Floating data card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 2, duration: 0.5 }}
              className="absolute -left-4 bottom-16 bg-card/90 backdrop-blur-lg rounded-xl border border-border shadow-lg p-3 text-xs font-mono hidden lg:block"
            >
              <div className="text-muted-foreground mb-1">→ 貸款核心系統 API</div>
              <pre className="text-primary text-[10px] leading-relaxed">{`{
  "case": "LN-4021",
  "company_id": "12345678",
  "applicant": "陳大明",
  "amount": 5000000,
  "status": "審核中"
}`}</pre>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ChatBubble({ children, side, delay }) {
  const isLeft = side === 'left';
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className={`flex ${isLeft ? 'justify-start' : 'justify-end'}`}
    >
      <div className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
        isLeft
          ? 'bg-muted text-foreground rounded-bl-md'
          : 'bg-primary text-primary-foreground rounded-br-md'
      }`}>
        {children}
      </div>
    </motion.div>
  );
}