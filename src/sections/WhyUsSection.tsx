"use client";

import type { MouseEvent } from "react";
import { ArrowLeft, Clock, Lock, ShieldCheck, Wallet, type LucideIcon } from "lucide-react";

export interface FeatureItem {
  id: string;
  icon: LucideIcon;
  title: string;
  desc: string;
  tag: string;
}

export const whyUs: FeatureItem[] = [
  {
    id: "free-service",
    icon: Wallet,
    title: "خدمة مجانية بالكامل",
    desc: "تقديم البلاغ وتنظيم تفاصيله يتم مجاناً دون أي رسوم أو اشتراكات مخفية على المستهلك.",
    tag: "بدون رسوم",
  },
  {
    id: "fast-review",
    icon: Clock,
    title: "مراجعة خلال 24 ساعة",
    desc: "نبدأ بمراجعة البلاغ وتنظيم بياناته خلال 24 ساعة بآلية واضحة ومباشرة.",
    tag: "استجابة سريعة",
  },
  {
    id: "organized-writing",
    icon: ShieldCheck,
    title: "صياغة منظمة وواضحة",
    desc: "نرتب الوقائع والتواريخ والمستندات المرفقة في صياغة متماسكة يسهل قراءتها ومتابعتها.",
    tag: "ترتيب منهجي",
  },
  {
    id: "privacy-protection",
    icon: Lock,
    title: "سرية وحماية للبيانات",
    desc: "نتعامل مع تفاصيل بلاغك وبياناتك الشخصية بخصوصية عالية والتزام صارم بالسرية.",
    tag: "خصوصية تامة",
  },
];

interface WhyUsSectionProps {
  onPrimaryClick: (e: MouseEvent<HTMLAnchorElement>) => void;
}

export function WhyUsSection({ onPrimaryClick }: WhyUsSectionProps) {
  return (
    <section
      dir="rtl"
      aria-labelledby="why-us-title"
      className="w-full bg-neutral-50/70 text-black py-16 md:py-24 border-b border-neutral-200"
    >
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:items-start">
        {/* الجزء الأيمن: العنوان والتعريف والدعوة لاتخاذ إجراء */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-bold text-neutral-800 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-black" aria-hidden="true" />
            <span>لماذا تختار المنصة</span>
          </div>

          <h2
            id="why-us-title"
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-black leading-tight tracking-tight"
          >
            آلية عمل واضحة تساعدك على توثيق شكواك بثقة
          </h2>

          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
            صُممت المنصة لتجعل توثيق الشكاوى ضد الشركات في دولة الإمارات أكثر وضوحاً وتنظيماً،
            منذ لحظة كتابة تفاصيل الواقعة وحتى ترتيبها بصورة عملية وسهلة المتابعة.
          </p>

          <div className="pt-2">
            <a
              href="#complaint-form"
              onClick={onPrimaryClick}
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-black px-7 py-3.5 text-sm font-bold text-white transition-all duration-200 hover:bg-neutral-800 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-black/20"
            >
              <span>ابدأ بتوثيق شكواك</span>
              <ArrowLeft
                className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* الجزء الأيسر: شبكة البطاقات بدون ترقيم */}
        <div className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
          {whyUs.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200/90 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-neutral-900 hover:shadow-[0_16px_32px_-12px_rgba(0,0,0,0.08)]"
              >
                {/* شريط سفلي أسود يظهر بنعومة عند التمرير */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[3px] bg-black scale-x-0 origin-right transition-transform duration-300 group-hover:scale-x-100"
                />

                <div>
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-neutral-100 text-black transition-all duration-300 group-hover:bg-black group-hover:text-white group-hover:scale-105">
                    <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 text-[15px] sm:text-base font-extrabold text-neutral-900 leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-neutral-600">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-3.5 border-t border-neutral-100 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-neutral-500 transition-colors duration-300 group-hover:text-black">
                    {item.tag}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-neutral-300 transition-colors duration-300 group-hover:bg-black"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}