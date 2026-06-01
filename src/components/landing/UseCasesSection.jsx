import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';

export default function UseCasesSection({ images }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const useCases = [
    {
      title: '建築貸款申請',
      user: '描述項目、提供公司資料、填報借款金額',
      system: '建立案件、驗證資料、推送至核貸系統',
      example: '「我們想申請 500 萬工程融資，請問流程？」',
      image: images.property,
    },
    {
      title: '還款進度查詢',
      user: '提供案件編號或公司名稱',
      system: '呼叫貸款系統 API，即時回傳還款狀態',
      example: '「LN-4021 這筆款項什麼時候入帳？」',
      image: images.booking,
    },
    {
      title: '合約條款問答',
      user: '詢問利率、違約條款、賠償政策',
      system: '串接合約知識庫，精準引用條文作答',
      example: '「公司的賠償政策是什麼？」',
      image: images.knowledge,
    },
  ];

  return (
    <section id="use-cases" className="py-24 lg:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-20"
        >
          <p className="text-primary font-mono text-sm tracking-wider uppercase mb-4">
            Use Cases
          </p>
          <h2 className="font-heading text-4xl lg:text-5xl tracking-tight mb-6">
            典型應用場景
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            無論何種行業，只要有「客戶需要做一件事但不想學新系統」的場景，這套方案就能發揮價值。
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {useCases.map((uc, i) => (
            <motion.div
              key={uc.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group"
            >
              <div className="bg-card rounded-2xl border border-border overflow-hidden h-full hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5">
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={uc.image}
                    alt={uc.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                  {/* Chat overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-card/90 backdrop-blur-sm rounded-xl px-4 py-2.5 text-sm border border-border/50">
                      <span className="text-muted-foreground font-mono text-xs">用戶：</span>
                      <span className="ml-1 text-foreground">{uc.example}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-heading text-xl mb-4">{uc.title}</h3>

                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-[10px] font-mono text-primary font-bold">U</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{uc.user}</p>
                    </div>
                    <div className="flex items-center justify-center">
                      <ArrowRight className="w-3 h-3 text-primary" />
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-md bg-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-[10px] font-mono text-primary-foreground font-bold">S</span>
                      </div>
                      <p className="text-sm text-foreground font-medium">{uc.system}</p>
                    </div>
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