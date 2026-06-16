import { useEffect, useRef, useState } from "react";
import { 
  ChevronLeft, ChevronRight, Copy, Monitor, PanelLeft, Plus, 
  RotateCw, Share, Sparkles, Grid, Compass, Layers, ListTodo 
} from "lucide-react";
import { Logo } from "./Logo";

export function DashboardMockup() {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [height, setHeight] = useState(0);
  const DESIGN_WIDTH = 896;

  useEffect(() => {
    if (!containerRef.current || !innerRef.current) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const containerWidth = entry.contentRect.width;
        const newScale = containerWidth / DESIGN_WIDTH;
        setScale(newScale);
        if (innerRef.current) {
          setHeight(innerRef.current.offsetHeight * newScale);
        }
      }
    });

    observer.observe(containerRef.current);
    
    // Initial scale
    const initialScale = containerRef.current.clientWidth / DESIGN_WIDTH;
    setScale(initialScale);
    if (innerRef.current) {
      setHeight(innerRef.current.offsetHeight * initialScale);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div 
      className="animate-hero-rise [animation-delay:620ms] relative z-0 w-[92%] sm:w-[84%] lg:w-[72%] max-w-4xl mx-auto shrink-0 -mb-10 sm:-mb-20 lg:-mb-32"
      ref={containerRef}
      style={{ height: height > 0 ? height : 'auto' }}
    >
      <div 
        ref={innerRef}
        style={{
          width: DESIGN_WIDTH,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
        className="absolute top-0 left-0"
      >
        <div className="rounded-t-2xl overflow-hidden bg-[#1a1a1c] shadow-[0_-20px_80px_rgba(0,0,0,0.35)] ring-1 ring-white/10 text-left flex flex-col">
          {/* Title bar */}
          <div className="bg-[#242427] border-b border-white/5 px-4 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
              </div>
              <div className="flex items-center gap-3">
                <PanelLeft className="w-3.5 h-3.5 text-white/40" />
                <div className="flex items-center gap-2">
                  <ChevronLeft className="w-3.5 h-3.5 text-white/40" />
                  <ChevronRight className="w-3.5 h-3.5 text-white/25" />
                </div>
              </div>
            </div>
            
            <div className="flex-1 flex justify-center max-w-md mx-4">
              <div className="flex items-center gap-2 bg-[#1a1a1c] rounded-md px-6 py-1 w-full max-w-xs justify-center hover:bg-[#1a1a1c]/80 transition-colors cursor-default">
                <Monitor className="w-2.5 h-2.5 text-white/40" />
                <span className="text-[10px] text-white/60 text-center tracking-wide font-medium">questly.ai</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <RotateCw className="w-3.5 h-3.5 text-white/40" />
              <Share className="w-3.5 h-3.5 text-white/40" />
              <Plus className="w-3.5 h-3.5 text-white/40" />
              <Copy className="w-3.5 h-3.5 text-white/40" />
            </div>
          </div>

          <div className="flex min-h-[480px]">
            {/* Sidebar */}
            <div className="w-[22%] border-r border-white/5 bg-[#1e1e21] px-3 py-3.5 flex flex-col shrink-0">
              <div className="flex items-center justify-between mb-6 px-1">
                <Logo className="w-4 h-4 text-white/70" />
                <Grid className="w-3.5 h-3.5 text-white/30" />
              </div>
              
              <div className="flex items-center gap-2 border border-white/5 bg-white/[0.02] rounded-lg px-2 py-1.5 mb-6">
                <div className="w-4 h-4 rounded bg-[#e8553f] flex items-center justify-center text-[8px] font-bold text-white tracking-widest">
                  C
                </div>
                <span className="text-[10px] text-white/80 font-medium">CareNest</span>
              </div>

              <div className="flex space-y-1 flex-col">
                <div className="flex items-center gap-2.5 px-2 py-1.5 rounded-md hover:bg-white/5 text-white/60 cursor-pointer">
                  <Compass className="w-3.5 h-3.5" />
                  <span className="text-[10px] font-medium tracking-wide">Uncover</span>
                </div>
                <div className="flex items-center gap-2.5 px-2 py-1.5 rounded-md hover:bg-white/5 text-white/60 cursor-pointer">
                  <Layers className="w-3.5 h-3.5" />
                  <span className="text-[10px] font-medium tracking-wide">Subjects</span>
                </div>
                <div className="flex items-center gap-2.5 px-2 py-1.5 rounded-md bg-white/5 text-white/90 cursor-pointer">
                  <ListTodo className="w-3.5 h-3.5" />
                  <span className="text-[10px] font-medium tracking-wide">Inbox</span>
                </div>
              </div>
              
              <div className="mt-8">
                <div className="px-2 mb-3 text-[9px] font-bold tracking-wider text-white/30 uppercase">Ready to Release</div>
                <div className="space-y-1">
                  {[
                    "Safe bathing tips",
                    "Finding home aides",
                    "Cost of elder care"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-white/5 cursor-pointer">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#28c840]/70" />
                      <span className="text-[10px] text-white/60 truncate tracking-wide">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 bg-[#1a1a1c] p-8 pb-12">
              <div className="flex items-start justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#e8553f] flex items-center justify-center text-sm font-bold text-white shadow-inner">
                    C
                  </div>
                  <div>
                    <h2 className="text-sm font-medium text-white tracking-wide">CareNest</h2>
                    <p className="text-[10px] text-white/45 mt-0.5 font-medium tracking-wide">Workspace Overview</p>
                  </div>
                </div>
                <button className="flex items-center gap-1.5 bg-white/10 hover:bg-white/15 text-white px-3 py-1.5 rounded-md transition-colors border border-white/5 ring-1 ring-black/20 text-xs font-medium tracking-wide">
                  <Sparkles className="w-3 h-3" />
                  Generate
                </button>
              </div>

              {/* Stats grid */}
              <div className="grid grid-cols-4 divide-x divide-white/5 rounded-xl bg-white/[0.03] ring-1 ring-white/5 mb-8">
                {[
                  { label: "RELEASED", value: "62", suffix: "Posts indexed" },
                  { label: "BREADTH", value: "12", suffix: "Subject groups" },
                  { label: "REMAINING", value: "412", suffix: "Ready to draft" },
                  { label: "MAX REACH", value: "3,156,200", suffix: "Searches a month" }
                ].map((stat, i) => (
                  <div key={i} className="p-4 flex flex-col justify-between gap-3">
                    <div className="text-[8px] tracking-wider text-white/35 font-bold uppercase">{stat.label}</div>
                    <div>
                      <div className="text-xl font-medium text-white tracking-tight">{stat.value}</div>
                      <div className="text-[9px] text-white/35 mt-1 font-medium tracking-wide">{stat.suffix}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Subject cards */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                {["Elder Care", "Mobility", "Home Safety"].map((sub, i) => (
                  <div key={i} className="rounded-lg bg-white/[0.03] ring-1 ring-white/5 p-4 py-5 hover:bg-white/[0.04] transition-colors cursor-pointer flex flex-col gap-3">
                    <h3 className="text-[11px] font-medium text-white/80 tracking-wide">{sub}</h3>
                    <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-white/20 rounded-full" style={{ width: `${60 - i * 15}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Drafting inbox */}
              <div className="bg-white/[0.02] border border-white/5 rounded-xl overflow-hidden">
                <div className="grid grid-cols-[2fr_1fr_1fr_1fr] gap-4 px-5 py-2.5 border-b border-white/5 text-[9px] font-bold tracking-wider text-white/30 uppercase bg-white/[0.01]">
                  <div>Question</div>
                  <div>Volume</div>
                  <div>Difficulty</div>
                  <div>Status</div>
                </div>
                <div className="divide-y divide-white/5">
                  {[
                    { q: "What is the best wheelchair for outdoors?", v: "14,200", d: "Medium", s: "Drafting", c: "text-[#febc2e]/80" },
                    { q: "How much does home nursing cost?", v: "8,500", d: "Hard", s: "Scheduled", c: "text-white/40" },
                    { q: "Signs it's time for assisted living", v: "22,000", d: "Hard", s: "Scheduled", c: "text-white/40" },
                    { q: "Medicare coverage for walkers", v: "12,400", d: "Easy", s: "Scheduled", c: "text-white/40" },
                  ].map((row, i) => (
                    <div key={i} className="grid grid-cols-[2fr_1fr_1fr_1fr] gap-4 px-5 py-3 text-[11px] items-center hover:bg-white/[0.01] transition-colors">
                      <div className="text-white/80 font-medium truncate pr-4 tracking-wide">{row.q}</div>
                      <div className="text-white/50 tracking-wide">{row.v}</div>
                      <div className="text-white/50 tracking-wide">{row.d}</div>
                      <div className={`font-medium tracking-wide ${row.c}`}>{row.s}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
