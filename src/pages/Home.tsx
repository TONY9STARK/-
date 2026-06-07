import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { categories } from '../data/taxonomy';
import { prompts } from '../data/prompts';
import AdSlot from '../components/AdSlot';
import { Search, MoveRight, Brain, Copy, Check, ExternalLink, Flame, Star } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

export function CategoryIcon({ name, size = 20, className = "" }: { name: string; size?: number; className?: string }) {
  const IconComponent = (LucideIcons as any)[name] || LucideIcons.Sparkles;
  return <IconComponent size={size} className={className} />;
}

export default function Home() {
  const { language, t } = useLanguage();
  const { user, addHistory, copyCounts, incrementCopyCount } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const isRtl = language === 'ar';

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/prompts?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/prompts');
    }
  };

  const handleCopyPrompt = async (text: string, id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    
    // Increment public counter
    await incrementCopyCount(id);

    // Save history if logged in
    if (user) {
      addHistory(id).catch(err => console.error("Could not append history: ", err));
    }

    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  // Deterministic daily prompt selection logic
  const getDailyIndex = (total: number) => {
    if (total === 0) return 0;
    const now = new Date();
    const dateStr = `${now.getUTCFullYear()}-${now.getUTCMonth() + 1}-${now.getUTCDate()}`;
    let hash = 0;
    for (let i = 0; i < dateStr.length; i++) {
      hash = dateStr.charCodeAt(i) + ((hash << 5) - hash);
    }
    return Math.abs(hash) % total;
  };

  const dailyIndex = getDailyIndex(prompts.length);
  const dailyPrompt = prompts[dailyIndex];
  const dailyPromptCat = categories.find(c => c.id === dailyPrompt.category);
  const dailyCopyCount = copyCounts[dailyPrompt.id] || 0;

  // Sort by date added, take the 4 newest ones
  const latestPrompts = [...prompts]
    .sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime())
    .slice(0, 4);

  return (
    <div className="space-y-12 text-start">
      {/* 1. HERO SECTION */}
      <section className="relative brutal-card bg-accent text-ink px-6 py-12 md:py-20 flex flex-col items-center text-center overflow-hidden">
        {/* Background dotted aesthetic */}
        <div className="absolute inset-0 bg-dot-pattern opacity-10 pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-block bg-paper text-ink border-2 border-ink px-4 py-1.5 font-mono text-xs md:text-sm font-black uppercase tracking-wider brutal-shadow-sm">
            {isRtl ? "⚡ مخزن معتمد بالذكاء الاصطناعي لعام 2026" : "⚡ 100% Verified Prompts Library 2026"}
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-[0.95] text-balance uppercase">
            {t.homeHeroTitle}
          </h1>

          <p className="text-sm md:text-lg font-bold text-ink/80 max-w-2xl mx-auto font-sans leading-relaxed">
            {t.homeHeroSub} <span className="underline decoration-brutal-pink decoration-2">{t.homeHeroDesc}</span>
          </p>

          {/* Prompt search interaction block */}
          <form onSubmit={handleSearchSubmit} className="max-w-xl mx-auto flex flex-col sm:flex-row gap-3 pt-4 w-full">
            <div className="relative flex-1">
              <span className={`absolute inset-y-0 ${isRtl ? 'right-3' : 'left-3'} flex items-center text-ink/60`}>
                <Search size={18} />
              </span>
              <input
                type="text"
                placeholder={t.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full brutal-input py-2.5 md:py-3.5 pl-10 pr-10 text-sm font-bold bg-paper"
                style={{ paddingInlineStart: '2.5rem' }}
              />
            </div>
            <button
              type="submit"
              className="brutal-btn bg-ink text-paper hover:bg-brutal-pink hover:text-ink text-sm font-black shrink-0 px-6 py-2.5"
            >
              {isRtl ? "ابحث الآن" : "SEARCH"}
            </button>
          </form>
        </div>
      </section>

      {/* Reusable Ad Slot after hero */}
      <AdSlot id="home-under-hero" type="horizontal" />

      {/* 2. CATEGORY GRID */}
      <section className="space-y-6" aria-labelledby="category-grid-title">
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <h2 id="category-grid-title" className="text-xl md:text-3xl font-black uppercase tracking-tight">
            {t.homeCatHeader}
          </h2>
          <span className="bg-brutal-pink text-ink border-2 border-ink font-mono text-xs font-bold px-2.5 py-1">
            {categories.length} {isRtl ? "أقسام" : "Categories"}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/prompts?category=${cat.id}`}
              className="group flex flex-col justify-between p-6 brutal-card h-full text-ink"
              style={{ backgroundColor: cat.hexColor }}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-paper p-3 brutal-border brutal-shadow-sm text-ink group-hover:scale-110 group-hover:bg-accent transition-all">
                    <CategoryIcon name={cat.iconName} size={24} />
                  </div>
                  <MoveRight 
                    size={20} 
                    className={`opacity-60 group-hover:opacity-100 transition-all ${
                      isRtl ? 'group-hover:-translate-x-2' : 'group-hover:translate-x-2'
                    }`} 
                  />
                </div>
                <h3 className="text-xl md:text-2xl font-black mb-2 leading-tight">
                  {cat.name[language]}
                </h3>
                <p className="text-xs font-semibold leading-relaxed text-ink/70">
                  {cat.description[language]}
                </p>
              </div>

              <div className="border-t border-ink/20 mt-6 pt-4 flex justify-between items-center text-xs font-mono font-bold">
                <span>{isRtl ? "تصفح الأوامر" : "EXPLORE PROMPTS"}</span>
                <span className="bg-paper text-ink brutal-border brutal-shadow-sm px-2 py-0.5 text-[10px]">
                  {prompts.filter((p) => p.category === cat.id).length} {isRtl ? "أوامر" : "items"}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* PROMPT OF THE DAY */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <h2 className="text-xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-2">
            <span className="text-brutal-pink">⭐</span> {t.promptOfTheDay}
          </h2>
        </div>
        <div 
          onClick={() => navigate(`/prompt/${dailyPrompt.slug}`)}
          className="brutal-card bg-paper hover:translate-y-[2px] hover:translate-x-[2px] transition-all duration-100 hover:shadow-[4px_4px_0_#0a0a0a] hover:cursor-pointer p-5 md:p-8 flex flex-col md:flex-row justify-between gap-6 border-2 border-ink relative overflow-hidden"
        >
          {dailyPromptCat && (
            <div className="absolute top-0 right-0 left-0 h-1.5" style={{ backgroundColor: dailyPromptCat.hexColor }} />
          )}
          <div className="flex-grow space-y-4">
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="bg-brutal-cyan text-ink border-2 border-ink text-xs font-black uppercase px-2.5 py-1 font-mono brutal-shadow-sm">
                {dailyPromptCat?.name[language]}
              </span>
              <span className="bg-brutal-lime text-ink border-2 border-ink text-[10px] font-black uppercase px-2 py-0.5 font-mono">
                {dailyPrompt.tool}
              </span>
              <span className="bg-brutal-pink text-ink border-2 border-ink text-[10px] font-black uppercase px-2 py-0.5 font-mono">
                {dailyPrompt.difficulty}
              </span>
              <span className="bg-ink text-brutal-lime border border-ink text-[10px] font-bold px-2 py-0.5 font-mono">
                {dailyCopyCount} {isRtl ? "نسخة" : "copies"}
              </span>
            </div>
            
            <h3 className="text-xl md:text-3xl font-black text-ink uppercase tracking-tight leading-snug">
              {dailyPrompt.title[language]}
            </h3>
            
            <p className="text-xs md:text-sm font-semibold text-ink/75 leading-relaxed font-sans line-clamp-3">
              {dailyPrompt.promptNote ? dailyPrompt.promptNote[language] : dailyPrompt.bestToolReason[language]}
            </p>

            <div className="bg-[#f0ecd5] border border-ink p-4 font-mono text-[11px] md:text-xs text-ink/80 rounded brutal-shadow-sm max-h-[140px] overflow-hidden relative">
              <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#f0ecd5] to-transparent pointer-events-none" />
              <code>{dailyPrompt.promptText}</code>
            </div>
          </div>

          <div className="flex flex-col justify-end shrink-0 md:w-56 gap-3">
            <div className="hidden md:block text-start border-l-2 border-ink pl-4 py-1 space-y-1">
              <span className="text-xs font-mono font-bold text-ink/50 uppercase block">{t.dateAddedLabel}</span>
              <span className="text-sm font-bold font-sans block">{new Date(dailyPrompt.dateAdded).toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            </div>
            
            <div className="flex flex-col gap-2.5 pt-4 md:pt-0">
              <button
                type="button"
                onClick={(e) => handleCopyPrompt(dailyPrompt.promptText, dailyPrompt.id, e)}
                className={`brutal-btn w-full ${copiedId === dailyPrompt.id ? 'bg-brutal-lime text-ink' : 'bg-brutal-yellow text-ink'} hover:bg-ink hover:text-paper text-xs font-black uppercase py-2 text-center flex items-center justify-center gap-2`}
              >
                {copiedId === dailyPrompt.id ? <Check size={16} /> : <Copy size={16} />}
                <span>{copiedId === dailyPrompt.id ? t.copiedSuccess : t.copyBtn}</span>
              </button>
              
              <Link
                to={`/prompt/${dailyPrompt.slug}`}
                className="brutal-btn w-full bg-paper text-ink hover:bg-ink hover:text-paper text-xs font-black uppercase py-2 text-center block"
              >
                {t.viewPromptDetails}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. COMPACT IQ TEST ADVERTISING STRIP */}
      <section className="brutal-card bg-ink text-paper p-6 md:p-10 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Background microtexture stripe details */}
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none" 
          style={{
            backgroundImage: 'repeating-linear-gradient(-45deg, #FFFDF5 0px, #FFFDF5 10px, transparent 10px, transparent 20px)'
          }}
        />

        <div className="relative z-10 space-y-3 text-start max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-accent text-ink border border-paper px-3 py-1 font-mono text-xs font-black uppercase brutal-shadow-sm">
            <Brain size={14} className="animate-bounce" />
            <span>{isRtl ? "خاصية إضافية ترفيهية" : "BONUS RECREATIONAL FEATURE"}</span>
          </div>
          <h2 className="text-xl md:text-3xl font-black text-accent uppercase tracking-tight leading-none text-balance">
            {t.homeIqBannerTitle}
          </h2>
          <p className="text-xs md:text-sm font-semibold text-gray-300 leading-relaxed font-sans text-balance">
            {t.homeIqBannerText}
          </p>
        </div>

        <Link
          to="/iq-test"
          className="relative z-10 brutal-btn bg-accent text-ink hover:bg-brutal-pink hover:text-ink text-xs md:text-sm font-black uppercase shrink-0 px-6 py-3"
        >
          {t.homeIqBannerBtn}
        </Link>
      </section>

      {/* 4. LATEST PROMPTS GRID */}
      <section className="space-y-6" aria-labelledby="latest-prompts-title">
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <h2 id="latest-prompts-title" className="text-xl md:text-3xl font-black uppercase tracking-tight">
            {t.homeLatestHeader}
          </h2>
          <Link
            to="/prompts"
            className="text-xs font-bold bg-accent hover:bg-ink hover:text-accent brutal-border px-3 py-1.5 transition-colors text-ink font-mono uppercase"
          >
            {t.viewAllPrompts}
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {latestPrompts.map((prompt) => {
            const catInfo = categories.find((c) => c.id === prompt.category);
            const isCopied = copiedId === prompt.id;
            const promptCopyCount = copyCounts[prompt.id] || 0;

            return (
              <div
                key={prompt.id}
                className="brutal-card flex flex-col justify-between p-6 bg-paper text-ink space-y-4 cursor-pointer relative"
                onClick={() => navigate(`/prompt/${prompt.slug}`)}
              >
                {/* Ribbon decoration for featured elements */}
                {prompt.featured && (
                  <div className={`absolute top-0 ${isRtl ? 'left-4' : 'right-4'} -translate-y-[10px] bg-brutal-pink text-paper border border-ink text-[10px] font-mono font-bold px-2 py-0.5 uppercase flex items-center gap-1 brutal-shadow-sm z-10`}>
                    <Star size={10} fill="currentColor" />
                    <span>{isRtl ? "مميز" : "FEATURED"}</span>
                  </div>
                )}

                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    {catInfo && (
                      <span className={`text-[11px] font-mono font-extrabold px-2 py-0.5 border border-ink brutal-shadow-sm text-ink ${catInfo.colorClass}`}>
                        {catInfo.name[language]}
                      </span>
                    )}
                    <span className="text-[11px] font-mono font-extrabold px-2 py-0.5 bg-paper border border-ink brutal-shadow-sm text-ink uppercase">
                      {prompt.tool.toUpperCase()}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-ink/75 flex items-center gap-1">
                      🔥 <span className="font-extrabold text-ink">{promptCopyCount}</span> {isRtl ? "نسخ" : "copies"}
                    </span>
                  </div>

                  <h3 className="text-lg md:text-xl font-black mb-2 hover:underline">
                    {prompt.title[language]}
                  </h3>

                  {/* Mono-spaced truncated prompt frame for tactile UX feel */}
                  <div className="bg-ink text-paper p-3 brutal-border text-xs font-mono rounded-none relative overflow-hidden group/text max-h-[110px]">
                    <p className="line-clamp-3 text-gray-350 pointer-events-none break-all">
                      {prompt.promptText}
                    </p>
                    <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-80 pointer-events-none" />
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-ink/10 pt-4 mt-auto">
                  {/* Copy Trigger */}
                  <button
                    onClick={(e) => handleCopyPrompt(prompt.promptText, prompt.id, e)}
                    className={`brutal-btn text-xs font-mono font-bold px-3 py-1.5 uppercase flex items-center gap-1.5 brutal-shadow-sm ${
                      isCopied ? 'bg-green-400 font-extrabold' : 'bg-brutal-cyan hover:bg-ink hover:text-paper'
                    }`}
                    style={{ padding: '0.45rem 0.75rem' }}
                    aria-label="Copy prompt content"
                  >
                    {isCopied ? (
                      <>
                        <Check size={14} />
                        <span>{t.copiedSuccess}</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        <span>{t.copyBtn}</span>
                      </>
                    )}
                  </button>

                  <span className="inline-flex items-center gap-1 text-xs font-mono font-bold underline hover:text-accent">
                    <span>{isRtl ? "التفاصيل" : "VIEW DETAILS"}</span>
                    <ExternalLink size={12} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
