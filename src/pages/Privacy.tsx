import {useLanguage} from '../context/LanguageContext';
import AdSlot from '../components/AdSlot';

export default function Privacy() {
  const {language} = useLanguage();

  const isRtl = language === 'ar';

  return (
    <div className="space-y-8 max-w-4xl mx-auto text-start">
      {/* HEADER SEGMENT */}
      <div className="border-b-4 border-ink pb-6">
        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none mb-3">
          {isRtl ? "سياسة الخصوصية وملفات التعريف" : "Privacy Policy & Cookies"}
        </h1>
        <p className="text-sm md:text-base font-bold text-ink/75 font-sans leading-relaxed">
          {isRtl 
            ? "تعرّف على كيفية إدارة بياناتك الشخصية وحماية خيارات الخصوصية الخاصة بك وفقاً لمحددات الإعلان ونظم التقييم المعمول بها."
            : "Understand our processes regarding cookie collection and how your analytical browser values are safeguarded."}
        </p>
      </div>

      <div className="brutal-card-static bg-paper p-6 md:p-10 space-y-6 text-sm font-sans font-semibold leading-relaxed text-ink/95">
        
        {/* AdSense explicit compliance notice */}
        <div className="bg-accent/20 p-4 brutal-border border-l-8 border-accent">
          <p className="font-bold flex items-center gap-1.5 font-mono text-xs uppercase mb-1">
            ⚠️ {isRtl ? "تنبيه معلني جوجل أدسنس (Google AdSense):" : "Google AdSense & Vendor Disclosure:"}
          </p>
          <p className="font-sans text-xs">
            {isRtl 
              ? "نود إعلام جميع مستخدمي الموقع بأن الأطراف الخارجية، بما فيها شركة Google، تستخدم ملفات تعريف الارتباط (Cookies) لعرض الإعلانات بناءً على زياراتك السابقة لهذا الموقع أو المواقع الأخرى على الإنترنت. تساهم ملفات تعريف الارتباط الخاصة بالإعلانات شركة Google وشركائها في عرض إعلانات مخصصة تهمّك."
              : "Please be declared that third-party vendors, including Google, utilize cookies to serve contextual ads based on previous browsing history to this portal or other digital spots. Google's use of advertising cookies enables it and its partners to serve targeted ads appropriately."}
          </p>
        </div>

        {/* Section 1: Data storage */}
        <section className="space-y-3">
          <h2 className="text-xl font-black text-ink border-b-2 border-ink pb-1 uppercase">
            1. {isRtl ? "البيانات التي نقوم بحفظها" : "Information Storage Boundaries"}
          </h2>
          <p>
            {isRtl 
              ? "هذا الموقع يعمل كلياً كمنصة ويب ساكنة (Static Site). لا توجد لدينا قواعد بيانات مخصصة لتخزين معلوماتك البنكية أو كلمات مرورك. نحن نستخدم التخزين المحلي لمتصفحك (localStorage) لحفظ التفضيلات البسيطة مثل اللغة التي اخترتها لتصفح الواجهة، ولا يتم ترحيل هذه البيانات لأي خادم بعيد."
              : "This application operates as a static client website. We do not host central databases to cache personal IDs, financial cards, or passwords. Browser storage mechanisms like localStorage are strictly used to cache localized UI switches (e.g. language preferences)."}
          </p>
        </section>

        {/* Section 2: Opt-Out rules */}
        <section className="space-y-3 text-start">
          <h2 className="text-xl font-black text-ink border-b-2 border-ink pb-1 uppercase">
            2. {isRtl ? "مراقبة ملفات تعريف الارتباط وإلغاء الاشتراك" : "Opt-Out and Cookie Controls"}
          </h2>
          <p>
            {isRtl 
              ? "يمكن للمستخدمين اختيار إلغاء توفير الإعلانات المخصصة عن طريق زيارة إعدادات إعلانات جوجل (Ad Settings) في حساباتهم المعتمدة. بدلاً من ذلك، يمكنك توجيه متصفحك لتعطيل ملفات الارتباط بالكامل، أو استخدام إضافات منع التعقب لضمان خصوصيتك."
              : "Visitors can prompt their security portals to opt out of personalized AdSense programs by accessing the official Google Ad Settings menu. Alternatively, you can configure browser barriers to decline non-essential cookies fully during internet visits."}
          </p>
        </section>

        {/* Section 3: Analytical values */}
        <section className="space-y-3">
          <h2 className="text-xl font-black text-ink border-b-2 border-ink pb-1 uppercase">
            3. {isRtl ? "المسؤولية الإعلانية" : "Cookie Analytics Scope"}
          </h2>
          <p>
            {isRtl 
              ? "قد نقوم بتوظيف شركاء للتعاون الإحصائي (مثل Google Analytics) لمعرفة كم عدد الزوار المهتمين بنسخ دبابيس الهندسة اللغوية، وهدفنا تحسين جودة وصياغة الأقسام والتدقيق المستمر."
              : "We occasionally review high-level audience metrics gathered via analytics plugins to evaluate which prompts attract maximum usage, ensuring we refine taxonomy fields to deliver high utility values."}
          </p>
        </section>

        {/* Contact links reminder */}
        <div className="border-t border-ink/10 pt-4 mt-6 text-xs font-mono text-ink/65">
          {isRtl 
            ? "إذا كان لديك أي سؤال حول تطبيق سياسة الخصوصية هذه، راسلنا عبر البريد المعين في صفحة الاتصال."
            : "If you carry specific questions related to this privacy framework, contact our coordinator coordinates."}
        </div>
      </div>

      <AdSlot id="privacy-ad-bottom" type="banner" />
    </div>
  );
}
