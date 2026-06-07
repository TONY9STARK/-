import {useLanguage} from '../context/LanguageContext';
import AdSlot from '../components/AdSlot';
import {Award, Sparkles, BookOpen, UserCheck} from 'lucide-react';

export default function About() {
  const {language} = useLanguage();

  const isRtl = language === 'ar';

  return (
    <div className="space-y-8 max-w-4xl mx-auto text-start">
      {/* HEADER ANCHOR */}
      <div className="border-b-4 border-ink pb-6">
        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none mb-3">
          {isRtl ? "حول مخزن الأوامر الذكية" : "About AI Prompt Vault"}
        </h1>
        <p className="text-sm md:text-base font-bold text-ink/75 font-sans leading-relaxed">
          {isRtl 
            ? "تعرّف على رسالتنا في جعل التفاعل اللغوي مع الآلات الذكية سهلاً، مجانياً، ومتاحاً للجميع بنقرة واحدة."
            : "Learn about our core mission to make natural language engineering completely accessible, free, and copy-ready."}
        </p>
      </div>

      {/* MISSION CARD SUMMARY */}
      <div className="brutal-card bg-accent p-6 md:p-10 text-ink space-y-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-pattern opacity-10 pointer-events-none" />
        
        <div className="relative z-10 space-y-3">
          <span className="bg-paper text-ink border-2 border-ink font-mono text-xs font-black px-2.5 py-0.5 uppercase inline-block">
            {isRtl ? "شعارنا" : "OUR VISION"}
          </span>
          <h2 className="text-2xl md:text-3xl font-black leading-tight text-balance">
            {isRtl 
              ? "الذكاء الاصطناعي معقد بما يكفي؛ نحن هنا لتوفير أفضل الصيغ المبتكرة لجلب الإجابات المصمتة والمنسقة مجاناً."
              : "AI is infinitely complex. We are built to provide verified verbal containers that trigger exquisite engineering results."}
          </h2>
          <p className="text-sm md:text-base font-semibold leading-relaxed font-sans text-ink/75 max-w-2xl">
            {isRtl 
              ? "بدأ هذا الموقع كفكرة بسيطة: لماذا يتكبد المبرمجون والكتّاب وقتاً طويلاً في تجربة صياغة الأوامر للحصول على نتائج عادية؟ مخزن الأوامر الذكية يقدم لكم اليوم جهود شهور من الفلترة والتدقيق بنقرة زر واحدة."
              : "This platform started with an essential question: Why should designers and writers waste billable hours trying to prompt image engines with messy terms? We offer curated, calibrated templates backed by deep industry experience."}
          </p>
        </div>
      </div>

      {/* CORE VALUE PILLARS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Core 1 */}
        <div className="brutal-card-static bg-paper p-6 space-y-3">
          <div className="bg-brutal-pink text-paper w-10 h-10 border-2 border-ink flex items-center justify-center brutal-shadow-sm font-black text-lg shrink-0">
            <Sparkles size={18} />
          </div>
          <h3 className="text-lg font-black">{isRtl ? "محتوى يتبعه البشر" : "100% Human Curated"}</h3>
          <p className="text-xs md:text-sm font-semibold text-ink/70 leading-relaxed font-sans">
            {isRtl 
              ? "نحن لا نعتمد التوليد الهائل والتلقائي للأوامر. كل أمر يمر بمرحلة فحص عملية وتنزيل حقيقي للتأكد من صرامته."
              : "We reject synthetic bulk-prompting. Every blueprint uploaded has been processed and physically verified in real pipelines."}
          </p>
        </div>

        {/* Core 2 */}
        <div className="brutal-card-static bg-paper p-6 space-y-3">
          <div className="bg-brutal-cyan text-ink w-10 h-10 border-2 border-ink flex items-center justify-center brutal-shadow-sm font-black text-lg shrink-0">
            <BookOpen size={18} />
          </div>
          <h3 className="text-lg font-black">{isRtl ? "مجاني وسيبقى كذلك" : "Exclusively Free Always"}</h3>
          <p className="text-xs md:text-sm font-semibold text-ink/70 leading-relaxed font-sans">
            {isRtl 
              ? "جميع الأكواد والأوامر والنصائح المتاحة مفتوحة المصدر بنسبة 100% ومتوافقة مع رخص الاستخدام المفتوحة للجميع."
              : "No subscriptions, no dynamic tokens paywalls, no paid APIs. Copy, adjust, and deploy our blueprints into your proprietary code."}
          </p>
        </div>

        {/* Core 3 */}
        <div className="brutal-card-static bg-paper p-6 space-y-3">
          <div className="bg-brutal-lime text-ink w-10 h-10 border-2 border-ink flex items-center justify-center brutal-shadow-sm font-black text-lg shrink-0">
            <UserCheck size={18} />
          </div>
          <h3 className="text-lg font-black">{isRtl ? "قيمي وتدريبي" : "Bonus Logical Mindset"}</h3>
          <p className="text-xs md:text-sm font-semibold text-ink/70 leading-relaxed font-sans">
            {isRtl 
              ? "ندعم تنمية القدرات الذهنية إلى جانب هندسة الأوامر الرقمية، ولذلك وفرنا اختبار ذكاء منطقي كنشاط ترفيهي ممتع."
              : "We balance digital prompts with structural critical thinking. Our custom bonus IQ test challenges cognitive pattern recognition."}
          </p>
        </div>
      </div>

      <AdSlot id="about-page-bottom" type="banner" />
    </div>
  );
}
