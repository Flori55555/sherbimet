import { useState, useMemo } from "react";
import {
  Search,
  Phone,
  MapPin,
  Zap,
  Droplets,
  Wrench,
  Sparkles,
  Wind,
  X,
  ArrowRight,
  ChevronDown,
} from "lucide-react";
import { services, categories, cities } from "./data/services";

const categoryConfig: Record<
  string,
  { icon: React.ReactNode; color: string; bg: string; border: string }
> = {
  Elektricist: {
    icon: <Zap className="w-7 h-7" />,
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-200",
  },
  Hidraulik: {
    icon: <Droplets className="w-7 h-7" />,
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
  },
  Mekanik: {
    icon: <Wrench className="w-7 h-7" />,
    color: "text-slate-600",
    bg: "bg-slate-50",
    border: "border-slate-200",
  },
  Pastrim: {
    icon: <Sparkles className="w-7 h-7" />,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
  },
  Kondicioner: {
    icon: <Wind className="w-7 h-7" />,
    color: "text-cyan-600",
    bg: "bg-cyan-50",
    border: "border-cyan-200",
  },
};

const categoryBadgeColors: Record<string, string> = {
  Elektricist: "bg-amber-100 text-amber-700",
  Hidraulik: "bg-blue-100 text-blue-700",
  Mekanik: "bg-slate-200 text-slate-700",
  Pastrim: "bg-emerald-100 text-emerald-700",
  Kondicioner: "bg-cyan-100 text-cyan-700",
};

const categorySmallIcons: Record<string, React.ReactNode> = {
  Elektricist: <Zap className="w-3 h-3" />,
  Hidraulik: <Droplets className="w-3 h-3" />,
  Mekanik: <Wrench className="w-3 h-3" />,
  Pastrim: <Sparkles className="w-3 h-3" />,
  Kondicioner: <Wind className="w-3 h-3" />,
};

