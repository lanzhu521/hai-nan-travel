import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Compass,
  MapPin,
  Building2,
  Car,
  type LucideIcon,
} from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import { roleImages } from "@/data/images";

const iconMap: Record<string, LucideIcon> = {
  compass: Compass,
  "map-pin": MapPin,
  "building-2": Building2,
  car: Car,
};

export default function Roles() {
  const { t } = useLang();
  const navigate = useNavigate();

  return (
    <div className="pt-16 lg:pt-20 min-h-screen bg-gradient-to-b from-ocean-50 to-white">
      <div className="container mx-auto px-4 py-12">
        {/* 返回按钮 */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-1.5 text-sm text-ocean-600 hover:text-ocean-500 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.roles.back}
        </button>

        {/* 标题 */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-ocean-900 font-display">
            {t.roles.title}
          </h1>
          <p className="mt-3 text-ocean-600">{t.roles.subtitle}</p>
        </div>

        {/* 角色卡片 */}
        <div className="space-y-8 max-w-5xl mx-auto">
          {t.roles.items.map((item, index) => {
            const Icon = iconMap[item.icon] ?? Compass;
            const isReversed = index % 2 === 1;
            return (
              <div
                key={index}
                className={`flex flex-col ${isReversed ? "md:flex-row-reverse" : "md:flex-row"} gap-0 bg-white rounded-2xl overflow-hidden shadow-sm border border-ocean-100 hover:shadow-lg transition-shadow`}
              >
                {/* 图片 */}
                <div className="md:w-1/2 aspect-[4/3] overflow-hidden bg-ocean-100">
                  <img
                    src={roleImages[index]}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                {/* 内容 */}
                <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="flex items-center justify-center w-12 h-12 rounded-xl bg-ocean-50 text-ocean-500">
                      <Icon className="w-6 h-6" />
                    </span>
                    <span className="text-4xl font-bold text-ocean-100 font-display">
                      0{index + 1}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold text-ocean-900 mb-3 font-display">
                    {item.title}
                  </h2>
                  <p className="text-ocean-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
