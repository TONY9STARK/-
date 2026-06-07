import {useState, useEffect} from 'react';
import {useParams, Link, useNavigate} from 'react-router-dom';
import {useLanguage} from '../context/LanguageContext';
import {useAuth} from '../context/AuthContext';
import {prompts, Prompt} from '../data/prompts';
import {categories, tools} from '../data/taxonomy';
import AdSlot from '../components/AdSlot';
import {Copy, Check, ArrowLeft, ArrowRight, ExternalLink, Calendar, Star, HelpCircle, Layers, Award, Tag} from 'lucide-react';

export default function PromptDetail() {
  const {slug} = useParams<{slug: string}>();
  const {language, t} = useLanguage();
  const {user, savePrompt, unsavePrompt, isPromptSaved, addHistory, signInWithGoogle, copyCounts, incrementCopyCount} = useAuth();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const isRtl = language === 'ar';

  // Find the requested prompt
  const prompt = prompts.find((p) => p.slug === slug);

  // Synchronously update browser metadata & inject rich JSON-LD markup
  useEffect(() => {
    if (prompt) {
      const activeTitle = prompt.title[language];
      const activeDesc = `${prompt.title[language]} - ${prompt.exampleOutput[language].slice(0, 140)}...`;
      
      // Update DOM titles & descriptions
      document.title = `${activeTitle} | ${t.appName}`;
      
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', activeDesc);
      } else {
        const meta = document.createElement('meta');
        meta.name = "description";
        meta.content = activeDesc;
        document.head.appendChild(meta);
      }

      // Sync JSON-LD structured schema script
      const scriptId = 'prompt-jsonld';
      const oldScript = document.getElementById(scriptId);
      if (oldScript) {
        oldScript.remove();
      }

      const script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.innerHTML = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareSourceCode",
        "name": activeTitle,
        "description": prompt.exampleOutput[language],
        "programmingLanguage": "Natural Language Prompt",
        "codeSampleType": "AI Generative Prompt Blueprint",
        "text": prompt.promptText,
        "dateCreated": prompt.dateAdded,
        "author": {
          "@type": "Organization",
          "name": "AI Prompt Vault",
          "url": window.location.origin
        },
        "isPartOf": {
          "@type": "WebSite",
          "name": "AI Prompt Vault",
          "url": window.location.origin
        }
      });
      document.head.appendChild(script);
    }
    
    return () => {
      const oldScript = document.getElementById('prompt-jsonld');
      if (oldScript) oldScript.remove();
    };
  }, [prompt, language, t.appName]);

  if (!prompt) {
    // Elegant 404 block for non-existent prompts
    return (
      <div className="brutal-card-static bg-paper p-12 text-center flex flex-col items-center justify-center max-w-xl mx-auto space-y-6">
        <div className="bg-brutal-pink text-paper p-4 brutal-border brutal-shadow-sm font-mono text-3xl font-black">
          404
        </div>
        <h2 className="text-2xl font-black">
          {isRtl ? "لم يتم العثور على هذا الأمر" : "Prompt Blueprint Not Found"}
        </h2>
        <p className="text-sm font-semibold text-ink/70 leading-relaxed max-w-sm">
          {isRtl 
            ? "يبدو أنك تتبّعت رابطًا قديمًا أو غير مفعل. ابحث مجددًا في قائمة الأوامر المعتمدة لدينا." 
            : "The page you requested does not exist or has been archived. Check our active library."}
        </p>
        <Link to="/prompts" className="brutal-btn brutal-btn-primary">
          {isRtl ? "العودة للمكتبة" : "Return to Library"}
        </Link>
      </div>
    );
  }

  // Find Category and Tool objects
  const categoryInfo = categories.find((c) => c.id === prompt.category);
  const toolInfo = tools.find((tl) => tl.id === prompt.tool);

  // Copy Clipboard Helper
  const handleCopy = async () => {
    navigator.clipboard.writeText(prompt.promptText);
    setCopied(true);
    await incrementCopyCount(prompt.id);
    if (user) {
      addHistory(prompt.id).catch(err => console.error("Could not append history: ", err));
    }
    setTimeout(() => setCopied(false), 2000);
  };

  // Find Related Prompts under the same category, excluding active item
  const relatedPrompts = prompts
    .filter((p) => p.category === prompt.category && p.id !== prompt.id)
    .slice(0, 3);

  const formattedDate = new Date(prompt.dateAdded).toLocaleDateString(
    language === 'ar' ? 'ar-EG' : 'en-US',
    { year: 'numeric', month: 'long', day: 'numeric' }
  );

  return (
    <div className="space-y-8 text-start">
      {/* 1. BACK BUTTON ROW */}
      <div className="flex items-center">
        <Link
          to="/prompts"
          className="inline-flex items-center gap-2 font-mono text-xs font-black uppercase brutal-btn bg-paper px-3 py-1.5 brutal-shadow-sm hover:bg-accent"
        >
          {isRtl ? <ArrowRight size={14} /> : <ArrowLeft size={14} />}
          <span>{isRtl ? "العودة للمكتبة" : "Back to Library"}</span>
        </Link>
      </div>

      {/* 2. DUAL-COLUMN LAYOUT: MAIN CONTENT & SIDEBAR METADATA */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: PRIMARY ANCHORS */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* TITLE & CATEGORIES */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              {categoryInfo && (
                <Link
                  to={`/category/${categoryInfo.id}`}
                  className={`text-xs font-mono font-bold px-3 py-1 border-2 border-ink brutal-shadow-sm text-ink ${categoryInfo.colorClass}`}
                >
                  {categoryInfo.name[language]}
                </Link>
              )}
              <span className="text-xs font-mono font-bold px-3 py-1 bg-paper border-2 border-ink brutal-shadow-sm text-ink uppercase">
                {prompt.tool.toUpperCase()}
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-black leading-none text-balance tracking-tighter uppercase">
              {prompt.title[language]}
            </h1>
          </div>

          {/* THE CORE COPY BLOCK */}
          <div className="brutal-card-static bg-ink text-paper p-6 relative overflow-hidden brutal-shadow">
            {/* Visual background details */}
            <div className="absolute top-0 right-0 left-0 bg-[#1A1A1A] text-gray-400 font-mono text-[10px] uppercase px-4 py-2 flex justify-between tracking-wider border-b border-gray-800">
              <span>{isRtl ? "توجيه مدقق ومقنن للاستنساخ" : "CALIBRATED COPYABLE PROMPT BLUEPRINT"}</span>
              <span>UTF-8</span>
            </div>

            <div className="pt-6 pb-2">
              <pre className="font-space-mono text-sm md:text-base whitespace-pre-wrap break-all text-lime-400 font-bold leading-relaxed selection:bg-accent selection:text-ink max-h-[350px] overflow-y-auto pr-3 scrollbar-thin">
                {prompt.promptText}
              </pre>
            </div>

            {/* Note attached to the prompt box */}
            {prompt.promptNote && (
              <div className="mt-4 pt-4 border-t border-gray-800 text-xs text-start text-gray-400 flex gap-2">
                <span className="font-bold text-accent shrink-0">{t.noteLabel}</span>
                <p className="italic font-sans">{prompt.promptNote[language]}</p>
              </div>
            )}

            {/* Giant Brutalist Action Copy Trigger */}
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleCopy}
                className={`flex-1 brutal-btn text-sm font-mono font-black py-3.5 uppercase flex items-center justify-center gap-2 brutal-shadow-sm cursor-pointer ${
                  copied ? 'bg-green-400 text-ink' : 'bg-accent text-ink hover:bg-paper hover:text-ink'
                }`}
                style={{ padding: '0.85rem 1.5rem' }}
              >
                {copied ? <Check size={18} /> : <Copy size={18} />}
                <span>{copied ? t.copiedSuccess : t.copyBtn}</span>
              </button>

              <button
                type="button"
                onClick={user ? (isPromptSaved(prompt.id) ? () => unsavePrompt(prompt.id) : () => savePrompt(prompt.id)) : signInWithGoogle}
                className={`brutal-btn text-sm font-mono font-black py-3.5 px-6 uppercase flex items-center justify-center gap-2 brutal-shadow-sm cursor-pointer ${
                  user && isPromptSaved(prompt.id) ? 'bg-brutal-lime text-ink' : 'bg-brutal-yellow text-ink hover:bg-paper'
                }`}
              >
                <Star size={18} className={user && isPromptSaved(prompt.id) ? 'fill-current text-ink' : ''} />
                <span>{user && isPromptSaved(prompt.id) ? t.savedToProfile : t.saveToProfile}</span>
              </button>
              
              {toolInfo && (
                <a
                  href={toolInfo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-btn bg-paper text-ink hover:bg-brutal-pink hover:text-ink text-sm font-black flex items-center justify-center gap-1.5 px-6"
                >
                  <span>{t.visitToolBtn}</span>
                  <ExternalLink size={14} />
                </a>
              )}
            </div>
          </div>

          {/* HIGH CONVERTING ADSLOT PLACEHOLDER IN MID PAGE */}
          <AdSlot id="prompts-detail-mid" type="banner" />

          {/* HOW TO USE STEP BY STEP */}
          <div className="brutal-card-static bg-paper p-6 space-y-4">
            <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight flex items-center gap-2 border-b-3 border-ink pb-2">
              <HelpCircle size={22} className="text-brutal-pink" />
              <span>{t.howToUseTitle}</span>
            </h3>
            <ol className="space-y-4 pl-0 list-none">
              {prompt.howToUse[language].map((step, idx) => (
                <li key={idx} className="flex gap-4 items-start">
                  <span className="bg-accent text-ink border-3 border-ink font-mono font-black text-sm w-8 h-8 rounded-none flex items-center justify-center shrink-0 brutal-shadow-sm">
                    {idx + 1}
                  </span>
                  <p className="text-sm md:text-base font-semibold leading-relaxed pt-0.5 font-sans">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* DUAL BLOCKS: BEST TOOL REASONING & ORIGINAL SPEC OUTPUTS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Best Tool Section */}
            <div className="brutal-card-static bg-paper p-6 space-y-3 h-full">
              <h4 className="text-lg font-black uppercase tracking-tight flex items-center gap-2 border-b border-ink/20 pb-1 text-ink">
                <Award size={18} className="text-brutal-cyan" />
                <span>{t.bestToolTitle}</span>
              </h4>
              <p className="text-xs md:text-sm font-semibold leading-relaxed font-sans text-ink/80">
                {prompt.bestToolReason[language]}
              </p>
              {toolInfo && (
                <div className="bg-accent/20 p-3 brutal-border border-ink text-xs font-semibold leading-relaxed font-mono">
                  💡 {toolInfo.name}: {toolInfo.note[language]}
                </div>
              )}
            </div>

            {/* Example Output Section */}
            <div className="brutal-card-static bg-paper p-6 space-y-3 h-full">
              <h4 className="text-lg font-black uppercase tracking-tight flex items-center gap-2 border-b border-ink/20 pb-1 text-ink">
                <Layers size={18} className="text-brutal-lime" />
                <span>{t.exampleOutputTitle}</span>
              </h4>
              <p className="text-xs md:text-sm font-semibold leading-relaxed font-sans text-ink/80">
                {prompt.exampleOutput[language]}
              </p>
            </div>
          </div>

          {/* VARIATIONS BLUEPRINTS */}
          <div className="brutal-card-static bg-paper p-6 space-y-4">
            <h3 className="text-xl font-black uppercase tracking-tight flex items-center gap-2 border-b-3 border-ink pb-2">
              <Tag size={20} className="text-brutal-cyan" />
              <span>{t.variationsTitle}</span>
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {prompt.variations[language].map((variance, idx) => (
                <div key={idx} className="p-4 bg-brutal-lime/10 brutal-border border-2 border-l-8 border-brutal-lime text-start">
                  <p className="text-xs md:text-sm font-semibold leading-relaxed font-sans">
                    {variance}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: TAXONOMY CARDS */}
        <div className="lg:col-span-4 space-y-6">
          <div className="brutal-card-static bg-accent p-6 space-y-4 text-ink">
            <h3 className="text-lg font-black uppercase tracking-tight border-b border-ink/30 pb-1">
              {isRtl ? "مواصفات الفلترة" : "Parameters Checklist"}
            </h3>

            <div className="space-y-3 font-semibold text-sm">
              <div className="flex justify-between items-center py-1">
                <span className="opacity-75 font-mono text-xs uppercase">{t.difficultyLabel}</span>
                <span className={`font-mono text-xs font-black uppercase brutal-border max-w-xs px-2 py-0.5 ${
                  prompt.difficulty === 'beginner' ? 'bg-green-300' : prompt.difficulty === 'intermediate' ? 'bg-blue-300' : 'bg-red-300'
                }`}>
                  {prompt.difficulty}
                </span>
              </div>

              <div className="flex justify-between items-center py-1 border-t border-ink/10">
                <span className="opacity-75 font-mono text-xs uppercase">{isRtl ? "الفئة الأساسية:" : "Category:"}</span>
                <span className="font-bold underline text-xs">
                  {categoryInfo?.name[language]}
                </span>
              </div>

              <div className="flex justify-between items-center py-1 border-t border-ink/10">
                <span className="opacity-75 font-mono text-xs uppercase">{isRtl ? "الأداة المثلى:" : "Ideal Tool:"}</span>
                <span className="font-bold underline text-xs">
                  {toolInfo?.name}
                </span>
              </div>

              <div className="flex justify-between items-center py-1 border-t border-ink/10">
                <span className="opacity-75 font-mono text-xs uppercase">{t.dateAddedLabel}</span>
                <span className="font-mono text-xs font-bold">
                  {formattedDate}
                </span>
              </div>

              <div className="flex justify-between items-center py-1 border-t border-ink/10">
                <span className="opacity-75 font-mono text-xs uppercase">{isRtl ? "مرات النسخ:" : "Copy Count:"}</span>
                <span className="font-mono text-xs font-black bg-ink text-accent px-1.5 py-0.5 border border-paper">
                  {copyCounts[prompt.id] || 0}
                </span>
              </div>
            </div>
          </div>

          {/* TAGS BENTO BLOCK */}
          <div className="brutal-card-static bg-paper p-6 space-y-3">
            <h3 className="text-lg font-black uppercase tracking-tight border-b border-ink/20 pb-1">
              {t.tagsTitle}
            </h3>
            <div className="flex flex-wrap gap-2 pt-2">
              {prompt.tags.map((tag) => (
                <Link
                  key={tag}
                  to={`/prompts?q=${tag}`}
                  className="bg-paper hover:bg-brutal-cyan text-ink border-2 border-ink text-xs font-mono font-bold px-2 py-1 transition-all"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          </div>

          <AdSlot id="prompts-detail-sidebar" type="square" />
        </div>
      </div>

      {/* 4. RELATED PROMPTS GALLERY ROW */}
      {relatedPrompts.length > 0 && (
        <section className="space-y-6 pt-6 border-t-3 border-ink">
          <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight">
            {t.relatedPromptsTitle}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPrompts.map((rel) => {
              const relCat = categories.find((c) => c.id === rel.category);
              return (
                <div
                  key={rel.id}
                  onClick={() => {
                    navigate(`/prompt/${rel.slug}`);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="brutal-card p-5 bg-paper text-ink space-y-3 cursor-pointer text-start flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {relCat && (
                        <span className={`text-[10px] font-mono font-bold px-2 py-0.25 border border-ink ${relCat.colorClass}`}>
                          {relCat.name[language]}
                        </span>
                      )}
                      <span className="text-[10px] font-mono font-bold px-2 py-0.25 bg-paper border border-ink uppercase">
                        {rel.tool.toUpperCase()}
                      </span>
                    </div>

                    <h4 className="text-base font-black leading-tight hover:underline pt-2 line-clamp-2">
                      {rel.title[language]}
                    </h4>
                  </div>

                  <span className="font-mono text-[10px] font-bold underline hover:text-accent pt-2">
                    {isRtl ? "تصفح التفاصيل ➔" : "OPEN SPECIFICATION ➔"}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
