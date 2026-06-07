import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { categories, tools } from '../data/taxonomy';
import { prompts, Prompt } from '../data/prompts';
import AdSlot from '../components/AdSlot';
import { Search, RotateCcw, Copy, Check, ExternalLink, SlidersHorizontal, Eye, Flame } from 'lucide-react';

const categoryColorMap: Record<string, { hex: string; bgClass: string }> = {
  'image-gen': { hex: '#FFE600', bgClass: 'bg-accent' },       // صور
  'writing': { hex: '#00E0D5', bgClass: 'bg-brutal-cyan' },     // كتابة
  'coding': { hex: '#C6FF3D', bgClass: 'bg-brutal-lime' },     // برمجة
  'learning': { hex: '#FF4D8D', bgClass: 'bg-brutal-pink' },     // مذاكرة
  'marketing': { hex: '#FFE600', bgClass: 'bg-accent' },       // تسويق
};

export function getCategoryStyles(catId: string) {
  return categoryColorMap[catId] || { hex: '#FFE600', bgClass: 'bg-accent' };
}

export default function Library() {
  const { language, t } = useLanguage();
  const { 
    user, 
    savePrompt, 
    unsavePrompt, 
    isPromptSaved, 
    addHistory, 
    signInWithGoogle,
    copyCounts,
    incrementCopyCount
  } = useAuth();
  
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const isRtl = language === 'ar';
  const searchInputRef = React.useRef<HTMLInputElement>(null);

  // Focus effect for navigation triggers
  useEffect(() => {
    if (searchParams.get('focus') === 'true') {
      searchInputRef.current?.focus();
      const newParams = new URLSearchParams(searchParams);
      newParams.delete('focus');
      setSearchParams(newParams, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  // Extract params
  const queryParam = searchParams.get('q') || '';
  const categoryParam = searchParams.get('category') || '';
  const toolParam = searchParams.get('tool') || '';
  const difficultyParam = searchParams.get('difficulty') || '';
  const sortParam = searchParams.get('sort') || 'newest';

  const [searchVal, setSearchVal] = useState(queryParam);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    setSearchVal(queryParam);
  }, [queryParam]);

  const updateParams = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  const handleSearchChange = (val: string) => {
    setSearchVal(val);
    updateParams('q', val);
  };

  const handleClearFilters = () => {
    setSearchVal('');
    setSearchParams(new URLSearchParams());
  };

  const handleCopyPrompt = async (text: string, id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    
    // Increment global copy counter (public + works for everyone)
    await incrementCopyCount(id);
    
    // Add to personal user history if logged in
    if (user) {
      addHistory(id).catch(err => console.error("Could not append history: ", err));
    }
    
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  // FILTER LOGIC
  const filteredPrompts = prompts.filter((prompt) => {
    if (queryParam) {
      const q = queryParam.toLowerCase();
      const titleMatch = prompt.title.ar.toLowerCase().includes(q) || prompt.title.en.toLowerCase().includes(q);
      const textMatch = prompt.promptText.toLowerCase().includes(q);
      const tagMatch = prompt.tags.some((tag) => tag.toLowerCase().includes(q));
      if (!titleMatch && !textMatch && !tagMatch) return false;
    }

    if (categoryParam && prompt.category !== categoryParam) {
      return false;
    }

    if (toolParam && prompt.tool !== toolParam) {
      return false;
    }

    if (difficultyParam && prompt.difficulty !== difficultyParam) {
      return false;
    }

    return true;
  });

  // SORT LOGIC
  const sortedPrompts = [...filteredPrompts].sort((a, b) => {
    const timeA = new Date(a.dateAdded).getTime();
    const timeB = new Date(b.dateAdded).getTime();
    return sortParam === 'oldest' ? timeA - timeB : timeB - timeA;
  });

  return (
    <div className="space-y-6 md:space-y-10">
      {/* HEADER SECTION */}
      <div className="border-b-4 border-ink pb-4 md:pb-6 text-start">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter leading-none mb-2">
          {t.navLibrary}
        </h1>
        <p className="text-xs md:text-sm font-bold text-ink/75 leading-relaxed font-sans max-w-3xl">
          {isRtl 
            ? "تصفح مئات الأوامر الإنتاجية المقننة لمختبرات الذكاء الاصطناعي مع قياسات نسخ حية ومباشرة."
            : "Browse hundreds of verified production-grade prompt engines for leading systems with live copy-analytics."}
        </p>
      </div>

      {/* TOP FILTERS: SEARCH BAR + HIDDEN SCROLLBAR CATEGORY CHIPS */}
      <div className="space-y-4">
        {/* Responsive layout-rich search input field */}
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            handleSearchChange(searchVal);
          }}
          className="flex flex-row gap-2.5 w-full"
        >
          <div className="relative flex-1">
            <span className={`absolute inset-y-0 ${isRtl ? 'right-3' : 'left-3'} flex items-center text-ink/70`}>
              <Search size={18} />
            </span>
            <input
              ref={searchInputRef}
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchVal}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full brutal-input py-2.5 md:py-3.5 pl-10 pr-10 text-sm md:text-base font-bold bg-paper"
              style={{ paddingInlineStart: '2.5rem' }}
            />
          </div>
          <button
            type="submit"
            className="brutal-btn bg-ink text-paper hover:bg-accent hover:text-ink text-xs md:text-sm font-black px-4 md:px-6 shrink-0 flex items-center gap-1.5"
            style={{ minHeight: '100%' }}
          >
            <Search size={14} />
            <span>{isRtl ? "بحث" : "SEARCH"}</span>
          </button>
        </form>

        {/* Categories Chips Strip with SCROLLBAR HIDDEN */}
        <div className="relative">
          <div 
            className="flex gap-2 overflow-x-auto pb-1 scrollbar-none snap-x snap-mandatory"
            style={{ 
              scrollbarWidth: 'none', 
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch' 
            }}
          >
            {/* "All" Chip */}
            <button
              onClick={() => updateParams('category', '')}
              className={`snap-start shrink-0 px-4 py-1.5 font-bold uppercase text-xs border-2 border-ink brutal-shadow-sm transition-all duration-75 cursor-pointer ${
                !categoryParam 
                  ? 'bg-ink text-paper translate-y-[1.5px] translate-x-[1.5px] shadow-[1px_1px_0_#0a0a0a]' 
                  : 'bg-paper text-ink hover:bg-accent'
              }`}
            >
              {t.filterAll}
            </button>

            {/* Category Chips */}
            {categories.map((cat) => {
              const isActive = categoryParam === cat.id;
              const styles = getCategoryStyles(cat.id);
              return (
                <button
                  key={cat.id}
                  onClick={() => updateParams('category', cat.id)}
                  className={`snap-start shrink-0 px-4 py-1.5 font-bold text-xs border-2 border-ink brutal-shadow-sm transition-all duration-75 cursor-pointer ${
                    isActive 
                      ? 'bg-ink text-paper translate-y-[1.5px] translate-x-[1.5px] shadow-[1px_1px_0_#0a0a0a]' 
                      : 'hover:opacity-90'
                  }`}
                  style={!isActive ? { backgroundColor: styles.hex, color: '#0A0A0A' } : undefined}
                >
                  {cat.name[language]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dropdowns for refined parameters: Ideal Tools, Difficulties, Sort */}
        <div className="grid grid-cols-3 gap-2.5 md:gap-4 pt-2">
          {/* Tool Selector */}
          <div className="flex flex-col text-start">
            <select
              value={toolParam}
              onChange={(e) => updateParams('tool', e.target.value)}
              className="w-full brutal-input py-1.5 bg-paper text-[11px] md:text-xs font-bold border-r-[8px] border-r-transparent cursor-pointer"
            >
              <option value="">{t.filterTool}</option>
              {tools.map((tl) => (
                <option key={tl.id} value={tl.id}>
                  {tl.name}
                </option>
              ))}
            </select>
          </div>

          {/* Difficulty Dropdown */}
          <div className="flex flex-col text-start">
            <select
              value={difficultyParam}
              onChange={(e) => updateParams('difficulty', e.target.value)}
              className="w-full brutal-input py-1.5 bg-paper text-[11px] md:text-xs font-bold border-r-[8px] border-r-transparent cursor-pointer"
            >
              <option value="">{t.filterDifficulty}</option>
              <option value="beginner">{isRtl ? "مبتدئ" : "Beginner"}</option>
              <option value="intermediate">{isRtl ? "متوسط" : "Intermediate"}</option>
              <option value="advanced">{isRtl ? "متقدم" : "Advanced"}</option>
            </select>
          </div>

          {/* Sorting Dropdown */}
          <div className="flex flex-col text-start">
            <select
              value={sortParam}
              onChange={(e) => updateParams('sort', e.target.value)}
              className="w-full brutal-input py-1.5 bg-paper text-[11px] md:text-xs font-bold border-r-[8px] border-r-transparent cursor-pointer"
            >
              <option value="newest">{t.sortNewest}</option>
              <option value="oldest">{t.sortOldest}</option>
            </select>
          </div>
        </div>
      </div>

      {/* FILTER ACTIVE BREADCRUMBS */}
      {(queryParam || categoryParam || toolParam || difficultyParam) && (
        <div className="flex flex-wrap items-center justify-between gap-3 bg-paper p-3 border-2 border-ink">
          <div className="flex flex-wrap gap-2 items-center text-[11px] font-mono font-bold">
            <span>{isRtl ? "المرشحات النشطة:" : "Active filters:"}</span>
            {queryParam && <span className="bg-ink text-paper px-2 py-0.5 border border-paper">q: {queryParam}</span>}
            {categoryParam && (
              <span className="px-2 py-0.5 border border-ink" style={{ backgroundColor: getCategoryStyles(categoryParam).hex }}>
                cat: {categories.find(c => c.id === categoryParam)?.name[language]}
              </span>
            )}
            {toolParam && <span className="bg-brutal-cyan text-ink px-2 py-0.5 border border-ink">tool: {tools.find(t => t.id === toolParam)?.name}</span>}
            {difficultyParam && <span className="bg-brutal-lime text-ink px-2 py-0.5 border border-ink">diff: {difficultyParam}</span>}
          </div>
          <button
            onClick={handleClearFilters}
            className="flex items-center gap-1 text-[11px] font-bold underline hover:text-accent font-mono cursor-pointer"
          >
            <RotateCcw size={10} />
            <span>{t.clearFilters}</span>
          </button>
        </div>
      )}

      {/* RESULTS COUNT */}
      <div className="flex justify-between items-center text-[10px] md:text-xs font-mono font-bold text-ink/65 pb-2">
        <span>
          {isRtl 
            ? `وجدنا ${sortedPrompts.length} أمر تفعيلي مصفى وموثق` 
            : `Discovered和 ${sortedPrompts.length} verified calibrated templates`}
        </span>
      </div>

      {/* COMPACT BROWSER GRID LAYOUT */}
      {sortedPrompts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 md:gap-5 lg:gap-6">
          {sortedPrompts.map((prompt, index) => {
            const catInfo = categories.find((c) => c.id === prompt.category);
            const styleInfo = getCategoryStyles(prompt.category);
            
            // Get live copy count
            const copyCount = copyCounts[prompt.id] || 0;
            const isCopied = copiedId === prompt.id;

            return (
              <div
                key={prompt.id}
                onClick={() => navigate(`/prompt/${prompt.slug}`)}
                className="brutal-card flex flex-col justify-between p-3.5 md:p-5 bg-paper text-ink hover:cursor-pointer relative group h-full"
              >
                {/* Micro Merchandising Banner (Featured Sticker) */}
                {prompt.featured && (
                  <div className={`absolute top-0 ${isRtl ? 'left-2.5' : 'right-2.5'} -translate-y-1/2 bg-ink text-brutal-lime border border-paper text-[8px] md:text-[9px] font-mono font-black px-1.5 py-0.5 uppercase flex items-center gap-0.5 z-10 brutal-shadow-sm`}>
                    <Flame size={8} className="fill-current text-brutal-pink" />
                    <span>{isRtl ? "رائج" : "HOT"}</span>
                  </div>
                )}

                {/* Card Header essentials only */}
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-1">
                    {/* Category color tag */}
                    {catInfo && (
                      <span 
                        className="text-[9px] font-black uppercase px-1.5 py-0.25 border border-ink font-sans"
                        style={{ backgroundColor: styleInfo.hex, color: '#0A0A0A' }}
                      >
                        {catInfo.name[language].split(' ')[0]} {/* shortened */}
                      </span>
                    )}

                    {/* Tool badge */}
                    <span className="text-[9px] font-mono font-bold px-1.5 py-0.25 bg-[#F3F0E0] border border-ink text-ink/75 uppercase">
                      {prompt.tool}
                    </span>
                  </div>

                  {/* 2-line title clamp */}
                  <h3 className="text-sm md:text-base font-black leading-tight tracking-tight text-ink group-hover:underline text-balance line-clamp-2 pt-1">
                    {prompt.title[language]}
                  </h3>
                </div>

                {/* Footer copy action and copy counter */}
                <div className="flex items-center justify-between border-t border-ink/10 pt-2.5 mt-4">
                  {/* Copy Count badge */}
                  <span className="text-[10px] font-mono font-semibold text-ink/60 flex items-center gap-1">
                    <span className="font-bold text-ink">{copyCount}</span>
                    <span>{isRtl ? "نسخة" : "copies"}</span>
                  </span>

                  {/* Compact Instant Copy Trigger Button */}
                  <button
                    onClick={(e) => handleCopyPrompt(prompt.promptText, prompt.id, e)}
                    className={`brutal-btn p-1.5 rounded-none text-[10px] font-mono font-bold border border-ink flex items-center justify-center gap-1 transition-all ${
                      isCopied ? 'bg-green-400 text-ink' : 'bg-accent hover:bg-ink hover:text-paper text-ink'
                    }`}
                    style={{ padding: '4px 8px', boxShadow: '1.5px 1.5px 0 #0a0a0a' }}
                    aria-label="Copy prompt instantly"
                  >
                    {isCopied ? <Check size={10} /> : <Copy size={10} />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* EMPTY STATE */
        <div className="brutal-card-static bg-paper p-8 text-center flex flex-col items-center justify-center max-w-md mx-auto space-y-4">
          <h3 className="text-xl font-black">{t.noPromptsFound}</h3>
          <p className="text-xs font-semibold text-ink/70 leading-relaxed font-sans">
            {isRtl 
              ? "جرّب كتابة كلمة بحث أخرى أو إلغاء تحديد بعض المرشحات للعثور على صيغ الأوامر المعايرة." 
              : "Try altering vocabulary inputs or clearing category restraints to reveal standard verified templates."}
          </p>
          <button onClick={handleClearFilters} className="brutal-btn brutal-btn-primary py-1.5 px-4 text-xs">
            {t.clearFilters}
          </button>
        </div>
      )}

      {/* LARGE HORIZONTAL ADSLOT UNDER GRID */}
      <AdSlot id="library-footer-banner" type="banner" />
    </div>
  );
}
