export interface BlogPost {
  slug: string;
  title: { ar: string; en: string };
  excerpt: { ar: string; en: string };
  content: { ar: string; en: string }; // Standard HTML strings for easy rendering without heavy markdown packages
  category: { ar: string; en: string };
  author: { ar: string; en: string };
  date: string;
  readTime: { ar: string; en: string };
}

export const blogPosts: BlogPost[] = [
  {
    slug: "art-of-precision-prompting",
    title: {
      ar: "أسرار هندسة الأوامر: كيف توجه الذكاء الاصطناعي للمخرجات الدقيقة",
      en: "The Art of Precision Prompting: Master the Secret Output Formula"
    },
    excerpt: {
      ar: "وداعًا للإجابات السطحية والمكررة. تعلّم الهيكل الذهبي المكون من خمس أركان رئيسية لصياغة توجيهات غاية في الاحتراف والدقة.",
      en: "Stop accepting generic, repetitive AI essays. Learn the 5-part structural formula to prompt LLMs for hyper-focused, world-class outputs."
    },
    category: { ar: "نصائح عامة", en: "General Prompting" },
    author: { ar: "فريق المطورين", en: "Vault Editorial" },
    date: "2026-06-05",
    readTime: { ar: "قراءة 5 دقائق", en: "5 min read" },
    content: {
      ar: `
        <p class="mb-4">تعتبر نماذج اللغة الكبيرة (LLMs) مثل ChatGPT و Claude أدوات خارقة الذكاء، لكن جودة مخرجاتها تتناسب بشكل طردي ومباشر مع عمق ودقة الأوامر التي تصل إليها. يقع غالبية المستخدمين في فخ كتابة أسطر قصيرة ومبهمة مثل <i>"اكتب لي بريد تسويقي"</i>، ليرتد إليهم نص باهت ممتلئ بكلمات مبتذلة. لحل هذه الأزمة وتوجيه الآلة كالمحترفين، يجب تطبيق <b>الهيكل الخماسي الذهبي</b>.</p>
        
        <h3 class="text-xl font-black my-4">1. تحديد الدور والمنصب والمستوى (The Persona)</h3>
        <p class="mb-4">ابدأ أمرك بتحديد دور حازم للآلة. على سبيل المثال: <i>"تصرف كأخصائي سيو متمرس قضى 15 عاماً في قيادة نمو المنتجات البرمجية"</i>. هذا التحديد يضيق النطاق الاحتمالي لإجابات الآلة لتنتقي المفردات المتخصصة وعميقة الأثر عوضاً عن الأسلوب التعميمي.</p>

        <h3 class="text-xl font-black my-4">2. شرح السياق والجمهور المستهدف (Context & Audience)</h3>
        <p class="mb-4">اشرح للذكاء الاصطناعي من سيقرأ هذا النص بالتحديد وبأي حجم تبلغ الشركة وعوائدها. هل تخاطب رائد أعمال في عجلة من أمره، أم مبرمج لا يقبل سوى الحقائق الرياضية؟ السياق يمنح النص روحه المقنعة.</p>

        <h3 class="text-xl font-black my-4">3. المهمة الأساسية والحدود المفروضة (Task & Constraints)</h3>
        <p class="mb-4">كن حاسماً وحاداً في كتابة المحظورات: اطلب صراحةً <i>"لا تستخدم الكلمات الزائدة، لا تهلوس بمعطيات غير مؤكدة، واجعل طول النص تحت الـ 150 كلمة"</i>. الحدود تمنع الذكاء الاصطناعي من الإنشاء الطويل والثرثرة السطحية.</p>

        <h3 class="text-xl font-black my-4">4. شكل وتنسيق المخرجات المتوقعة (Output Format)</h3>
        <p class="mb-4">اطلب التنسيق والجدولة التي تلائم شاشتك. اطلب من الآلة دمج المخرجات في جداول ماركداون (Markdown) واضحة، أو نقاط قصيرة مرقمة، أو هيكل بريد إلكتروني يضم سطر العنوان المميز.</p>

        <div class="my-6 p-4 bg-accent brutal-border brutal-shadow-sm font-bold">
          نصيحة ذهبية: النبرة الطبيعية هي سلاحك السري. اطلب من الآلة استبعاد عبارات "أطلق العنان" أو "ثورة رقمية" لخلق إحساس بشري يمر باختبارات كاشفي الذكاء الاصطناعي بسلاسة.
        </div>
      `,
      en: `
        <p class="mb-4">Large Language Models (LLMs) operate like pure probability engines. They don't have human empathy; they simply calculate the most statistical sequence of words. When you prompt with lazy inputs like <i>"Write a B2B sales email"</i>, you unlock a highly generic, robotic output filled with bloated corporate fluff. To break past this boundary, you must apply the <b>5-Part Structural Prompting Formula</b>.</p>
        
        <h3 class="text-xl font-black my-4">1. The Explicit Persona Injection</h3>
        <p class="mb-4">Always establish a high-authority avatar for the engine. Instead of saying "write a script", prompt: <i>"Act as an elite conversion copywriting veteran who has produced over $10M in SaaS recurring revenue."</i> This forces the model to trigger vocabulary weights that match top-tier industry experts.</p>

        <h3 class="text-xl font-black my-4">2. Strict Contextual Grounding</h3>
        <p class="mb-4">Clarify who the reader is and explain the stakes. For example: <i>"Our audience consists of incredibly busy Series-A CTOs who run 15-person developer squads and filter incoming pitches aggressively."</i> This helps the AI tune its tone of voice to cut through the noise.</p>

        <h3 class="text-xl font-black my-4">3. Hard Constraints and Negative Directives</h3>
        <p class="mb-4">The easiest way to clean up artificial intelligence output is to tell it what NOT to write. Explicitly restrict it: <i>"Do not include hype-driven words. Avoid calling our software 'groundbreaking', 'comprehensive', or 'game-changing'. Keep sentences shorter than 12 words."</i></p>

        <h3 class="text-xl font-black my-4">4. Formatting Requirements</h3>
        <p class="mb-4">Direct the rendering hierarchy. Request Markdown tables, short bullet lists with bold leading terms, or strict JSON structures. Dictating the layout forces the machine to parse its knowledge cleanly.</p>

        <div class="my-6 p-4 bg-brutal-pink text-black brutal-border brutal-shadow-sm font-bold">
          Pro-Tip: When prompting, treat the LLM as a highly capable but literal-minded junior associate. Define the exact boundaries of the playground to ensure elite results.
        </div>
      `
    }
  },
  {
    slug: "prompting-cinematic-lights-diffusion",
    title: {
      ar: "دليل توليد الصور الفنية: السيطرة على الإضاءة والتكوين السينمائي",
      en: "The Diffusion Masterclass: Prompts for Cinematic Light & Camera Angles"
    },
    excerpt: {
      ar: "كيف تحول صورك المولدة من مجرد رسومات كرتونية مسطحة إلى لقطات تصويرية مذهلة تماثل أفلام هوليوود العريضة.",
      en: "Transform flat, cartoonish diffusion images into hyper-realistic film takes. Learn the hidden camera and lighting tokens for Midjourney & DALL-E."
    },
    category: { ar: "توليد الصور", en: "Image Generation" },
    author: { ar: "مصمم المحتوى الفني", en: "Visual Arts Editor" },
    date: "2026-06-03",
    readTime: { ar: "قراءة 6 دقائق", en: "6 min read" },
    content: {
      ar: `
        <p class="mb-4">يشتكي الكثيرون من مخرجات Midjourney و DALL-E 3 قائلين إنها تبدو "بلاستيكية" أو مصطنعة بشكل واضح. يعود السبب المباشر وراء ذلك إلى تجاهل المبادئ الفيزيائية للتصوير الفوتوغرافي الحقيقي. لا تسأل المولد عن <i>"صورة واقعية لامرأة في مقهى"</i>، بل وجهه بالعدسات، ومستويات التعريض الضوئي، وحركة الظلال.</p>
        
        <h3 class="text-xl font-black my-4">1. سحر العدسات والبعد البؤري (Camera Lenses)</h3>
        <p class="mb-4">عدسات الكاميرا تشكل شكل الوجه وعمق الخلفية بشكل درامي. استخدم هذه العبارات:</p>
        <ul class="list-disc list-inside mb-4 pl-4 space-y-2">
          <li><b>85mm or 105mm lens:</b> مثالية لتصوير الوجوه وعزل الشخصية بخلفية ناعمة وضبابية للغاية (Bokeh).</li>
          <li><b>35mm or 24mm anamorphic lens:</b> مثالية لتصوير المشاهد السينمائية العريضة واللقطات البيئية الغنية بالتفاصيل.</li>
        </ul>

        <h3 class="text-xl font-black my-4">2. صياغة التباين والضوء (Chiaroscuro & Cinematic Lighting)</h3>
        <p class="mb-4">الضوء هو الفارق بين صورة هواة وصورة فنية تكلفتها آلاف الدولارات. بدل تكرار كلمة "واقعية" (realistic)، قم بحشو كلمات الإضاءة التالية:</p>
        <ul class="list-disc list-inside mb-4 pl-4 space-y-2">
          <li><i>"Volumetric hazy golden hour light"</i> (إضاءة الساعة الذهبية المعززة بالهواء الضبابي).</li>
          <li><i>"Dramatic low-key side-lighting"</i> (إضاءة جانبية درامية تبرز ملامح الوجه وتغمس النصف الآخر في الظلال العميقة).</li>
          <li><i>"Rim lighting"</i> (إضاءة هالة تحيط بأطراف الشخصية وتفصلها عن الخلفية الداكنة).</li>
        </ul>

        <div class="my-6 p-4 bg-brutal-cyan text-black brutal-border brutal-shadow-sm font-bold">
          ملاحظة لمستخدمي Midjourney: اختبر دائماً إضافة معلّم التعديل الفني '--style raw' وخفض معدل التنميق عبر '--stylize 100' لتحصل على تفاصيل مسام بشرة حقيقية، واستبعاد الألوان اللامعة الكرتونية.
        </div>
      `,
      en: `
        <p class="mb-4">Most people prompting Midjourney, Stable Diffusion, or DALL-E 3 describe the <i>subjects</i> of their images but entirely ignore the physics of <i>photography</i>. This is why their generations look like plastic CGI templates. To produce breathtaking portraits that feel like raw movie stills, you must master lensing and lighting variables.</p>
        
        <h3 class="text-xl font-black my-4">1. Specify the Lens and Focal Length</h3>
        <p class="mb-4">Focal lengths change the compression of facial features and the degree of background separation. Instead of asking for a generic "portrait", use camera-derived constraints:</p>
        <ul class="list-disc list-inside mb-4 pl-4 space-y-2">
          <li><b>85mm film portrait, f/1.4 aperture:</b> Yields a shallow depth of field, carving out crisp facial textures against a buttery soft-focus background (vintage bokeh).</li>
          <li><b>35mm wide-scope anamorphic lens:</b> Introduces authentic cinema-scale distortion, optimal for environmental world-building and capturing ambient rooms.</li>
        </ul>

        <h3 class="text-xl font-black my-4">2. Craft the Lighting Direction (Stop Saying "Realistic")</h3>
        <p class="mb-4">"Realistic" is a useless keyword that AI engines often interpret as saturated Stock Photo designs. Instead, specify the physics of lighting directly in your prompt text:</p>
        <ul class="list-disc list-inside mb-4 pl-4 space-y-2">
          <li><i>"Dramatic Rembrandt lighting, single key light at 45-degrees, soft fill"</i> — This produces beautiful, museum-grade face shadows with a signature triangle of light under the subject's eye.</li>
          <li><i>"Moody twilight blue-hour rim light"</i> — Outlines the silhouette of your subject with a crisp neon halo, slicing them cleanly away from dark environments.</li>
        </ul>

        <div class="my-6 p-4 bg-brutal-lime text-black brutal-border brutal-shadow-sm font-bold">
          DALL-E 3 Secret: Since DALL-E automatically embellishes prompt text behind the scenes, prefix your prompt with: "A raw analog photo, unadorned, completely candid capture..." to bypass its glossy cartoon trends.
        </div>
      `
    }
  },
  {
    slug: "debugging-code-with-llm-engines",
    title: {
      ar: "البرمجة بالذكاء الاصطناعي: كيف تحول النماذج اللغوية لمساعد برمجيات لا يخطئ",
      en: "Prompting for Clean Code: Turn LLMs into Bulletproof QA Reviewers"
    },
    excerpt: {
      ar: "توقف عن نسخ الأكواد الخاطئة مرارًا وتكرارًا. تعلّم كيف تجعل الذكاء الاصطناعي يحلل استهلاك الذاكرة، ويشرح الأخطاء، ويكتب اختبارات شاملة.",
      en: "Tired of pasting broken AI code that generates more errors than solutions? Learn the systematic prompts to force models to debug and secure code."
    },
    category: { ar: "برمجة وتطبيق", en: "Programming & Code" },
    author: { ar: "مهندس برمجيات رئيسي", en: "Lead Software Architect" },
    date: "2026-05-30",
    readTime: { ar: "قراءة 7 دقائق", en: "7 min read" },
    content: {
      ar: `
        <p class="mb-4">كتابة الأكواد بالذكاء الاصطناعي هي مهارة أساسية اليوم لكل مهندس برمجيات. إلا أن المطور المبتدئ يسارع لنسخ ولصق أول دالة يقترحها النموذج اللغوي دون تمحيص، مما يسبب تراكم أخطاء حرجة واستهلاكاً كارثياً لموارد الذاكرة وتغرة أمنية تدمر خوادمه. لحماية كودك والاعتماد عليه بثقة، يجب أن تخضع الذكاء الاصطناعي لاستراتيجيات هندسية صارمة.</p>
        
        <h3 class="text-xl font-black my-4">1. طريقة توليد الحلول المتعددة والمقارنة (Multi-Variant Design Patterns)</h3>
        <p class="mb-4">لا تطلب حلاً واحداً عشوائياً. غير صياغة أمرك كالتالي: <i>"ابنِ دالة تقوم بـ [مهمتك]، ثم قارن بين خيارين لتنفيذها: الأول يعتمد على السلاسة والمرونة والسهولة، والثاني يعتمد على السرعة المطلقة واستهلاك الذاكرة المتناهي (Big-O notation). اشرح أيهما يفضل ولماذا"</i>. هذا يفتح لك آفاق التبصر بالاختلافات المعمارية للكود.</p>

        <h3 class="text-xl font-black my-4">2. الطلب الصريح لمراجعة الثغرات وتغطية حالات الفشل (Edge Cases Testing)</h3>
        <p class="mb-4">الخطوة الحاسمة قبل اعتماد كود المولد هي توجيهه لمهاجمته شخصياً: <i>"تصرف كمهندس اختبارات وضمان جودة مهووس (QA Engineer). حلل الكود الذي كتبته بالأعلى، وابحث فيه عن أي مدخلات خبيثة قد تسبب ثغرات حقن برمجية (Injections)، أو تسريبًا للذاكرة (Memory leaks)، ثم اعد صياغة الكود لتأمينه بالكامل واعرض قائمة باختبارات الوحدة (Unit Tests)"</i>.</p>

        <div class="my-6 p-4 bg-brutal-pink text-black brutal-border brutal-shadow-sm font-bold">
          قاعدة ذهبية للمستقبل: نماذج مثل Claude 3.5 Sonnet ممتازة للبرمجة الهيكلية الطويلة، بينما نماذج التفكير والاستدلال العالي (Reasoning Models) تقدم أداء غير مسبوق في تحليل الخوارزميات الرياضية والمنطقية والبحث عن العيوب الغامضة بأكواد الواجهات البرمجية.
        </div>
      `,
      en: `
        <p class="mb-4">AI co-pilots have amplified developer outputs by orders of magnitude, but they've also introduced a flood of technical debt and critical memory holes. If you blindly copy-paste code generated during a chat session, you are importing unhandled exceptions directly into production. To raise your AI-assisted engineering workflow, you must treat the LLM as a rigorous code reviewer.</p>
        
        <h3 class="text-xl font-black my-4">1. The Multi-Variant Comparative Prompt</h3>
        <p class="mb-4">Never settle for the first algorithm the model throws at you. Prompt it to contrast options: <i>"Provide two distinct implementations for this state reducer. Variant A should optimize for visual readability and simplicity of integration. Variant B should minimize memory footprints and target O(log n) search performance. Present a performance analysis contrasting their structures."</i></p>

        <h3 class="text-xl font-black my-4">2. Force Cyber-Security Audit Phases</h3>
        <p class="mb-4">Before shipping any generated logic, run a designated security filter. Prompt the LLM with this: <i>"Act as a hostile cybersecurity pentester and static code analysis utility. Examine your previous code block for vulnerabilities such as cross-site scripting (XSS), Race Conditions, or prototype pollutions. Expose the security flaws, rewrite the hardened version, and provide a set of mock test suites."</i></p>

        <div class="my-6 p-4 bg-accent text-black brutal-border brutal-shadow-sm font-bold">
          Architect's Choice: While Standard LLMs are lightning fast for drafting layout stubs, deep Reasoning Models excel dramatically at scanning thousands of lines of code to isolate subtle architectural memory leaks.
        </div>
      `
    }
  }
];
