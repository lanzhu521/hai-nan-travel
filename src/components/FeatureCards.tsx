import { useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  Languages,
  Tag,
  CalendarCheck,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

const iconMap: Record<string, LucideIcon> = {
  "shield-check": ShieldCheck,
  languages: Languages,
  tag: Tag,
  "calendar-check": CalendarCheck,
};

export default function FeatureCards() {
  const { t } = useLang();
  const navigate = useNavigate();

  return (
    <section id="features" className="py-20 bg-gradient-to-b from-white to-ocean-50">
      <div className="container mx-auto px-4">
        {/* 标题区 */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-ocean-900 font-display">
            {t.features.title}
          </h2>
          <p className="mt-3 text-ocean-600">{t.features.subtitle}</p>
        </div>

        {/* 卡片网格 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.features.items.map((item, index) => {
            const Icon = iconMap[item.icon] ?? ShieldCheck;
            return (
              <button
                key={index}
                onClick={() => navigate("/roles")}
                className="group relative bg-white rounded-2xl p-6 text-left shadow-sm border border-ocean-100 hover:shadow-xl hover:border-ocean-300 hover:-translate-y-1 transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* 图标 */}
                <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-ocean-50 text-ocean-500 group-hover:bg-ocean-500 group-hover:text-white transition-colors duration-300 mb-4">
                  <Icon className="w-7 h-7" />
                </div>

                {/* 标题 */}
                <h3 className="text-lg font-bold text-ocean-900 mb-2 font-display">
                  {item.title}
                </h3>

                {/* 描述 */}
                <p className="text-sm text-ocean-600 leading-relaxed line-clamp-3">
                  {item.desc}
                </p>

                {/* 了解更多 */}
                <div className="mt-4 flex items-center gap-1 text-sm font-medium text-ocean-400 group-hover:text-ocean-500 transition-colors">
                  {t.features.learnMore}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
