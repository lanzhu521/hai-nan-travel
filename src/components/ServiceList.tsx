import { useNavigate } from "react-router-dom";
import { BadgeCheck, Headphones, ArrowRight } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import { services, serviceImages } from "@/data/images";

export default function ServiceList() {
  const { t, lang } = useLang();
  const navigate = useNavigate();

  const categoryLabels: Record<string, string> = {
    life: t.nav.menu.life,
    local: t.nav.menu.local,
    stay: t.nav.menu.stay,
    transport: t.nav.menu.transport,
    leisure: t.nav.menu.leisure,
  };

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* 标题区 */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-ocean-900 font-display">
              {t.services.title}
            </h2>
            <p className="mt-3 text-ocean-600">{t.services.subtitle}</p>
          </div>
          <button
            onClick={() => navigate("/roles")}
            className="flex items-center gap-1 text-sm font-medium text-ocean-500 hover:text-ocean-600 transition-colors"
          >
            {t.services.viewAll}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 服务卡片网格 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <button
              key={service.id}
              onClick={() => navigate(`/service/${service.id}`)}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-ocean-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left"
            >
              {/* 图片 */}
              <div className="relative aspect-[4/3] overflow-hidden bg-ocean-100">
                <img
                  src={serviceImages[index]}
                  alt={lang === "zh" ? service.titleZh : service.titleRu}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* 分类标签 */}
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-medium text-ocean-600">
                  {categoryLabels[service.categoryKey]}
                </span>
              </div>

              {/* 内容 */}
              <div className="p-4">
                <h3 className="font-bold text-ocean-900 line-clamp-2 min-h-[2.5rem] font-display">
                  {lang === "zh" ? service.titleZh : service.titleRu}
                </h3>

                <div className="mt-3 flex items-center justify-between">
                  {/* 价格 */}
                  <div className="text-sm">
                    <span className="text-ocean-400">{t.services.from}</span>
                    <span className="text-xl font-bold text-ocean-700 mx-0.5">
                      {service.price}
                    </span>
                    <span className="text-ocean-400">
                      / {lang === "zh" ? service.unitZh : service.unitRu}
                    </span>
                  </div>
                </div>

                {/* 验证与支持标签 */}
                <div className="mt-3 flex items-center gap-3 text-xs text-ocean-500">
                  <span className="flex items-center gap-1">
                    <BadgeCheck className="w-3.5 h-3.5 text-ocean-400" />
                    {t.services.verified}
                  </span>
                  <span className="flex items-center gap-1">
                    <Headphones className="w-3.5 h-3.5 text-ocean-400" />
                    {t.services.support}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
