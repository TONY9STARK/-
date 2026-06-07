import {useEffect} from 'react';
import {useParams, Link} from 'react-router-dom';
import {useLanguage} from '../context/LanguageContext';
import {blogPosts} from '../data/blog';
import AdSlot from '../components/AdSlot';
import {ArrowLeft, ArrowRight, Calendar, User, Clock, AlertCircle} from 'lucide-react';

export default function BlogDetail() {
  const {slug} = useParams<{slug: string}>();
  const {language, t} = useLanguage();

  const isRtl = language === 'ar';

  const post = blogPosts.find((p) => p.slug === slug);

  // Synchronously sync metadata & JSON-LD schema on render
  useEffect(() => {
    if (post) {
      const activeTitle = post.title[language];
      const activeDesc = post.excerpt[language];
      
      document.title = `${activeTitle} | ${t.appName}`;
      
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', activeDesc);
      }

      // Inject JSON-LD structured schema for search engines
      const scriptId = 'blog-jsonld';
      const oldScript = document.getElementById(scriptId);
      if (oldScript) {
        oldScript.remove();
      }

      const script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.innerHTML = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": activeTitle,
        "description": activeDesc,
        "datePublished": post.date,
        "author": {
          "@type": "Person",
          "name": post.author[language]
        },
        "publisher": {
          "@type": "Organization",
          "name": "AI Prompt Vault",
          "logo": {
            "@type": "ImageObject",
            "url": window.location.origin + "/favicon.ico"
          }
        },
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": window.location.href
        }
      });
      document.head.appendChild(script);
    }

    return () => {
      const oldScript = document.getElementById('blog-jsonld');
      if (oldScript) oldScript.remove();
    };
  }, [post, language, t.appName]);

  if (!post) {
    return (
      <div className="brutal-card-static bg-paper p-12 text-center flex flex-col items-center justify-center max-w-xl mx-auto space-y-6">
        <div className="bg-brutal-pink text-paper p-4 brutal-border brutal-shadow-sm font-mono text-3xl font-black">
          404
        </div>
        <h2 className="text-2xl font-black">
          {isRtl ? "المقال غير موجود" : "Guide Article Not Found"}
        </h2>
        <p className="text-sm font-semibold text-ink/70 leading-relaxed max-w-sm">
          {isRtl 
            ? "يبدو أنك تبحث عن مقال تقني قد تم حذفه أو تغييره. تصفح بقية المقالات الممتازة لدينا." 
            : "The guide slug does not match any publications in our editorial files. Please view active catalogs."}
        </p>
        <Link to="/blog" className="brutal-btn brutal-btn-primary">
          {isRtl ? "تصفح المدونة" : "Return to Blog"}
        </Link>
      </div>
    );
  }

  const formattedDate = new Date(post.date).toLocaleDateString(
    language === 'ar' ? 'ar-EG' : 'en-US',
    { year: 'numeric', month: 'long', day: 'numeric' }
  );

  return (
    <div className="space-y-8 max-w-3xl mx-auto text-start">
      {/* 1. NAVIGATION BACK LINK */}
      <div className="flex items-center">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 font-mono text-xs font-black uppercase brutal-btn bg-paper px-3 py-1.5 brutal-shadow-sm hover:bg-accent"
        >
          {isRtl ? <ArrowRight size={14} /> : <ArrowLeft size={14} />}
          <span>{isRtl ? "العودة للمقالات والدروس" : "Back to Blog"}</span>
        </Link>
      </div>

      {/* 2. PRIMARY HEADING & AUTHORS DETAIL */}
      <article className="brutal-card-static bg-paper p-6 md:p-10 space-y-6">
        <div className="space-y-3">
          <span className="bg-brutal-cyan text-ink border-2 border-ink font-mono text-xs font-black px-2.5 py-1 uppercase inline-block">
            {post.category[language]}
          </span>
          
          <h1 className="text-4xl md:text-6xl font-black leading-none text-balance tracking-tighter uppercase font-black">
            {post.title[language]}
          </h1>

          {/* Metadata container panel */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono font-bold text-ink/60 border-y border-ink/10 py-3">
            <div className="flex items-center gap-1.5 shrink-0">
              <User size={12} className="text-brutal-pink" />
              <span>{post.author[language]}</span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <Calendar size={12} />
              <span>{formattedDate}</span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <Clock size={12} />
              <span>{post.readTime[language]}</span>
            </div>
          </div>
        </div>

        {/* 3. ADSLOT IN-CONTENT TOP */}
        <AdSlot id="blog-detail-inpost-top" type="horizontal" />

        {/* 4. MAIN BODY INJECTED DYNAMICALLY WITH CLEAN MARKUP */}
        <div 
          className="prose max-w-none text-ink text-sm md:text-base leading-relaxed font-sans space-y-6"
          dangerouslySetInnerHTML={{ __html: post.content[language] }}
        />

        {/* 5. ADSLOT IN-CONTENT BOTTOM */}
        <AdSlot id="blog-detail-inpost-bottom" type="banner" />
      </article>

      {/* 6. DISCLOSURE DISCLAIMER NOTE */}
      <div className="bg-accent/15 brutal-border border-accent p-4 flex gap-3 text-xs text-ink/75 leading-relaxed font-sans mt-8 text-start">
        <AlertCircle className="text-accent shrink-0" size={16} />
        <p>
          {isRtl 
            ? "جميع المقالات والدروس المعروضة هي ملك حصري لموقع مخزن الأوامر الذكية، ومحررة بهدف التوعية والتغذية البصرية لطلاب ومعلّمي الهندسة اللغوية ومختلف المطورين."
            : "All publications are curated exclusively for intellectual consumption, aimed at training engineers and enthusiasts on high-fidelity linguistic architectures."}
        </p>
      </div>
    </div>
  );
}