function App() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeCity, setActiveCity] = useState<string | null>(null);
  const [showAllCities, setShowAllCities] = useState(false);

  const filtered = useMemo(() => {
    return services.filter((s) => {
      const matchesSearch =
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.category.toLowerCase().includes(search.toLowerCase()) ||
        s.city.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = !activeCategory || s.category === activeCategory;
      const matchesCity = !activeCity || s.city === activeCity;
      return matchesSearch && matchesCategory && matchesCity;
    });
  }, [search, activeCategory, activeCity]);

  const hasFilters = activeCategory || activeCity || search;

  const clearFilters = () => {
    setSearch("");
    setActiveCategory(null);
    setActiveCity(null);
  };

  const displayedCities = showAllCities ? cities : cities.slice(0, 4);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/8961191/pexels-photo-8961191.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Services background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-blue-950/80 via-blue-900/70 to-blue-950/90" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-4 pt-16 pb-24 text-center">
          <div className="animate-fade-in-up">
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/20 text-blue-200 text-xs font-semibold tracking-wide uppercase mb-6 border border-blue-400/20">
              Shërbime lokale në Shqipëri
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight">
              Gjej Shërbimin
              <br />
              <span className="text-blue-400">që të duhet</span>
            </h1>
            <p className="mt-4 text-blue-100/80 text-base sm:text-lg max-w-md mx-auto leading-relaxed">
              Elektricist, Mekanik, Hidraulik dhe më shumë
              <br className="hidden sm:block" /> në një klikim
            </p>
          </div>

          {/* Search Bar */}
          <div className="mt-8 animate-fade-in-up-delay">
            <div className="relative max-w-lg mx-auto">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Kërko shërbim, qytet..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-14 pr-14 py-4 rounded-2xl bg-white shadow-2xl shadow-blue-950/30 border-0 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-500/30 text-base transition-all"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors"
                >
                  <X className="w-4 h-4 text-slate-500" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Curved bottom edge */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0 60V30C360 0 720 0 1080 0C1260 0 1380 15 1440 30V60H0Z"
              fill="#f9fafb"
            />
          </svg>
        </div>
      </section>

      {/* Category Grid */}
      <section className="max-w-3xl mx-auto px-4 -mt-4 relative z-10">
        <h2 className="text-lg font-semibold text-slate-800 mb-4">
          Zgjidh kategorinë
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {categories.map((cat, idx) => {
            const config = categoryConfig[cat];
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(isActive ? null : cat)}
                className={`group flex flex-col items-center gap-2.5 p-5 rounded-2xl border-2 transition-all duration-300 animate-fade-in-up ${
                  isActive
                    ? `${config.bg} ${config.border} shadow-lg scale-[1.02]`
                    : "bg-white border-slate-100 shadow-sm hover:shadow-lg hover:scale-[1.03] hover:border-slate-200"
                }`}
                style={{ animationDelay: `${idx * 80}ms` }}
              >
                <span
                  className={`transition-colors duration-200 ${
                    isActive ? config.color : "text-slate-400 group-hover:text-slate-600"
                  }`}
                >
                  {config.icon}
                </span>
                <span
                  className={`text-sm font-semibold transition-colors duration-200 ${
                    isActive ? config.color : "text-slate-600"
                  }`}
                >
                  {cat}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* City Filter */}
      <section className="max-w-3xl mx-auto px-4 mt-8">
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Filtr sipas qytetit</h2>
        <div className="flex flex-wrap gap-2">
          {displayedCities.map((city) => {
            const isActive = activeCity === city;
            return (
              <button
                key={city}
                onClick={() => setActiveCity(isActive ? null : city)}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                    : "bg-white text-slate-500 shadow-sm hover:shadow-md hover:bg-blue-50 hover:text-blue-600"
                }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                {city}
              </button>
            );
          })}
          {cities.length > 4 && (
            <button
              onClick={() => setShowAllCities(!showAllCities)}
              className="inline-flex items-center gap-1 px-4 py-2.5 rounded-xl text-sm font-medium bg-white text-slate-400 shadow-sm hover:text-blue-600 transition-colors"
            >
              {showAllCities ? "Më pak" : "Më shumë"}
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  showAllCities ? "rotate-180" : ""
                }`}
              />
            </button>
          )}
        </div>
      </section>

      {/* Results Header */}
      <section className="max-w-3xl mx-auto px-4 mt-10">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-800">
              {activeCategory || "Të gjitha shërbimet"}
            </h2>
            <p className="text-sm text-slate-400 mt-0.5">
              {filtered.length} shërbim{filtered.length !== 1 ? "e" : ""} të gjetur
            </p>
          </div>
          {hasFilters && (
            <button
              onClick={clearFilters}
              className="inline-flex items-center gap-1.5 text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
            >
              <X className="w-3.5 h-3.5" />
              Pastro
            </button>
          )}
        </div>
      </section>

      {/* Service Cards */}
      <section className="max-w-3xl mx-auto px-4 mt-5 pb-8">
        {filtered.length === 0 ? (
          <div className="text-center py-20 animate-fade-in">
            <div className="w-20 h-20 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-5">
              <Search className="w-8 h-8 text-slate-300" />
            </div>
            <p className="text-slate-600 font-semibold text-lg">
              Asnjë shërbim i gjetur
            </p>
            <p className="text-slate-400 text-sm mt-1.5">
              Provo një kërkim ose filtër tjetër
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((service, idx) => {
              const badgeColor = categoryBadgeColors[service.category];
              return (
                <div
                  key={idx}
                  className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl border border-slate-100 hover:border-slate-200 transition-all duration-300 hover:-translate-y-0.5 animate-fade-in-up"
                  style={{ animationDelay: `${idx * 60}ms` }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <h3 className="font-bold text-slate-800 text-lg leading-snug">
                        {service.name}
                      </h3>
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold ${badgeColor}`}
                        >
                          {categorySmallIcons[service.category]}
                          {service.category}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 text-slate-500 text-xs font-medium">
                          <MapPin className="w-3 h-3" />
                          {service.city}
                        </span>
                      </div>
                    </div>
                    <a
                      href={`tel:${service.phone}`}
                      className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 active:scale-95 transition-all duration-200 shadow-lg shadow-blue-200/60 shrink-0 group-hover:shadow-blue-300/80"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Telefono</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-0 -ml-1 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 mt-8">
        <div className="max-w-3xl mx-auto px-4 py-10 text-center">
          <p className="font-bold text-slate-800 text-base">
            Gjej Shërbime Shqipëri
          </p>
          <p className="text-slate-400 text-sm mt-1.5 max-w-xs mx-auto leading-relaxed">
            Shërbime lokale, një klikim larg. Gjej profesionistët në qytetin tënd.
          </p>
          <div className="mt-4 h-px w-16 bg-slate-200 mx-auto" />
          <p className="mt-4 text-xs text-slate-300">
            &copy; 2026 Gjej Shërbime Shqipëri
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
