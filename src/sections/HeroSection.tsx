import type { MouseEvent } from "react";
import { ArrowLeft } from "lucide-react";

interface HeroProps {
  onPrimaryClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
}

const avatars = [
  "https://images.unsplash.com/photo-1566753323558-f4e0952af115?auto=format&fit=crop&w=160&q=80",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=160&q=80",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=80",
];

export function HeroSection({ onPrimaryClick }: HeroProps) {
  return (
    <div dir="rtl" className="w-full bg-white text-black text-right border-b border-neutral-100">
      <div className="container-page py-12 md:py-16 lg:py-20 space-y-12 md:space-y-16">
        {/* ============ HERO ============ */}
        <section aria-labelledby="hero-title" className="max-w-3xl space-y-6">
          <h1
            id="hero-title"
            className="text-3xl leading-tight sm:text-4xl sm:leading-tight lg:text-5xl lg:leading-[1.18] font-extrabold text-black tracking-tight"
          >
            تعرضت لخدمة سيئة أو احتيال من شركة؟
            <span className="block text-neutral-500 mt-2">
              وثّق شكواك بشكل منظم .
            </span>
          </h1>

          <p className="max-w-xl text-base sm:text-lg text-neutral-600 leading-relaxed">
            نساعدك في صياغة البلاغ وتنظيمه ومتابعة حالته، بسرية وبخطوات واضحة.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <a
              href="#complaint-form"
              onClick={onPrimaryClick}
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-black text-white px-7 py-3.5 text-sm sm:text-base font-bold transition-all duration-200 hover:bg-neutral-800 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-black/20"
            >
              <span>قدّم شكواك الآن</span>
              <ArrowLeft
                className="h-5 w-5 transition-transform group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center rounded-full border border-neutral-300 bg-white text-black px-6 py-3.5 text-sm sm:text-base font-semibold transition-colors duration-200 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-black/10"
            >
              كيف تتم الإجراءات
            </a>
          </div>
        </section>

        {/* ============ شريط البطاقات المتدرّج (من الأفتح يميناً للأغمق يساراً) ============ */}
        <section aria-label="أبرز المؤشرات والخدمات" className="pt-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* 1. الأفتح (أقصى اليمين) */}
            <div className="relative min-h-[132px] overflow-hidden rounded-2xl border border-neutral-200 bg-gradient-to-l from-white via-neutral-50 to-neutral-100 p-5 flex flex-col justify-between text-black">
              <div className="relative z-10 flex items-start justify-between gap-3">
                <div>
                  <p className="text-2xl md:text-3xl font-extrabold text-black tracking-tight">
                    +10,000
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-semibold text-neutral-700">
                    شكوى تم تنظيمها ومعالجتها
                  </p>
                </div>

                {/* ثلاث دوائر للأشخاص */}
                <div className="flex -space-x-2 space-x-reverse shrink-0" aria-hidden="true">
                  {avatars.map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="h-9 w-9 rounded-full object-cover object-top ring-2 ring-white shadow-xs"
                    />
                  ))}
                </div>
              </div>

              <p className="relative z-10 mt-3 text-[11px] font-medium text-neutral-500">
                ثقة مستخدمين في مختلف القطاعات
              </p>
            </div>

            {/* 2. أفتح متوسط (/1.png) */}
            <div className="relative min-h-[132px] overflow-hidden rounded-2xl border border-neutral-300/70 bg-neutral-200 p-5 flex flex-col justify-between text-neutral-900">
              <img
                src="/1.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-l from-neutral-200/85 via-neutral-300/75 to-neutral-400/70 backdrop-blur-[1px]"
              />
              <p className="relative z-10 text-2xl md:text-3xl font-extrabold tracking-tight text-neutral-950">
                مجاناً
              </p>
              <p className="relative z-10 mt-1 text-xs sm:text-sm font-bold text-neutral-900">
                تقديم الشكوى بدون أي رسوم
              </p>
            </div>

            {/* 3. أغمق متوسط (/2.png) */}
            <div className="relative min-h-[132px] overflow-hidden rounded-2xl border border-neutral-600/50 bg-neutral-700 p-5 flex flex-col justify-between text-white">
              <img
                src="/2.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-l from-neutral-600/75 via-neutral-700/80 to-neutral-800/85 backdrop-blur-[1px]"
              />
              <p className="relative z-10 text-2xl md:text-3xl font-extrabold tracking-tight text-white">
                24 ساعة
              </p>
              <p className="relative z-10 mt-1 text-xs sm:text-sm font-semibold text-neutral-100">
                مدة المراجعة والتنفيذ
              </p>
            </div>

            {/* 4. الأغمق (أقصى اليسار) (/3.png) */}
            <div className="relative min-h-[132px] overflow-hidden rounded-2xl border border-neutral-900 bg-black p-5 flex flex-col justify-between text-white">
              <img
                src="/3.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-l from-neutral-900/80 via-neutral-950/90 to-black/95"
              />
              <p className="relative z-10 text-2xl md:text-3xl font-extrabold tracking-tight text-white">
                3 خطوات
              </p>
              <p className="relative z-10 mt-1 text-xs sm:text-sm font-semibold text-neutral-200">
                لتقديم شكواك ومتابعتها
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}