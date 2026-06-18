import { ScrollText } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-indigo-qing text-rice-paper/80 py-12 mt-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-cinnabar text-rice-paper flex items-center justify-center font-display text-xl">
              清
            </div>
            <div>
              <h3 className="font-display text-xl text-rice-paper">清宫风云</h3>
              <p className="text-xs text-rice-paper/60">以史为鉴，可知兴替</p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <ScrollText size={16} className="text-gilt" />
            <span>本网站内容基于公开历史资料整理，仅供学习交流</span>
          </div>
        </div>

        <div className="border-t border-rice-paper/10 mt-8 pt-8 text-center text-xs text-rice-paper/50">
          <p>© 清宫风云 · 雍正朝历史人物志</p>
        </div>
      </div>
    </footer>
  );
}
