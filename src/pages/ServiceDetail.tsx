import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, BadgeCheck, Headphones, MessageCircle, MapPin } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import { services, serviceImages } from "@/data/images";

export default function ServiceDetail() {
  const { id } = useParams();
  const { t, lang } = useLang();
  const navigate = useNavigate();

  const serviceIndex = services.findIndex((s) => s.id === Number(id));
  const service = services[serviceIndex];

  if (!service) {
    return (
      <div className="pt-16 lg:pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl text-ocean-600 mb-4">404</p>
          <button
            onClick={() => navigate("/")}
            className="text-ocean-500 hover:underline"
          >
            {t.roles.back}
          </button>
        </div>
      </div>
    );
  }

  const categoryLabels: Record<string, string> = {
    life: t.nav.menu.life,
    local: t.nav.menu.local,
    stay: t.nav.menu.stay,
    transport: t.nav.menu.transport,
    leisure: t.nav.menu.leisure,
  };

  const title = lang === "zh" ? service.titleZh : service.titleRu;
  const unit = lang === "zh" ? service.unitZh : service.unitRu;
  const image = serviceImages[serviceIndex];

  return (
    <div className="pt-16 lg:pt-20 min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        {/* 返回 */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-1.5 text-sm text-ocean-600 hover:text-ocean-500 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.roles.back}
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* 图片 */}
          <div className="rounded-2xl overflow-hidden shadow-lg aspect-[4/3]">
            <img src={image} alt={title} className="w-full h-full object-cover" />
          </div>

          {/* 详情 */}
          <div className="flex flex-col">
            <span className="inline-flex items-center gap-1 text-sm text-ocean-500 bg-ocean-50 px-3 py-1 rounded-full w-fit mb-4">
              <MapPin className="w-3.5 h-3.5" />
              {categoryLabels[service.categoryKey]}
            </span>

            <h1 className="text-3xl font-bold text-ocean-900 font-display mb-4">
              {title}
            </h1>

            {/* 价格 */}
            <div className="bg-ocean-50 rounded-xl p-4 mb-6">
              <span className="text-sm text-ocean-400">{t.services.from}</span>
              <span className="text-3xl font-bold text-ocean-700 mx-1">
                ¥{service.price}
              </span>
              <span className="text-sm text-ocean-400">
                / {unit} · {t.services.perUnit}
              </span>
            </div>

            {/* 标签 */}
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center gap-1.5 text-sm text-ocean-600">
                <BadgeCheck className="w-4 h-4 text-ocean-400" />
                {t.services.verified}
              </span>
              <span className="flex items-center gap-1.5 text-sm text-ocean-600">
                <Headphones className="w-4 h-4 text-ocean-400" />
                {t.services.support}
              </span>
            </div>

            {/* 咨询按钮 */}
            <a
              href="mailto:service@hainan-travel.cn"
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-ocean-500 text-white font-semibold hover:bg-ocean-600 transition-colors shadow-md mt-auto"
            >
              <MessageCircle className="w-5 h-5" />
              {t.consult.button}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
