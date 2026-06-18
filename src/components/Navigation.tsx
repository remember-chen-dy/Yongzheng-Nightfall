import { Link, useLocation } from "react-router-dom";
import { Scroll, Network, Moon } from "lucide-react";

const navItems = [
  { path: "/", label: "首页", icon: Scroll },
  { path: "/relations", label: "关系图", icon: Network },
  { path: "/night-of-succession", label: "夺嫡夜", icon: Moon }
];

export default function Navigation() {
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-rice-paper/90 backdrop-blur-sm border-b border-cinnabar/10">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded bg-cinnabar text-rice-paper flex items-center justify-center font-display text-xl shadow-gilt transition-transform group-hover:scale-105">
            清
          </div>
          <div className="flex flex-col">
            <span className="font-display text-xl leading-none text-ink">清宫风云</span>
            <span className="text-[10px] text-ink-light tracking-widest leading-none mt-1">雍正朝历史人物志</span>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                  isActive
                    ? "bg-cinnabar text-rice-paper shadow-gilt"
                    : "text-ink-light hover:text-cinnabar hover:bg-cinnabar/5"
                }`}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
