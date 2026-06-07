import React, {useState} from 'react';
import {useLanguage} from '../context/LanguageContext';
import AdSlot from '../components/AdSlot';
import {useNavigate} from 'react-router-dom';
import {Mail, Send, CheckCircle, MessageSquare, Info} from 'lucide-react';

export default function Contact() {
  const {language, t} = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const isRtl = language === 'ar';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !email || !message) {
      alert(isRtl ? 'رجاءً املأ جميع الخانات المطلوبة للإرسال.' : 'Please fill all required inputs.');
      return;
    }

    const emailTarget = "Talal.connect19@gmail.com";
    const subject = encodeURIComponent(isRtl ? `تواصل من موقع مخزن الأوامر: ${name}` : `AI Vault Inquiry: ${name}`);
    const body = encodeURIComponent(
      isRtl
        ? `الاسم الكامل: ${name}\nالبريد الإلكتروني للرد: ${email}\n\nتفاصيل الرسالة:\n${message}`
        : `Full Name: ${name}\nClient Email: ${email}\n\nMessage Details:\n${message}`
    );

    // Launch native client mail envelope
    window.location.href = `mailto:${emailTarget}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto text-start">
      {/* HEADER SEGMENT */}
      <div className="border-b-4 border-ink pb-6">
        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none mb-3">
          {t.contactTitle}
        </h1>
        <p className="text-sm md:text-base font-bold text-ink/75 font-sans leading-relaxed">
          {t.contactSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: CONTACT FORM */}
        <div className="lg:col-span-7">
          {submitted ? (
            /* SUCCESS FEEDBACK BLOCK */
            <div className="brutal-card bg-green-300 text-ink p-8 text-center space-y-4">
              <CheckCircle size={44} className="mx-auto" />
              <h3 className="text-2xl font-black">{isRtl ? "تمت تهيئة الرسالة" : "Link Compiled!"}</h3>
              <p className="text-sm font-semibold font-sans leading-relaxed">
                {t.contactMailtoSuccess}
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
                className="brutal-btn bg-paper text-ink hover:bg-ink hover:text-paper text-xs uppercase font-bold"
              >
                {isRtl ? "إرسال رسالة أخرى" : "Send Another Email"}
              </button>
            </div>
          ) : (
            /* FORM BOARD */
            <form onSubmit={handleSubmit} className="brutal-card bg-paper p-6 md:p-8 space-y-5 text-start">
              <div className="flex items-center gap-2 bg-accent text-ink border-2 border-ink px-3 py-1 font-mono text-xs font-bold uppercase inline-block self-start">
                <MessageSquare size={12} />
                <span>{isRtl ? "نموذج المراسلة المباشر" : "Pre-filled Connection Setup"}</span>
              </div>

              {/* Name Field */}
              <div className="flex flex-col space-y-1.5 text-start">
                <label className="text-xs uppercase font-extrabold font-mono text-ink">
                  {t.contactName} *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="brutal-input text-sm font-bold bg-paper"
                  placeholder={isRtl ? "أحمد خالد..." : "Jane Doe..."}
                />
              </div>

              {/* Email Field */}
              <div className="flex flex-col space-y-1.5 text-start">
                <label className="text-xs uppercase font-extrabold font-mono text-ink">
                  {t.contactEmail} *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="brutal-input text-sm font-bold bg-paper"
                  placeholder="name@example.com"
                />
              </div>

              {/* Message Field */}
              <div className="flex flex-col space-y-1.5 text-start">
                <label className="text-xs uppercase font-extrabold font-mono text-ink">
                  {t.contactMessage} *
                </label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="brutal-input text-sm font-bold bg-paper font-sans leading-relaxed resize-none"
                  placeholder={isRtl ? "اكتب هنا تفاصيل اقتراحك للأمر أو تقرير العيب الهيكلي..." : "Write down details of your prompt recommendation or help request here..."}
                />
              </div>

              {/* Submission button */}
              <button
                type="submit"
                className="w-full brutal-btn brutal-btn-primary py-3.5 text-base font-black uppercase flex items-center justify-center gap-2"
              >
                <Send size={16} />
                <span>{t.contactSubmit}</span>
              </button>
            </form>
          )}
        </div>

        {/* RIGHT COLUMN: TAXONOMY DETAILS & EMAIL DISPLAY */}
        <div className="lg:col-span-5 space-y-6">
          <div className="brutal-card-static bg-accent text-ink p-6 space-y-4">
            <h3 className="text-xl font-black uppercase tracking-tight border-b border-ink/30 pb-1">
              {t.contactInfoSection}
            </h3>

            <div className="space-y-4 font-semibold text-sm">
              <p className="text-xs md:text-sm leading-relaxed font-sans text-ink/80">
                {isRtl 
                  ? "نقوم دورياً باستقبال وتصنيف مشاركات المحبّين لدمجها ضمن تحديثات مكتبة مخزن الأوامر المتواصلة لعام 2026. لا تتردد بمشاركتنا أدلة أوامرك الذكية المفضلة!"
                  : "We regularly review and publish custom community prompt submittals. Send us your favorite structures!"}
              </p>

              <div className="border-t border-ink/10 pt-4 text-start space-y-2">
                <span className="text-xs uppercase font-extrabold font-mono text-ink block">
                  {isRtl ? "البريد الإلكتروني المباشر المعين" : "DIRECT COORDINATOR EMAIL"}
                </span>
                
                {/* Outlined copyable inbox box */}
                <div className="brutal-border border-2 bg-paper text-ink p-3 font-mono text-sm font-bold flex items-center gap-2 brutal-shadow-sm select-all">
                  <Mail size={16} className="text-brutal-pink shrink-0" />
                  <span>Talal.connect19@gmail.com</span>
                </div>
              </div>
            </div>
          </div>

          <div className="brutal-card-static bg-paper p-6 space-y-3 flex gap-3 text-start">
            <Info size={24} className="text-brutal-cyan shrink-0" />
            <p className="text-xs font-semibold leading-relaxed font-sans text-ink/70">
              {isRtl 
                ? "تتعهد إدارة الموقع بحماية وتأمين بيانات الاتصال والأسماء المدخلة لنموذج المراسلة، وتطبيق سياسة الخصوصية الصارمة للموقع."
                : "Your connection data is protected. AI Prompt Vault maintains a strict 100% data access safety standard."}
            </p>
          </div>
          
          <AdSlot id="contact-sidebar" type="square" />
        </div>
      </div>
    </div>
  );
}
