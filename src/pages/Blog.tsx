import {Link} from 'react-router-dom';
import {useLanguage} from '../context/LanguageContext';
import {blogPosts} from '../data/blog';
import AdSlot from '../components/AdSlot';
import {Calendar, Clock, User, ArrowRight, ArrowLeft} from 'lucide-react';

export default function Blog() {
  const {language, t} = useLanguage();

  const isRtl = language === 'ar';

  return (
    <div className="space-y-8 text-start animate-fade-in">
      {/* BLOG TOP HERO */}
      <div className="border-b-4 border-ink pb-6">
        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none mb-3">
          {t.blogTitle}
        </h1>
        <p className="text-sm md:text-base font-bold text-ink/75 font-sans leading-relaxed">
          {t.blogSubtitle}
        </p>
      </div>

      <AdSlot id="blog-list-top" type="horizontal" />

      {/* ARTICLES CONTAINER */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post) => {
          const formattedDate = new Date(post.date).toLocaleDateString(
            language === 'ar' ? 'ar-EG' : 'en-US',
            { year: 'numeric', month: 'short', day: 'numeric' }
          );

          return (
            <article
              key={post.slug}
              className="brutal-card bg-paper text-ink p-6 flex flex-col justify-between h-full space-y-4"
            >
              <div className="space-y-3">
                {/* Meta details tag bar */}
                <div className="flex flex-wrap items-center gap-3 text-xs font-mono font-bold text-ink/60 border-b border-ink/10 pb-3">
                  <span className="bg-accent text-ink px-2 py-0.5 border border-ink font-mono text-[10px]">
                    {post.category[language]}
                  </span>
                  <div className="flex items-center gap-1 shrink-0">
                    <Calendar size={12} />
                    <span>{formattedDate}</span>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <Clock size={12} />
                    <span>{post.readTime[language]}</span>
                  </div>
                </div>

                <Link to={`/blog/${post.slug}`} className="block group">
                  <h2 className="text-xl font-black group-hover:underline leading-tight text-balance">
                    {post.title[language]}
                  </h2>
                </Link>

                <p className="text-sm font-semibold text-ink/70 leading-relaxed font-sans line-clamp-3">
                  {post.excerpt[language]}
                </p>
              </div>

              {/* Author and Action trigger Row */}
              <div className="border-t border-ink/10 pt-4 mt-auto flex justify-between items-center">
                <div className="flex items-center gap-1.5 text-xs text-ink/70 font-sans font-bold">
                  <User size={12} className="text-brutal-pink" />
                  <span>{post.author[language]}</span>
                </div>

                <Link
                  to={`/blog/${post.slug}`}
                  className="font-mono text-xs font-black uppercase underline flex items-center gap-1 hover:text-accent"
                >
                  <span>{t.readMore}</span>
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      <AdSlot id="blog-list-bottom" type="banner" />
    </div>
  );
}
