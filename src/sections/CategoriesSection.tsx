"use client";

import {
  ArrowUpLeft,
  Building2,
  CreditCard,
  Plane,
  ShoppingCart,
  Smartphone,
  Truck,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export interface CategoryItem {
  id: string;
  icon: LucideIcon;
  title: string;
  desc: string;
}

export const categories: CategoryItem[] = [
  {
    id: "telecom",
    icon: Smartphone,
    title: "شكاوى الاتصالات والإنترنت",
    desc: "عقود الهواتف، مشاكل التغطية، ورسوم الخدمات المضافة بدون إذن.",
  },
  {
    id: "ecommerce",
    icon: ShoppingCart,
    title: "التسوق الإلكتروني والمتاجر",
    desc: "المتاجر الإلكترونية، التأخر في التوصيل، وسياسات الإرجاع المضللة.",
  },
  {
    id: "real-estate",
    icon: Building2,
    title: "العقارات والوساطة التجارية",
    desc: "خلافات شركات إدارة العقارات، الرسوم الإدارية، وعقود الوساطة.",
  },
  {
    id: "travel",
    icon: Plane,
    title: "السفر والحجوزات السياحية",
    desc: "إلغاء وتأخير الرحلات، مشكلات حجوزات الفنادق، والشركات السياحية.",
  },
  {
    id: "banking",
    icon: CreditCard,
    title: "البنوك والخدمات المالية",
    desc: "الرسوم المجحفة، المعاملات غير المصرح بها، والخدمات المصرفية.",
  },
  {
    id: "maintenance",
    icon: Wrench,
    title: "الصيانة والخدمات المنزلية",
    desc: "عقود الصيانة، الأجهزة الكهربائية، والخدمات الفنية غير المطابقة.",
  },
  {
    id: "delivery",
    icon: Truck,
    title: "تطبيقات التوصيل والنقل",
    desc: "تطبيقات التوصيل الذكية، طلبات الطعام، وخدمات النقل الخاص.",
  },
  {
    id: "other",
    icon: Users,
    title: "خدمات القطاع الخاص الأخرى",
    desc: "الشكاوى العامة ضد الشركات والمراكز التجارية الخاصة بالدولة.",
  },
];

export function CategoriesSection() {
  return (
    <section
      dir="rtl"
      aria-labelledby="categories-title"
      className="w-full bg-neutral-50/70 py-16 md:py-24 text-black text-right border-b border-neutral-200"
    >
      <div className="container-page">
        {/* رأس القسم */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-neutral-200">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-bold text-neutral-800 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-black" aria-hidden="true" />
              <span>القطاعات المشمولة</span>
            </div>
            <h2
              id="categories-title"
              className="text-2xl font-extrabold sm:text-3xl md:text-4xl text-black tracking-tight"
            >
              مجالات الشكاوى التجارية
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-neutral-600 leading-relaxed">
            اختر المجال الأقرب لمشكلتك؛ نغطي مختلف القطاعات الخاصة في الدولة لتوثيق
            بلاغك بصورة منظمة وواضحة.
          </p>
        </div>

        {/* شبكة البطاقات */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => {
            const Icon = c.icon;
            return (
              <a
                key={c.id}
                href="#complaint-form"
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200/90 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-neutral-900 hover:shadow-[0_16px_32px_-12px_rgba(0,0,0,0.08)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-black/10"
              >
                {/* خط تفاعلي سفلي خفيف عند التمرير */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[3px] bg-black scale-x-0 origin-right transition-transform duration-300 group-hover:scale-x-100"
                />

                <div>
                  {/* الأيقونة + زر السهم الدائري بدون ترقيم */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-neutral-100 text-black transition-all duration-300 group-hover:bg-black group-hover:text-white group-hover:scale-105">
                      <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                    </div>

                    <div className="grid h-8 w-8 place-items-center rounded-full border border-neutral-200/80 text-neutral-400 transition-all duration-300 group-hover:border-black group-hover:bg-neutral-50 group-hover:text-black">
                      <ArrowUpLeft
                        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  {/* العنوان */}
                  <h3 className="mt-5 text-[15px] sm:text-base font-extrabold text-neutral-900 leading-snug">
                    {c.title}
                  </h3>

                  {/* الوصف */}
                  <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-neutral-600">
                    {c.desc}
                  </p>
                </div>

                {/* تذييل البطاقة */}
                <div className="mt-6 pt-3.5 border-t border-neutral-100 flex items-center justify-between text-xs font-bold text-neutral-500 transition-colors duration-300 group-hover:text-black">
                  <span>توثيق شكوى</span>
                  <span className="translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                    ابدأ الآن ←
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}