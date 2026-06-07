import React, {useState} from 'react';
import {useParams, Link, useNavigate} from 'react-router-dom';
import {useLanguage} from '../context/LanguageContext';
import {categories} from '../data/taxonomy';
import {prompts} from '../data/prompts';
import {CategoryIcon} from './Home';
import AdSlot from '../components/AdSlot';
import {ArrowLeft, ArrowRight, Copy, Check, ExternalLink, Calendar, Star} from 'lucide-react';

export default function CategoryDetail() {
  const {slug} = useParams<{slug: string}>();
  const {language, t} = useLanguage();
  const navigate = useNavigate();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const isRtl = language === 'ar';

  // Find Category info
  const cat = categories.find((c) => c.id === slug);

  if (!cat) {
    return (
      <div className="brutal-card-static bg-paper p-12 text-center flex flex-col items-center justify-center max-w-xl mx-auto space-y-6">
        <div className="bg-brutal-pink text-paper p-4 brutal-border brutal-shadow-sm font-mono text-3xl font-black">
          404
        </div>
        <h2 className="text-2xl font-black">
          {isRtl ? "الفئة غير موجودة" : "Category Taxonomy Not Found"}
        </h2>
        <p className="text-sm font-semibold text-ink/70 leading-relaxed max-w-sm">
          {isRtl 
            ? "الفئة التي تبحث عنها غير معرفة لدينا حالياً. يمكنك تصفح دليل الأقسام الرئيسي." 
            : "The category slug does not match any items in our taxonomy configuration. Please look up active sections."}
        </p>
        <Link to="/" className="brutal-btn brutal-btn-primary">
          {isRtl ? "العودة للرئيسية" : "Go Home"}
        </Link>
      </div>
    );
  }

  // Filter prompts matching category ID
  const catPrompts = prompts.filter((p) => p.category === cat.id);

  const handleCopyPrompt = (text: string, id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  return (
    <div className="space-y-8 text-start">
      {/* 1. BACK LINK ROW */}
      <div className="flex items-center">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono text-xs font-black uppercase brutal-btn bg-paper px-3 py-1.5 brutal-shadow-sm hover:bg-accent"
        >
          {isRtl ? <ArrowRight size={14} /> : <ArrowLeft size={14} />}
          <span>{isRtl ? "العودة للرئيسية" : "Back to Home"}</span>
        </Link>
      </div>

      {/* 2. CATEGORY INFOCARD LEADER */}
      <div
        className="brutal-card bg-paper p-6 md:p-10 text-ink relative overflow-hidden"
        style={{ backgroundColor: cat.hexColor }}
      >
        <div className="absolute inset-0 bg-dot-pattern opacity-10 pointer-events-none" />
        
        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="bg-paper p-4 brutal-border brutal-shadow-sm text-ink self-start sm:self-center shrink-0">
            <CategoryIcon name={cat.iconName} size={36} />
          </div>
          <div className="space-y-3">
            <h1 className="text-4xl md:text-6xl font-black leading-none uppercase tracking-tighter">
              {cat.name[language]}
            </h1>
            <p className="text-sm md:text-base font-bold text-ink/80 max-w-2xl leading-relaxed font-sans">
              {cat.description[language]}
            </p>
          </div>
        </div>
      </div>

      <AdSlot id={`category-${slug}-top`} type="horizontal" />

      {/* 3. PROMPTS UNDER THIS CATEGORY TEXT */}
      <div className="flex justify-between items-center border-b-3 border-ink pb-3 pt-4">
        <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight">
          {t.promptsInCategory}
        </h2>
        <span className="font-mono text-xs font-bold bg-accent brutal-border px-3 py-1 brutal-shadow-sm text-ink">
          {catPrompts.length} {isRtl ? "أوامر مدرجة" : "Prompts listed"}
        </span>
      </div>

      {/* 4. PROMPTS LISTING */}
      {catPrompts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {catPrompts.map((prompt) => {
            const isCopied = copiedId === prompt.id;
            return (
              <div
                key={prompt.id}
                onClick={() => navigate(`/prompt/${prompt.slug}`)}
                className="brutal-card flex flex-col justify-between p-6 bg-paper text-ink space-y-4 cursor-pointer relative"
              >
                {prompt.featured && (
                  <div className={`absolute top-0 ${isRtl ? 'left-4' : 'right-4'} -translate-y-[12px] bg-brutal-pink text-paper border-2 border-ink text-[10px] font-mono font-bold px-2 py-0.5 uppercase flex items-center gap-1 brutal-shadow-sm`}>
                    <Star size={10} fill="currentColor" />
                    <span>{isRtl ? "مميز" : "FEATURED"}</span>
                  </div>
                )}

                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="text-[11px] font-mono font-extrabold px-2 py-0.5 bg-paper border-2 border-ink text-ink uppercase">
                      {prompt.tool.toUpperCase()}
                    </span>
                    <span className={`text-[10px] font-mono font-bold px-1.5 py-0.25 ${
                      prompt.difficulty === 'beginner' ? 'text-green-600' : prompt.difficulty === 'intermediate' ? 'text-blue-600' : 'text-red-600'
                    }`}>
                      ● {prompt.difficulty.toUpperCase()}
                    </span>
                  </div>

                  <h3 className="text-lg md:text-xl font-black mb-2 hover:underline">
                    {prompt.title[language]}
                  </h3>

                  {/* Code frame preview */}
                  <div className="bg-ink text-paper p-3 brutal-border text-xs font-mono rounded-none relative overflow-hidden group/text max-h-[110px]">
                    <p className="line-clamp-3 text-gray-300 pointer-events-none break-all">
                      {prompt.promptText}
                    </p>
                    <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-80 pointer-events-none" />
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-ink/10 pt-4 mt-auto">
                  <button
                    onClick={(e) => handleCopyPrompt(prompt.promptText, prompt.id, e)}
                    className={`brutal-btn text-xs font-mono font-bold px-3 py-1.5 uppercase flex items-center gap-1.5 brutal-shadow-sm ${
                      isCopied ? 'bg-green-400' : 'bg-brutal-cyan hover:bg-ink hover:text-paper'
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
      ) : (
        /* Empty category section */
        <div className="brutal-card-static bg-paper p-10 text-center flex flex-col items-center justify-center max-w-md mx-auto space-y-4">
          <p className="font-semibold text-ink/70">
            {isRtl 
              ? "لا توجد أي أوامر تفصيلية مضافة في هذه الفئة حالياً. نعتذر لك وسنقوم بإضافة محتوى قريباً!" 
              : "No specific prompt blueprints are present in this category catalog yet. Check back shortly!"}
          </p>
          <Link to="/prompts" className="brutal-btn brutal-btn-primary text-xs py-1.5 px-3">
            {isRtl ? "مشاهدة جميع الأوامر" : "Browse All Prompts"}
          </Link>
        </div>
      )}
    </div>
  );
}
