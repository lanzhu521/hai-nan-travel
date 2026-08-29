import { useNavigate } from "react-router-dom";
import { Phone, Mail, Clock, Palmtree, ArrowRight } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

export default function Footer() {
  const { t } = useLang();
  const navigate = useNavigate();

  return (
    <footer id="footer" className="bg-ocean-950 text-ocean-100">
      {/* 咨询引导条 */}
      <div id="consult" className="border-b border-ocean-800/50">
        <div className="container mx-auto px-4 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <div>
              <h3 className="text-xl font-bold text-white font-display">{t.consult.title}</h3>
              <p className="mt-1 text-sm text-ocean-300">{t.consult.subtitle}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-sm text-ocean-300">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                {t.consult.online}
              </span>
              <a
                href="mailto:service@hainan-travel.cn"
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-ocean-500 text-white text-sm font-semibold hover:bg-ocean-400 transition-colors"
              >
                {t.consult.button}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 主要内容 */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* 关于平台 */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-ocean-400 to-ocean-600 text-white">
                <Palmtree className="w-4 h-4" />
              </span>
              <span className="text-base font-bold text-white font-display">{t.nav.brand}</span>
            </div>
            <p className="text-sm text-ocean-300 leading-relaxed">{t.footer.aboutDesc}</p>
          </div>

          {/* 联系我们 */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              {t.footer.contactTitle}
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-ocean-400 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="block text-ocean-400 text-xs">{t.footer.phone}</span>
                  <span className="text-ocean-100">{t.footer.phoneValue}</span>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-ocean-400 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="block text-ocean-400 text-xs">{t.footer.email}</span>
                  <span className="text-ocean-100">{t.footer.emailValue}</span>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-ocean-400 mt-0.5 flex-shrink-0" />
                <span className="text-ocean-300">{t.footer.hours}</span>
              </li>
            </ul>
          </div>

          {/* 快速链接 */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              {t.footer.linksTitle}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => navigate("/")} className="text-ocean-300 hover:text-white transition-colors">
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button onClick={() => navigate("/roles")} className="text-ocean-300 hover:text-white transition-colors">
                  {t.nav.roles}
                </button>
              </li>
              <li>
                <button onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })} className="text-ocean-300 hover:text-white transition-colors">
                  {t.nav.services}
                </button>
              </li>
              <li>
                <a href="mailto:service@hainan-travel.cn" className="text-ocean-300 hover:text-white transition-colors">
                  {t.nav.consult}
                </a>
              </li>
            </ul>
          </div>

          {/* 合规声明 */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              {t.footer.complianceTitle}
            </h4>
            <ul className="space-y-2 text-xs text-ocean-400 leading-relaxed">
              {t.footer.compliance.map((item, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-ocean-600 flex-shrink-0">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* 版权 */}
      <div className="border-t border-ocean-800/50">
        <div className="container mx-auto px-4 py-5 text-center text-xs text-ocean-400">
          {t.footer.copyright}
        </div>
      </div>
    </footer>
  );
}
