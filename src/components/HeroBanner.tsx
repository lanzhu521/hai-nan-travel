import { useState } from "react";
import { Search, ChevronDown, MapPin } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import { heroImage } from "@/data/images";

export default function HeroBanner() {
  const { t } = useLang();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [city, setCity] = useState("all");

  const categories = [
    { value: "all", label: t.hero.allCategories },
    { value: "life", label: t.nav.menu.life },
    { value: "local", label: t.nav.menu.local },
    { value: "stay", label: t.nav.menu.stay },
    { value: "transport", label: t.nav.menu.transport },
    { value: "leisure", label: t.nav.menu.leisure },
  ];

  const handleSearch = () => {
    const servicesEl = document.getElementById("services");
    servicesEl?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 背景大图 */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Hainan coastal scenery"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ocean-950/60 via-ocean-900/40 to-ocean-950/70" />
      </div>

      {/* 内容区 */}
      <div className="relative z-10 container mx-auto px-4 text-center pt-20">
        <div className="max-w-3xl mx-auto animate-fade-up">
          {/* 大标题 */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white font-display leading-tight drop-shadow-lg">
            {t.hero.title}
          </h1>

          {/* 副标题 */}
          <p className="mt-4 text-lg sm:text-xl text-ocean-50/90 drop-shadow">
            {t.hero.subtitle}
          </p>

          {/* 搜索框 + 筛选器 */}
          <div className="mt-8 bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-3 sm:p-4">
            <div className="flex flex-col md:flex-row gap-3">
              {/* 搜索输入 */}
              <div className="flex-1 flex items-center gap-2 px-3 py-2.5 rounded-xl bg-ocean-50 border border-ocean-100">
                <Search className="w-5 h-5 text-ocean-400 flex-shrink-0" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  placeholder={t.hero.searchPlaceholder}
                  className="flex-1 bg-transparent outline-none text-sm text-ocean-900 placeholder:text-ocean-400"
                />
              </div>

              {/* 分类筛选 */}
              <DropdownSelect
                value={category}
                onChange={setCategory}
                options={categories}
                placeholder={t.hero.category}
              />

              {/* 城市筛选 */}
              <DropdownSelect
                value={city}
                onChange={setCity}
                options={[
                  { value: "all", label: t.hero.allCities },
                  ...t.hero.cities.map((c, i) => ({ value: String(i), label: c })),
                ]}
                placeholder={t.hero.city}
                icon={<MapPin className="w-4 h-4 text-ocean-400" />}
              />

              {/* 搜索按钮 */}
              <button
                onClick={handleSearch}
                className="px-6 py-2.5 rounded-xl bg-ocean-500 text-white text-sm font-semibold hover:bg-ocean-600 transition-colors shadow-md whitespace-nowrap"
              >
                {t.hero.search}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 滚动提示 */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/70 animate-float-slow">
        <span className="text-xs tracking-wider">{t.hero.scrollHint}</span>
        <ChevronDown className="w-5 h-5" />
      </div>
    </section>
  );
}

function DropdownSelect({
  value,
  onChange,
  options,
  placeholder,
  icon,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  placeholder: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="relative flex items-center gap-2 px-3 py-2.5 rounded-xl bg-ocean-50 border border-ocean-100 md:w-40">
      {icon}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 bg-transparent outline-none text-sm text-ocean-900 cursor-pointer appearance-none"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown className="w-4 h-4 text-ocean-400 pointer-events-none" />
      <span className="sr-only">{placeholder}</span>
    </div>
  );
}
