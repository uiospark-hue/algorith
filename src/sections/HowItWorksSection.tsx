"use client";

import React from "react";

export interface StepItem {
  id: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
}

export const steps: StepItem[] = [
  {
    id: "fill-form",
    title: "تعبئة نموذج الشكوى",
    desc: "إدخال التفاصيل الأساسية والمشكلة وبيانات الشركة المعنية في دقائق.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
  },
  {
    id: "initial-review",
    title: "التدقيق المبدئي للطلب",
    desc: "يقوم الفريق بالتحقق من اكتمال البيانات والأوراق الثبوتية.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    id: "issue-reference",
    title: "إصدار رقم مرجعي ومخاطبة الجهة",
    desc: "تسجيل الشكوى رسمياً وإشعار الشركة بالمخالفة أو المشكلة.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
      </svg>
    ),
  },
  {
    id: "follow-up",
    title: "متابعة التسوية والحل",
    desc: "تلقي الإشعارات الفورية حول رد الشركة والحلول المقترحة.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      dir="rtl"
      className="relative overflow-hidden bg-neutral-50/70 py-16 md:py-24 text-black border-b border-neutral-200"
    >
      <div className="container-page relative z-10">
        {/* رأس القسم */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-neutral-200">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-bold text-neutral-800 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-black" aria-hidden="true" />
              <span>خطوات عمل بسيطة</span>
            </div>
            <h2 className="text-2xl font-extrabold sm:text-3xl md:text-4xl text-black tracking-tight">
              آلية توثيق ومتابعة الشكاوى
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-neutral-600 leading-relaxed">
            آلية عمل شفافة ومؤتمتة تضمن متابعة حقك برقم مرجعي رسمي خطوة بخطوة.
          </p>
        </div>

        {/* شبكة الخطوات */}
        <div className="relative mt-10">
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <li
                key={s.id}
                className="group relative flex flex-col justify-between rounded-2xl border border-neutral-200/90 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-neutral-900 hover:shadow-[0_16px_32px_-12px_rgba(0,0,0,0.08)] overflow-hidden"
              >
                {/* شريط سفلي أسود يظهر بنعومة عند التمرير */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[3px] bg-black scale-x-0 origin-right transition-transform duration-300 group-hover:scale-x-100"
                />

                <div>
                  {/* الأيقونة */}
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-neutral-100 text-black transition-all duration-300 group-hover:bg-black group-hover:text-white group-hover:scale-105">
                    {s.icon}
                  </div>

                  {/* العنوان */}
                  <h3 className="mt-5 text-[15px] sm:text-base font-extrabold text-neutral-900 leading-snug">
                    {s.title}
                  </h3>

                  {/* الوصف */}
                  <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-neutral-600">
                    {s.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}