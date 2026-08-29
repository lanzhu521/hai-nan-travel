import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ChevronDown,
  Globe,
  MessageCircle,
  Palmtree,
} from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

export default function Navbar() {
  const { t, lang, toggleLang } = useLang();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const goHome = () => {
    navigate("/");
    setMobileOpen(false);
  };

  const goRoles = () => {
    navigate("/roles");
    setMobileOpen(false);
  };

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const serviceMenuItems = [
    { key: "life", target: "services" },
    { key: "local", target: "services" },
    { key: "stay", target: "services" },
    { key: "transport", target: "services" },
    { key: "leisure", target: "services" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/85 backdrop-blur-md shadow-sm border-b border-ocean-100">
      <nav className="container mx-auto flex items-center justify-between h-16 px-4 lg:h-20">
        {/* 品牌 Logo */}
        <button onClick={goHome} className="flex items-center gap-2 group">
          <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-br from-ocean-400 to-ocean-700 text-white shadow-md group-hover:scale-105 transition-transform">
            <Palmtree className="w-5 h-5" />
          </span>
          <span className="text-lg font-bold text-ocean-900 hidden sm:inline font-display">
            {t.nav.brand}
          </span>
        </button>

        {/* 桌面端导航 */}
        <div className="hidden lg:flex items-center gap-1">
          <NavItem onClick={goHome} label={t.nav.home} active={location.pathname === "/"} />
          <NavItem onClick={goRoles} label={t.nav.roles} active={location.pathname === "/roles"} />

          {/* 服务分类下拉菜单 */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button className="px-4 py-2 text-sm font-medium text-ocean-800 hover:text-ocean-500 transition-colors flex items-center gap-1">
              {t.nav.services}
              <ChevronDown className={`w-4 h-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
            </button>
            {servicesOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 animate-slide-down">
                <div className="bg-white rounded-xl shadow-xl border border-ocean-100 py-2 w-48">
                  {serviceMenuItems.map((item) => (
                    <button
                      key={item.key}
                      onClick={() => scrollToSection(item.target)}
                      className="block w-full text-left px-4 py-2.5 text-sm text-ocean-700 hover:bg-ocean-50 hover:text-ocean-500 transition-colors"
                    >
                      {t.nav.menu[item.key as keyof typeof t.nav.menu]}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <NavItem onClick={() => scrollToSection("footer")} label={t.nav.about} />
        </div>

        {/* 右侧操作区 */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* 语言切换 */}
          <button
            onClick={toggleLang}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-ocean-700 hover:bg-ocean-50 hover:text-ocean-500 transition-colors"
          >
            <Globe className="w-4 h-4" />
            {lang === "zh" ? "РУС" : "中文"}
          </button>

          {/* 咨询按钮 */}
          <button
            onClick={() => scrollToSection("consult")}
            className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-lg bg-ocean-500 text-white text-sm font-semibold hover:bg-ocean-600 transition-colors shadow-md hover:shadow-lg"
          >
            <MessageCircle className="w-4 h-4" />
            {t.nav.consult}
          </button>

          {/* 移动端菜单按钮 */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg text-ocean-700 hover:bg-ocean-50 transition-colors"
            aria-label="Menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* 移动端菜单 */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-ocean-100 animate-slide-down">
          <div className="container mx-auto py-3 px-4 flex flex-col gap-1">
            <MobileNavItem onClick={goHome} label={t.nav.home} />
            <MobileNavItem onClick={goRoles} label={t.nav.roles} />
            <MobileNavItem onClick={() => scrollToSection("services")} label={t.nav.services} />
            <MobileNavItem onClick={() => scrollToSection("footer")} label={t.nav.about} />
            <button
              onClick={() => scrollToSection("consult")}
              className="mt-2 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-ocean-500 text-white text-sm font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              {t.nav.consult}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

function NavItem({ onClick, label, active }: { onClick: () => void; label: string; active?: boolean }) {
  return (
    <button
      onClick={onClick}
      className={`relative px-4 py-2 text-sm font-medium transition-colors group ${
        active ? "text-ocean-500" : "text-ocean-800 hover:text-ocean-500"
      }`}
    >
      {label}
      <span
        className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-ocean-500 transition-all duration-300 ${
          active ? "w-6" : "w-0 group-hover:w-6"
        }`}
      />
    </button>
  );
}

function MobileNavItem({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      className="text-left px-4 py-3 text-sm font-medium text-ocean-800 hover:bg-ocean-50 hover:text-ocean-500 rounded-lg transition-colors"
    >
      {label}
    </button>
  );
}
