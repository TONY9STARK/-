import {useState} from 'react';
import {useLanguage} from '../context/LanguageContext';
import {iqQuestions, IQQuestion} from '../data/iqQuestions';
import AdSlot from '../components/AdSlot';
import {Brain, HelpCircle, Check, Copy, ChevronRight, AlertTriangle, Sparkles, RefreshCw} from 'lucide-react';

export default function IQTest() {
  const {language, t} = useLanguage();
  const [testStarted, setTestStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [testSubmitted, setTestSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const isRtl = language === 'ar';

  // Total questions count (20)
  const totalQuestions = iqQuestions.length;

  const handleStart = () => {
    setSelectedAnswers({});
    setCurrentQuestionIndex(0);
    setTestStarted(true);
    setTestSubmitted(false);
  };

  const handleSelectOption = (optionIdx: number) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestionIndex]: optionIdx,
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = () => {
    setTestSubmitted(true);
  };

  // 1. CALCULATE SCORE & METRICS
  let correctCount = 0;
  iqQuestions.forEach((q, idx) => {
    if (selectedAnswers[idx] === q.correctIndex) {
      correctCount++;
    }
  });

  // Calculate estimated IQ (60 is baseline, max is 160)
  const estimatedIQ = 60 + (correctCount * 5);

  const getBandingInfo = (iq: number) => {
    if (iq <= 80) {
      return {
        band: { ar: "مستكشف ذهني ممتد", en: "Cognitive Explorer" },
        desc: {
          ar: "تتميز بالصبر الكبير وتحب معالجة الأمور الحياتية والمنطقية بطريقتك المستقلة والهادئة.",
          en: "You showcase great cognitive patience and approach logical situations at a steady, reliable pace."
        }
      };
    } else if (iq <= 105) {
      return {
        band: { ar: "مفكر عملي ذو حدس موازن", en: "Practical Intuitive" },
        desc: {
          ar: "تمتلك مهارات منطقية جيدة جداً ترتبط بالحقائق الملموسة والحلول السريعة للمشاكل اليومية.",
          en: "You display balanced logical skills paired with strong practical insights for real-world setups."
        }
      };
    } else if (iq <= 125) {
      return {
        band: { ar: "محلل استراتيجي حاد الذكاء", en: "Sharp Strategist" },
        desc: {
          ar: "قدرات ممتازة في التعرف على الأنماط المجردة وربط السلاسل العددية واستخلاص الحقائق المخفية.",
          en: "Superb capability in sorting abstract relations, numeric sequences, and deciphering puzzles."
        }
      };
    } else if (iq <= 145) {
      return {
        band: { ar: "مهندس ذهني متفرد", en: "Cognitive Architect" },
        desc: {
          ar: "مرونة إدراكية فائقة المدى في حل الألغاز المعقدة واستيعاب الفراغات ثلاثية الأبعاد بسرعة مذهلة.",
          en: "Very superior cognitive flexibility. You solve confusing logic sequences and structural problems effortlessly."
        }
      };
    } else {
      return {
        band: { ar: "عقل ريادي فائق النبوغ", en: "Intellect Visionary" },
        desc: {
          ar: "أداء استثنائي يقع في أوج هرم التفكير والاستدلال المنطقي. تحلل المشكلات الرياضية والمنهجية على الفور.",
          en: "Exceptional abstract performance peaking in top percentiles. You instantly analyze multi-layered patterns."
        }
      };
    }
  };

  const banding = getBandingInfo(estimatedIQ);

  const handleShare = () => {
    const shareText = isRtl
      ? `لقد أتممت لتوّي اختبار ذكاء الأنماط الكلاسيكي الأصلي في "مخزن الأوامر"! معدل ذكائي الذهني المتوقع هو: ${estimatedIQ} (${banding.band.ar}). اختبر ذكائك الآن مجاناً: ${window.location.href}`
      : `I just completed the original Logic & Pattern IQ Test in "AI Prompt Vault"! My estimated cognitive rate is: ${estimatedIQ} (${banding.band.en}). Take the free challenge here: ${window.location.href}`;
    
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2500);
  };

  const activeQuestion: IQQuestion = iqQuestions[currentQuestionIndex];
  const hasSelectedCurrent = selectedAnswers[currentQuestionIndex] !== undefined;
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;

  // Render Page Content
  return (
    <div className="space-y-8 max-w-4xl mx-auto text-start">
      
      {/* HEADER SECTION */}
      <div className="border-b-4 border-ink pb-6">
        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none mb-3">
          {t.iqTitle}
        </h1>
        <p className="text-sm md:text-base font-bold text-ink/75 font-sans leading-relaxed">
          {t.iqSubtitle}
        </p>
      </div>

      {/* WARNING ALRT BOX FOR DISCLAIMERS */}
      <div className="bg-brutal-pink/15 brutal-border border-brutal-pink p-4 flex gap-3 text-sm items-start">
        <AlertTriangle className="text-brutal-pink shrink-0" size={20} />
        <div>
          <span className="font-extrabold uppercase font-mono block text-brutal-pink">
            {isRtl ? "تنبيه هام ومصارحة:" : "Scientific Disclaimer:"}
          </span>
          <p className="font-sans font-semibold mt-1 text-ink/80">
            {t.iqDisclaimer}
          </p>
        </div>
      </div>

      {/* MAIN ENGINE STATE HANDLER */}
      {!testStarted && !testSubmitted ? (
        /* STATE 1: LANDING BANNER */
        <div className="brutal-card-static bg-paper p-8 md:p-12 text-center space-y-6">
          <div className="bg-accent inline-block p-4 brutal-border brutal-shadow-sm rounded-none">
            <Brain size={48} className="text-ink animate-pulse" />
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl md:text-3xl font-black">
              {isRtl ? "مستعد للتحدي المنطقي؟" : "Are you ready to test your pattern skills?"}
            </h2>
            <p className="text-sm md:text-base font-semibold text-ink/70 leading-relaxed max-w-2xl mx-auto font-sans">
              {isRtl 
                ? "يحتوي هذا التقييم الترفيهي على 20 سؤالاً تغطي السلاسل العددية، العلاقات الهندسية الفراغية، والتحليل اللوجستي للأحداث اليومية. ننصح بعدم الاستعانة بالآلات الحاسبة أو الويب للحصول على تقييم صادق لنفسك!"
                : "This assessment features 20 original questions covering mathematical progressions, spatial descriptions, and logical sequences. Solve them pure-mind without assistants to evaluate accurately!"}
            </p>
          </div>

          <div className="flex flex-col items-center gap-3 pt-2">
            <button
              onClick={handleStart}
              className="brutal-btn brutal-btn-primary text-base md:text-lg font-black px-10 py-4 uppercase"
            >
              {t.iqStartBtn}
            </button>
            <span className="text-xs font-mono font-bold text-ink/55">
              ⏱ {isRtl ? "يستغرق الاختبار حوالي 10 دقائق" : "Estimated duration: 10 minutes"}
            </span>
          </div>
        </div>
      ) : testStarted && !testSubmitted ? (
        /* STATE 2: ACTIVE QUESTIONS FLOW */
        <div className="space-y-6">
          
          {/* PROGRESS INDICATION BAR */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-mono font-black">
              <span>
                {t.iqQuestionProgress
                  .replace('{current}', String(currentQuestionIndex + 1))
                  .replace('{total}', String(totalQuestions))}
              </span>
              <span>{Math.round(((currentQuestionIndex + 1) / totalQuestions) * 100)}%</span>
            </div>
            {/* Brutalist Flat ProgressBar */}
            <div className="w-full h-5 bg-paper brutal-border rounded-none overflow-hidden">
              <div
                className="h-full bg-brutal-lime border-r-3 border-ink transition-all duration-150"
                style={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}
              />
            </div>
          </div>

          {/* ACTIVE QUESTION PANEL */}
          <div className="brutal-card-static bg-paper p-6 md:p-8 space-y-6">
            <div className="space-y-2 text-start">
              <span className="bg-accent text-ink border-2 border-ink font-mono text-xs font-bold px-2.5 py-0.5">
                {isRtl ? `قسم الذكاء المنطقي` : `Abstract Logic Matrix`}
              </span>
              <h3 className="text-lg md:text-2xl font-black leading-relaxed text-balance whitespace-pre-wrap">
                {activeQuestion.question[language]}
              </h3>
            </div>

            {/* OPTIONS PANEL: BRUTAL CARDS STYLE */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeQuestion.options[language].map((option, idx) => {
                const isSelected = selectedAnswers[currentQuestionIndex] === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(idx)}
                    className={`p-4 brutal-border text-start font-bold text-sm md:text-base transition-all brutal-shadow-sm flex items-center gap-3 ${
                      isSelected 
                        ? 'bg-brutal-cyan translate-x-1 translate-y-1 brutal-shadow-sm font-black text-ink' 
                        : 'bg-paper hover:bg-accent text-ink'
                    }`}
                  >
                    <span className="w-6 h-6 brutal-border bg-paper text-ink font-mono text-xs font-black flex items-center justify-center shrink-0">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="font-sans leading-snug">{option}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* NAVIGATION BUTTONS */}
          <div className="flex justify-between items-center bg-paper p-4 brutal-border">
            <button
              onClick={handleBack}
              disabled={currentQuestionIndex === 0}
              className={`brutal-btn bg-paper text-xs md:text-sm font-mono font-bold px-4 py-2 ${
                currentQuestionIndex === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-accent'
              }`}
            >
              ⬅ {isRtl ? "السابق" : "BACK"}
            </button>

            {isLastQuestion ? (
              <button
                onClick={handleSubmit}
                disabled={!hasSelectedCurrent}
                className={`brutal-btn bg-brutal-pink text-paper text-xs md:text-sm font-black px-6 py-2.5 ${
                  !hasSelectedCurrent ? 'opacity-40 cursor-not-allowed' : 'hover:bg-ink hover:text-brutal-pink'
                }`}
              >
                {t.iqSubmitBtn}
              </button>
            ) : (
              <button
                onClick={handleNext}
                disabled={!hasSelectedCurrent}
                className={`brutal-btn bg-brutal-lime text-ink text-xs md:text-sm font-black px-6 py-2.5 ${
                  !hasSelectedCurrent ? 'opacity-40 cursor-not-allowed' : 'hover:bg-ink hover:text-brutal-lime'
                }`}
              >
                {isRtl ? "التالي ➔" : "NEXT ➔"}
              </button>
            )}
          </div>
          
          <AdSlot id="iq-test-active-bottom" type="horizontal" />
        </div>
      ) : (
        /* STATE 3: REPORTING TEST RESULTS */
        <div className="space-y-8">
          
          {/* PRIMARY ESTIMATED SCORECARD */}
          <div className="brutal-card bg-brutal-lime text-ink p-8 md:p-12 text-center space-y-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-dot-pattern opacity-10 pointer-events-none" />

            <div className="relative z-10 space-y-2">
              <div className="inline-block bg-paper text-ink border-3 border-ink px-4 py-1 font-mono text-xs font-black uppercase brutal-shadow-sm">
                🎉 {isRtl ? "تم إتمام التقييم بنجاح!" : "ASSESSMENT LOGGED!"}
              </div>
              <h2 className="text-2xl md:text-4xl font-black">
                {t.iqScoreCardTitle}
              </h2>
            </div>

            {/* Massive Circular / Square score display */}
            <div className="relative z-10 inline-flex flex-col items-center justify-center p-8 bg-paper text-ink border-4 border-ink brutal-shadow w-44 h-44 mx-auto">
              <span className="font-mono text-[10px] uppercase font-black tracking-widest text-ink/65">
                {isRtl ? "معدل الذكاء" : "ESTIMATED IQ"}
              </span>
              <span className="text-5xl md:text-6xl font-black font-mono text-ink tracking-tighter leading-none my-1">
                {estimatedIQ}
              </span>
              <span className="font-mono text-[9px] uppercase font-bold text-gray-500">
                SD 15 BASE
              </span>
            </div>

            {/* Score Band analysis card */}
            <div className="relative z-10 max-w-xl mx-auto bg-paper text-ink p-6 brutal-border text-start space-y-2 brutal-shadow-sm">
              <div className="flex items-center justify-between border-b border-ink/10 pb-2">
                <span className="font-mono text-xs font-bold uppercase text-ink/75">
                  {t.iqScoreBand}
                </span>
                <span className="bg-accent text-ink border border-ink text-xs font-black px-2.5 py-0.5">
                  {banding.band[language]}
                </span>
              </div>
              <p className="text-sm md:text-base font-semibold leading-relaxed font-sans pt-1">
                {banding.desc[language]}
              </p>
              <div className="pt-2 text-[11px] font-mono text-ink/60 flex justify-between items-center">
                <span>{isRtl ? `إجابات صحيحة: ${correctCount} / 20` : `Correct answers: ${correctCount} / 20`}</span>
                <span>{isRtl ? "معدل دقة الاستدلال: " : "Precision rate: "} {Math.round((correctCount / totalQuestions) * 100)}%</span>
              </div>
            </div>

            {/* Brutalist Share & Restart buttons */}
            <div className="relative z-10 flex flex-col sm:flex-row gap-4 justify-center pt-2">
              <button
                onClick={handleShare}
                className={`brutal-btn text-sm font-black px-8 py-3.5 uppercase flex items-center justify-center gap-2 ${
                  copied ? 'bg-green-400 text-ink' : 'bg-ink text-paper hover:bg-paper hover:text-ink'
                }`}
                style={{ padding: '0.75rem 1.5rem' }}
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span>{copied ? t.iqShareSuccess : t.iqShareBtn}</span>
              </button>

              <button
                onClick={handleStart}
                className="brutal-btn bg-accent text-ink hover:bg-paper hover:text-ink text-sm font-black px-8 py-3.5 uppercase flex items-center justify-center gap-2"
                style={{ padding: '0.75rem 1.5rem' }}
              >
                <RefreshCw size={16} />
                <span>{t.iqRetakeBtn}</span>
              </button>
            </div>
          </div>

          <AdSlot id="iq-test-result-middle" type="banner" />

          {/* EDUCATIONAL METRICS: ANSWERS SHEETS & EXPLANATIONS */}
          <div className="brutal-card-static bg-paper p-6 md:p-8 space-y-6">
            <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight border-b-3 border-ink pb-2 flex items-center gap-2">
              <HelpCircle size={22} className="text-brutal-cyan" />
              <span>{isRtl ? "أدلة الحلول والتفسيرات المنطقية" : "Detailed Analytical Feedback"}</span>
            </h3>

            <div className="space-y-6 divide-y divide-ink/15">
              {iqQuestions.map((q, idx) => {
                const userChoiceIdx = selectedAnswers[idx];
                const isUserCorrect = userChoiceIdx === q.correctIndex;

                return (
                  <div key={q.id} className={`pt-4 text-start space-y-2 ${idx === 0 ? 'pt-0' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-black bg-accent text-ink px-2 py-0.5">
                        {isRtl ? `سؤال ${idx + 1}` : `Question ${idx + 1}`}
                      </span>
                      <span className={`font-mono text-xs font-bold px-2 py-0.5 border border-ink ${
                        isUserCorrect ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'
                      }`}>
                        {isUserCorrect ? (isRtl ? 'إجابة صحيحة' : 'CORRECT') : (isRtl ? 'إجابة خاطئة' : 'INCORRECT')}
                      </span>
                    </div>

                    <p className="font-sans font-bold text-sm md:text-base text-ink pt-1">
                      {q.question[language]}
                    </p>

                    <div className="space-y-1 pl-2 text-xs font-semibold">
                      <p className="text-gray-600 font-sans">
                        <span className="font-bold font-mono text-ink mr-1">
                          {isRtl ? "إجابتك:" : "Your answer:"}
                        </span> 
                        {userChoiceIdx !== undefined ? q.options[language][userChoiceIdx] : (isRtl ? 'لم يتم الإجابة' : 'Skipped')}
                      </p>
                      
                      {!isUserCorrect && (
                        <p className="text-green-700 font-sans">
                          <span className="font-bold font-mono text-ink mr-1">
                            {isRtl ? "الإجابة الصحيحة:" : "Correct answer:"}
                          </span>
                          {q.options[language][q.correctIndex]}
                        </p>
                      )}
                    </div>

                    <div className="bg-light p-3 brutal-border border-ink/20 text-xs font-semibold leading-relaxed font-sans mt-3 text-ink/70">
                      💡 <span className="font-extrabold">{isRtl ? "التفسير المنطقي:" : "Logical Breakdown:"} </span>
                      {q.explanation[language]}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
