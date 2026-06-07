import {useLanguage} from '../context/LanguageContext';
import AdSlot from '../components/AdSlot';

export default function Terms() {
  const {language} = useLanguage();

  const isRtl = language === 'ar';

  return (
    <div className="space-y-8 max-w-4xl mx-auto text-start">
      {/* HEADER SECTION */}
      <div className="border-b-4 border-ink pb-6">
        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none mb-3">
          {isRtl ? "شروط الاستخدام والأحكام" : "Terms of Use"}
        </h1>
        <p className="text-sm md:text-base font-bold text-ink/75 font-sans leading-relaxed">
          {isRtl 
            ? "يرجى قراءة هذه القوانين التي تضمن الاستخدام السليم والعادل للأوامر والأكواد الإنشائية المعروضة بموقعنا."
            : "Please review these legal structures governing correct, fair exploitation of our shared prompt models."}
        </p>
      </div>

      <div className="brutal-card-static bg-paper p-6 md:p-10 space-y-6 text-sm font-sans font-semibold leading-relaxed text-ink/95">
        
        {/* IQ test disclaimer reiterated */}
        <div className="bg-brutal-pink/10 p-4 brutal-border border-l-8 border-brutal-pink text-ink">
          <p className="font-bold flex items-center gap-1.5 font-mono text-xs uppercase mb-1 text-brutal-pink">
            ⚠️ {isRtl ? "تنبيه هام حول طبيعة اختبار الذكاء:" : "Critical Entertainment Notification:"}
          </p>
          <p className="text-xs">
            {isRtl 
              ? "اختبار الذكاء (IQ Test) الموجود في هذا الموقع تم تعديله وإعداده لأغراض ترفيهية وتسلية إبداعية فقط. وهو ليس مصنفاً كأداة تشخيص طبية أو أكاديمية معتمدة. لا تشكل الدرجات المكتسبة رصيد ذكاء رسمي يعبر عن النبوغ والقدرات الفطرية الفردية."
              : "Our analytical IQ test was strictly authored for educational and mental amusement. It is not an officially backed medical, clinical, or formal academic metric. The scores produced do not establish legal certification regarding innate cognitive properties."}
          </p>
        </div>

        {/* Clause 1: Free reuse */}
        <section className="space-y-3">
          <h2 className="text-xl font-black text-ink border-b-2 border-ink pb-1 uppercase">
            1. {isRtl ? "شروط استخدام ونسخ الأوامر" : "Permitted Fair Copying"}
          </h2>
          <p>
            {isRtl 
              ? "جميع الأوامر المنشورة في موقعنا مجانية ومفتوحة كلياً للنسخ والتعديل والتصدير التجاري أو الشخصي. يمنح الموقع للمستخدمين حق الاستخدام العالمي والمجاني لتطبيق هذه التوجيهات ضمن لوحة مشاريعهم أو تعديل الأكواد بمرونة مطلقة."
              : "All prompt blueprints and source files shared on this site are open-source and free to copy, alter, export, and exploit inside commercial software, personal portfolios, or business layouts."}
          </p>
        </section>

        {/* Clause 2: Third party disclaimer */}
        <section className="space-y-3">
          <h2 className="text-xl font-black text-ink border-b-2 border-ink pb-1 uppercase">
            2. {isRtl ? "الملكية والعلامات التجارية للأطراف الخارجية" : "Intellectual Vendor Marks"}
          </h2>
          <p>
            {isRtl 
              ? "العلامات التجارية المذكورة في هذا الموقع، مثل Midjourney و Claude و ChatGPT و Google Gemini، هي ملك حصري لمؤسسي تلك المنصات والشركات المالكة لها. يوفر الموقع هذه الأسماء لأغراض الشرح والإسناد ومساعدة زواره مجاناً."
              : "Third-party trademarks referenced in our taxonomic checklists (e.g., Midjourney, Claude, ChatGPT, Google Gemini) are the exclusive assets of their respective legal entity founders. These tags are strictly cataloged for demonstration and educational assignment."}
          </p>
        </section>

        {/* Clause 3: No warranties */}
        <section className="space-y-3">
          <h2 className="text-xl font-black text-ink border-b-2 border-ink pb-1 uppercase">
            3. {isRtl ? "إخلاء المسؤولية عن المخرجات" : "Limitation of AI Output Liability"}
          </h2>
          <p>
            {isRtl 
              ? "نظراً لأن نماذج الذكاء الاصطناعي تتطور وتتغير معاييرها باستمرار، نحن لا نضمن دقة الإخراج الإملائي أو الفولومتري للأوامر في المستقبل، ولا نتحمل أي مسؤولية قانونية عن المخرجات أو السلوكيات الناتجة عنها."
              : "Because generative neural models are continuously updating their visual weights and vocabulary tokens, we do not formally guarantee the permanent output quality of these prompts. AI Prompt Vault maintains no liability regarding AI's final responses."}
          </p>
        </section>

        <div className="border-t border-ink/10 pt-4 mt-6 text-xs font-mono text-gray-500">
          {isRtl 
            ? "دخولك وتصفحك لهذا الموقع يشير لحتمية موافقتك الصريحة على هذه الأحكام العادلة لعام 2026."
            : "By accessing or copying any content from this site you agree to these fair-use directives. Version 2026."}
        </div>
      </div>

      <AdSlot id="terms-ad-bottom" type="banner" />
    </div>
  );
}
