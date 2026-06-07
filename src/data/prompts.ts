export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export interface Prompt {
  id: string;
  slug: string;                       // url-safe, unique
  title: { ar: string; en: string };
  category: string;                   // matches a category id in taxonomy
  tool: string;                       // matches a tool id in taxonomy (best tool)
  difficulty: Difficulty;
  promptText: string;                 // the actual prompt to copy (usually English; keep as one string)
  promptNote?: { ar: string; en: string };   // optional note about the prompt language/usage
  howToUse: { ar: string[]; en: string[] };  // numbered steps
  bestToolReason: { ar: string; en: string };
  exampleOutput: { ar: string; en: string };
  variations: { ar: string[]; en: string[] };
  tags: string[];
  dateAdded: string;                  // ISO date, used for "newest" sorting
  featured?: boolean;
}

export const prompts: Prompt[] = [
  {
    id: "p1",
    slug: "cinematic-synthwave-street",
    title: {
      ar: "شارع سينمائي ريترو بنمط سينثويف في طوكيو",
      en: "Cinematic Retro Synthwave Street in Tokyo"
    },
    category: "image-gen",
    tool: "midjourney",
    difficulty: "intermediate",
    promptText: "A cinematic wide shot of a neon-drenched retro street in Tokyo, 1988 synthwave aesthetic, futuristic flying cars parked on the side of wet asphalt reflecting pink and cyan lights, glowing billboards with Japanese kanji, heavy rain falling, photorealistic, shot on 35mm lens, f/1.8 aperture, Unreal Engine 5 style render, deep depth of field, high contrast --ar 16:9 --style raw --v 6.0",
    promptNote: {
      ar: "مثالي لإنشاء خلفيات سطح المكتب وقنوات اليوتيوب ولوحات الإلهام الرقمية.",
      en: "Perfect for creating desktop wallpapers, synthetic music backgrounds, and graphic design inspirations."
    },
    howToUse: {
      ar: [
        "سجل الدخول إلى تطبيق Discord وافتح خادم Midjourney أو موقع الويب الخاص بهم.",
        "اكتب الأمر المخصص لتوليد الصور `/imagine`.",
        "انسخ نص التوجيه المطروح هنا بالكامل وضعه في الخانة المحددة.",
        "اضغط إرسال (Enter) وانتظر حتى يكتمل التوليد (حوالي 60 ثانية).",
        "استغل خيارات التكبير (U1, U2, U3, U4) أو التغييرات الطفيفة (V1-V4) للحصول على أفضل نسخة."
      ],
      en: [
        "Sign in to your Discord application and navigate to the Midjourney sever or web GUI.",
        "Type the image activation command `/imagine` into the prompt container.",
        "Copy this premium prompt block exactly and paste it inside the target input box.",
        "Press Enter to trigger rendering and wait approximately 60 seconds for the grid.",
        "Utilize the upscale tags (U1, U2, U3, U4) to download your preferred variant, or (V1-V4) to branch out."
      ]
    },
    bestToolReason: {
      ar: "محرك Midjourney v6 يتميز بقدرة خرافية على توزيع الإضاءة السينمائية ومواءمة أنعكاسات المياه على الشوارع المبتلة بأدق التفاصيل بالمقارنة مع أدوات بديلة.",
      en: "Midjourney v6 offers unmatched volumetric lighting physics, wet asphalt reflective accuracy, and authentic cinematic film texture compared to other diffusion models."
    },
    exampleOutput: {
      ar: "تظهر في النتيجة صورة رائعة عريضة لشارع ياباني في منتصف الليل تغسله مياه الأمطار الغزيرة، وتنعكس عليه أضواء اللوحات الإعلانية النيونية بالدرجات الوردية والزرقاء البراقة. السيارات تسحبها لمحات ميكانيكية مستقبلية ريترو طائرة على جوانب الأزقة القديمة، مما يعطي جوًا حنينيًا حالمًا للثمانينيات المستقبلية.",
      en: "The output showcases a stunning widescreen cinematic frame of an authentic Tokyo alleyway bathed in rain. Vibrant pink and cyan neon lights from overhead signs slice through the dark, reflecting beautifully onto the wet road surface. Hovering classic retro-styled cars line the side streets, introducing a heavy sense of 1980s retro-futurism."
    },
    variations: {
      ar: [
        "أضف `--ar 4:3` للحصول على صورة ذات حجم كلاسيكي يناسب الهواتف الذكية والأبعاد المربعة.",
        "استبدل كلمة `heavy rain` بـ `dense winter fog` للحصول على طقس ضبابي غامض يقلل الانعكاس ويزيد الغموض.",
        "أدخل `cyberpunk style` لزيادة طابع التقنية السوداء وناطحات السحاب عالية الارتفاع."
      ],
      en: [
        "Append `--ar 4:3` to change the cinematic aspect ratio to a classical square layout suitable for mobile formats.",
        "Replace `heavy rain` with `dense winter fog` to mute reflections and favor a moody, diffused soft-glowing atmosphere.",
        "Modify the city location from `Tokyo` to `Neo Paris` or `New York, 2099` to shift the architectural flavor."
      ]
    },
    tags: ["Synthwave", "Retro", "Midjourney", "Neon", "Cyberpunk", "Tokyo", "3D Art"],
    dateAdded: "2026-06-05T12:00:00Z",
    featured: true
  },
  {
    id: "p2",
    slug: "react-state-machine-reducer-generator",
    title: {
      ar: "منشئ آلة حالات معقدة متكاملة في رياكت وسكربت تايب",
      en: "TypeScript State-Machine Reducer Generator for React"
    },
    category: "coding-dev",
    tool: "claude",
    difficulty: "advanced",
    promptText: "Act as an elite Senior React Architect and TypeScript compiler engineer. Write a fully-typed state machine reducer using React's useReducer hook to manage a complex multi-step signup checkout form. The step flow is: 1) CartSummary (can view/delete items), 2) ShippingDetails (requires zip, address validation stub), 3) CreditCardForm (contains validation patterns), 4) Confirmation, and 5) SuccessStatus. Ensure that all state transition paths are strictly type-safe. Transitions must only happen on valid actions (e.g. going backward must be disallowed once in validation phase). Output must include complete TypeScript interfaces, state types, actions, the reducer logic, and an example component demonstrating the implementation elegantly.",
    promptNote: {
      ar: "هذا الأمر مخصص لتوليد أكواد خالية من العيوب وحالات استثنائية لمنع الأخطاء في تطبيقات رياكت التجارية.",
      en: "Optimized for generating high-grade business components that are completely free of logical states errors."
    },
    howToUse: {
      ar: [
        "انسخ هذا الأمر البرمجي وتوجه إلى نموذج الذكاء الاصطناعي Claude AI.",
        "ألصق الأمر في صندوق الدردشة وراقب توليد الأكواد.",
        "قم بنسخ ملفات المكونات المنتجة وضعها داخل مشروع الـ React الخاص بك تحت مسمى `checkoutReducer.ts`.",
        "اربط مدخلات الواجهة بالبنية المتكاملة التي تم إنشاؤها للـ Reducer."
      ],
      en: [
        "Copy this comprehensive instruction set and navigate to the Claude AI workspace.",
        "Paste the instruction in the dialogue box and trigger generation.",
        "Save the generated modular code blocks in your workspace configuration under `useCheckoutReducer.ts`.",
        "Integrate the component into your core wizard UI to bind the generated dispatch state variables."
      ]
    },
    bestToolReason: {
      ar: "يتفوق Claude AI على جميع النماذج اللغوية المنافسة في كتابة الأكواد المصمتة وصياغة الـ TypeScript المتين وتوقع السلوكيات المتداخلة دون التسبب في أخطاء تكرار الإخراج أو نسيان تصدير المتغيرات المهمة.",
      en: "Claude leads class models in generating accurate TS structures, maintaining strict compiler configurations, and avoiding hallucinated placeholder variables inside long code runs."
    },
    exampleOutput: {
      ar: "يقوم النموذج بإخراج ملف كامل ومفصل بلغة TypeScript يحتوي على تعريفات `interface CheckOutState` و `CheckoutAction` و `type Step` مع حاصرات دقيقة تمنع التنقل العشوائي عبر الـ Steps، بالإضافة لمكون React تجريبي يعرض الخانات بالترتيب وربط واجهة المستخدم بالـ Reducer.",
      en: "The AI emits a complete structured TypeScript file with explicit Enum actions, discriminated union action states, validation assertions, a solid `checkoutReducer` function, and a responsive custom wizard component utilizing TS annotations safely."
    },
    variations: {
      ar: [
        "أضف بندًا يطلب إضافة تخزين مرحلي تلقائي للمدخلات في `localStorage` لاستعادة التقدم عند انقطاع الاتصال.",
        "اطلب إضافة تكامل لرسائل التحقق الصادرة من مكتبة Zod كجزء من المجموعات المنطقية."
      ],
      en: [
        "Add a restriction requesting integrated persistent backup into `localStorage` on each transition to protect state data.",
        "Instruct the compiler to integrate structured schema validations using the Zod package directly inside the Reducer actions."
      ]
    },
    tags: ["React", "TypeScript", "State Machine", "useReducer", "Web Development", "Frontend"],
    dateAdded: "2026-06-04T08:00:00Z",
    featured: true
  },
  {
    id: "p3",
    slug: "cold-sales-pitch-storytelling",
    title: {
      ar: "بريد تسويقي بارز ومختصر يعتمد على قوة السرد القصصي",
      en: "Storytelling-Driven Cold B2B Outreach Pitch"
    },
    category: "writing-copy",
    tool: "claude",
    difficulty: "intermediate",
    promptText: "Write a high-converting cold B2B email aimed at busy Product Managers at scaling SaaS startups. The goal is to get them to agree to a quick 5-minute audit video. Structure the email as follows: 1) A highly curiosity-inducing, personal-feeling subject line (no fake Re: or Fwd:), 2) A hook starting with a 2-sentence story about an industry-specific struggle (e.g. spending $10k on ads only to get traffic that bounces instantly), 3) A smooth, natural value link to our service (UX auditing), 4) Social proof mentioning one specific high-impact stat (e.g., increased onboarding retention by 34%), and 5) A micro-friction Call to Action (e.g., 'Is it worth a 2-sentence response?'). Keep the total length under 150 words. Do not sound salesy or robotic. Write in a warm, analytical, and direct tone.",
    promptNote: {
      ar: "البريد مكتوب بطريقة تلغي الحواجز وتضمن نسبة فتح واستجابة عالية جداً للشركات التقنية.",
      en: "This communication flow targets maximum deliverability and response metrics by abandoning generic corporate jargon."
    },
    howToUse: {
      ar: [
        "انسخ الأمر وتوجه لأداة الذكاء الاصطناعي (أفضلها Claude AI لتناغم النص البشري).",
        "عدل الكلمات المحصورة بين قوسين لتلائم طبيعة شركتك أو العميل المستهدف.",
        "احرص خلال المراجعة على تشذيب العبارات الزائدة ليبقى البريد في حجم شاشة المحمول دون الحاجة للتمرير الطويل.",
        "ابدأ بإرسال نموذج أولي لعدد محدود من الأشخاص لقياس الاستجابة."
      ],
      en: [
        "Copy this prompt structure and input it into Claude or ChatGPT.",
        "Fill out the bracketed placeholders with details of your target offering and sector metrics.",
        "Ensure the final parsed copy stays light and highly visual (easily readable on mobile screens).",
        "Send your parsed draft in a tight batch of 15 targeted clients for initial response feedback."
      ]
    },
    bestToolReason: {
      ar: "تعد أداة Claude AI الأقرب والأكثر تعبيرًا عن العواطف الإنسانية، ولديها مهارة فريدة في استبعاد العبارات التسويقية المبتذلة والكلمات الجافة السائدة.",
      en: "Claude models hold a strict creative superiority in prose styling, steering away from annoying marketing buzzwords like 'revolutionise' or 'unleash'."
    },
    exampleOutput: {
      ar: "عنوان بريد خاطف: 'سؤال سريع حول معدلات الارتداد في صفحة التسجيل لـ [اسم الشركة]'\nالبريد يتناول قصة رائد أعمال خسر نصف ميزانية التسويق بسبب خطوة معقدة في Onboarding، بأسلوب مشوق ينتهي بعرض مراجعة سريعة بالفيديو دون إلزام مسبق.",
      en: "Subject: '[First Name], a quick UX leak in [Company] signup funnel'.\nThe output is an elegant, punchy B2B email highlighting a relatable story of lost growth, backed by high-authority stats, ending in a brief soft pitch that is difficult to ignore."
    },
    variations: {
      ar: [
        "اطلب صياغة 3 خيارات مختلفة للعنوان الرئيسي لاختيار الأنسب لعلامتك.",
        "غيّر الهدف من 'مكالمة تدقيق' إلى 'الحصول على تقرير مقارنة مجاني مع المنافسين'."
      ],
      en: [
        "Prompt the model to list 3 distinct variations of the subject line to conduct A/B split-tests.",
        "Shift the call to action from a 'video audit offer' into a 'free competitive comparison report request'."
      ]
    },
    tags: ["Email marketing", "Copywriting", "Sales Pitch", "SaaS", "B2B Outreach", "Claude"],
    dateAdded: "2026-06-03T11:20:00Z",
    featured: false
  },
  {
    id: "p4",
    slug: "feynman-technique-explainer",
    title: {
      ar: "تبسيط النظريات والعلوم المعقدة بتطبيق استراتيجية فاينمان الشهيرة",
      en: "Feynman Technique Explainer for Complex Theories"
    },
    category: "study-learning",
    tool: "gemini",
    difficulty: "beginner",
    promptText: "Use the famous Feynman Technique to break down and explain the complex concept of 'Quantum Cryptography and Quantum Key Distribution (QKD)'. Deliver the explanation in three incremental, distinct layers: 1) Explain it to a 10-year-old child using relatable analogies and household physical concepts (avoid any technical jargon, use metaphors like letterboxes and magic self-destroying ink), 2) Explain it to a computer science university undergraduate (introduce technical terms like qubits, Heisenberg's uncertainty principle, polarization, and Alice/Bob protocols), 3) Explain it to a senior software system architect looking to integrate it (focus on APIs, latency, fiber transmission boundaries, and integration drawbacks). Conclude with a summarized table list of the top 3 persistent myths surrounding quantum cybersecurity.",
    promptNote: {
      ar: "ممتاز جداً للطلاب والمبرمجين وصانعي المحتوى الراغبين في تفكيك المواضيع الصعبة.",
      en: "Extremely useful for content creators, engineering students, and educators explaining deep-tech subjects."
    },
    howToUse: {
      ar: [
        "انسخ نص التوجيه بالكامل.",
        "افتح منصة Google Gemini.",
        "إذا كنت تريد دراسة موضوع آخر، استبدل 'Quantum Cryptography' بأي نظرية أخرى تريد فهمها (مثل: شبكات 블وكشين، نظرية النسبية، الثقوب السوداء).",
        "احفظ الإخراج في مذكراتك لتدرسه وتتمكن من نقله وشرحه للآخرين بكل سهولة."
      ],
      en: [
        "Copy all prompt directives.",
        "Access Google Gemini through their web dashboard.",
        "If desired, substitute 'Quantum Cryptography' with any other highly complex subject (e.g. Blockchain sharding, General Relativity).",
        "Bookmark the generated outputs. Review them to build highly effective study flashcards."
      ]
    },
    bestToolReason: {
      ar: "يتفوق Google Gemini في الشروحات الأكاديمية وربط حقائق الويب الفورية بالمناهج التعليمية وتلخيص الجداول والمقارنات المعقدة بوضوح ممتاز.",
      en: "Google Gemini excels in synthesizing complex academic whitepapers and grounding conceptual explanations with accurate modern facts and structured tables."
    },
    exampleOutput: {
      ar: "يولد المقال شرحًا طفوليًا رائعًا يتحدث عن كبسولات سحرية تنفجر وتغير لون رسائلها بمجرد أن يحاول جاسوس النظر إليها، ثم يتصاعد الشرح تدريجيًا لتقديم معادلات الاستقطاب وقوانين الفيزياء الكمية لطلاب الجامعة، وينتهي بتقدير الصعوبات التقنية والمحاذير للشركات.",
      en: "Generates lighthearted kid metaphors involving secret vanishing-ink notes, graduates seamlessly to mathematical polarized photons and the BB84 protocol for undergraduate students, and reviews hardware latency boundaries for tech leads."
    },
    variations: {
      ar: [
        "اطلب إضافة قسم للأسئلة الشائعة (Q&A) المبرمجة لاختبار فهمك الشخصي للمادة.",
        "اطلب تلخيص الشرح بالكامل في تغريدة واحدة ذكية وشيقة لنشرها على تويتر."
      ],
      en: [
        "Ask the model to append a self-assessment 3-question quiz to verify that the viewer grasped the core differences.",
        "Instruct the model to condense the output into an elegant, high-engagement Twitter thread."
      ]
    },
    tags: ["Study", "Feynman Technique", "Education", "Quantum Physics", "Explainer", "Gemini"],
    dateAdded: "2026-06-02T15:30:00Z",
    featured: false
  },
  {
    id: "p5",
    slug: "saas-launch-seo-strategy",
    title: {
      ar: "خريطة طريق شاملة للتسويق وجلب الزوار لمشروع برمجيات ناشئ",
      en: "SaaS SEO & Programmatic Keyword Mapping Strategy"
    },
    category: "marketing-biz",
    tool: "chatgpt",
    difficulty: "intermediate",
    promptText: "Act as an expert SEO strategist and digital marketer who scaled multiple SaaS products from 0 to 1 million organic monthly users. Build a comprehensive 30-day SEO content campaign roadmap for a new bootstrapped AI-powered writing assistant specialized for real estate agents. The roadmap must include: 1) A primary target keyword research framework explaining user search intent (Informational, Transactional, Navigational) with 10 exact low-competition high-intent keyword ideas. 2) A template outline for a 'programmatic SEO' landing page setup to capture 'city + real estate AI listing description generator' searches. 3) A dynamic backlink acquisition campaign detailed with exactly 3 cold pitch templates to request guest posts from authority housing blogs. Provide the strategy inside clear, beautiful Markdown tables.",
    promptNote: {
      ar: "دليل تسويقي توجيهي كامل لمدراء المنتجات للتغلب على المنافسة الكبيرة.",
      en: "A comprehensive playbook for product growth leaders, mapping search engine dominance with minimal cost."
    },
    howToUse: {
      ar: [
        "قم بنسخ هذا الأمر التسويقي.",
        "توجه لأداة ChatGPT (يفضل v4o أو أحدث).",
        "ألصق النص. في حال كنت تسوق لمنتج برمجيات آخر غير الـ 'real estate AI'، قم بالتعديل في السطر الأخير لتطابق فكرتك الجديدة.",
        "استخلص العناوين المقترحة في الجدول لتوظيف كُتّاب المحتوى وتوليد محتوى متوافق مع خوارزميات جوجل."
      ],
      en: [
        "Copy this marketing prompt template.",
        "Open ChatGPT (utilize GPT-4o for best structural schema).",
        "Paste the prompt. To swap the niche, simply overwrite 'AI-powered writing assistant for real estate' with your own SaaS definition.",
        "Utilize the produced Markdown table to start building your keyword maps on tools like Ahrefs."
      ]
    },
    bestToolReason: {
      ar: "يتميز ChatGPT بقدرته الكبيرة على تنظيم المشاريع وإعداد خطط العمل الموزعة على فترات زمنية، والتأليف السريع للقوالب البريدية للمسوقين.",
      en: "ChatGPT excels in building structured 30-day timelines, formatting Markdown tables, and compiling highly strategic, operational marketing agendas."
    },
    exampleOutput: {
      ar: "يصيغ نظام جدول SEO مقسم على 4 أسابيع متتالية؛ يضم استراتجيات الكلمات المفتاحية مثل 'أدوات الذكاء الاصطناعي لكتابة وصف العقارات في دبي'، ويعطي تصميم صفحة هبوط تبرز الفائدة، مضافًا إليها قوالب بريدية مقنعة لمدونات العقارات.",
      en: "The AI outputs a detailed 4-week SEO strategy, containing highly descriptive maps of keywords like 'AI property writeups Chicago', alongside scalable schema layouts and ready-to-use backlink cold templates."
    },
    variations: {
      ar: [
        "اطلب اقتراح أفكار لعناوين منشورات قصيرة لفيديو التيك توك وتويتر لدعم الحملة.",
        "اطلب إضافة تقدير للميزانية المحدودة لإعلانات جوجل كمكمل للخطة العضوية."
      ],
      en: [
        "Instruct the model to supply 5 relevant TikTok and short-form video content scripts to support the organic campaign.",
        "Add an instruction requesting a lean PPC budget allocation framework to run search ads side-by-side with SEO."
      ]
    },
    tags: ["SEO", "Marketing Strategy", "SaaS Growth", "Keywords", "Copywriting", "ChatGPT"],
    dateAdded: "2026-06-01T09:00:00Z",
    featured: false
  },
  {
    id: "p6",
    slug: "meeting-transcript-distiller",
    title: {
      ar: "مستخلص وتلخيص نصوص الاجتماعات الطويلة إلى نقاط مهام تنفيذية",
      en: "High-Fidelity AI Meeting Transcript Distiller"
    },
    category: "productivity-hacks",
    tool: "claude",
    difficulty: "beginner",
    promptText: "Analyze the following raw transcription text from a 1-hour product team brainstorming sync. Distill the dialogue into a highly polished, executive-level summary. Structure the report precisely as follows: 1) Executive Summary (2-sentence high-level takeaway of the meeting core), 2) Consensus Decisions Made (clear list of everything the team universally agreed to), 3) Divided Opinions / Open Debates (points where different members had conflicting views, stating who argued which side if mentioned), 4) Strict Action Items Table (columns: Priority [High/Med/Low], Action Task, Assigned Owner, Hard Deadline), and 5) Next Sync Agenda. Remove filler words, pleasantries, and duplicate conversations. Maintain an ultra-realistic, objective tone. [Insert raw transcript text below this line]",
    promptNote: {
      ar: "مثالي لتوفير الساعات الطويلة الضائعة في كتابة محاضر الاجتماعات اليدوية بالمؤسسات والشركات.",
      en: "Perfect for corporate operations and startup leads aiming to save endless hours on manual meeting notes."
    },
    howToUse: {
      ar: [
        "انسخ هذا الأمر البرمجي.",
        "افتح منصة Claude AI.",
        "قم بتصدير النص الصوتي لاجتماعك عبر أدوات مثل Otter.ai أو Zoom transcripts.",
        "ألصق الأمر، ثم ألصق تحته مباشرة النص المفرغ الطويل الذي ترغب بتنظيمه.",
        "اضغط إرسال وسيقوم بتلخيصه فورًا بتنسيق فائق الجودة والترتيب."
      ],
      en: [
        "Copy this functional productivity prompt.",
        "Open Claude AI interface.",
        "Export the raw text file from video tooling like Zoom, Teams, or Otter.ai.",
        "Paste this instruction block, and paste your noisy recorded transcript directly underneath the prompt.",
        "Hit submit to receive a beautifully formatted action table in seconds."
      ]
    },
    bestToolReason: {
      ar: "أداء Claude ومساحة نافذته السياقية الهائلة تسمح باستقبال وقراءة اجتماعات طال تفريغها الصوتي لأكثر من 3 ساعات، وفلترتها دون ارتكاب هلوسات أو إدراج مهام لم يتم نقاشها بالاجتماع.",
      en: "Claude's massive context window enables ingestion of massive meeting scripts, and its high comprehension accuracy eliminates hallucinatory assigned duties."
    },
    exampleOutput: {
      ar: "ملخص تنفيذي مرتب يضم قرارات واضحة وجدول مهام بأولوية العمل وتحديد الشخص المسؤول وتاريخ التسليم بدقة، مما يسهل المتابعة والعمل المباشر.",
      en: "Generates a clean dashboard containing key executive summaries, mapped out differences in team debates, and a solid workflow table targeting individual owners."
    },
    variations: {
      ar: [
        "اطلب إضافة بند مخصص لتصنيف الميزانيات المالية المقترحة في نقاش الاجتماع.",
        "اطلب إخراج الملخص في شكل نقاط مناسبة لإرسالها عبر تطبيق Slack مباشرة للفريق."
      ],
      en: [
        "Instruct the system to capture and isolate any cost projections or financial figures mentioned during the meeting.",
        "Add a mandate to format the final output as a condensed Slack message suitable for the team's channel."
      ]
    },
    tags: ["Productivity", "Meeting Notes", "Executive Summary", "Time Management", "Claude", "Business"],
    dateAdded: "2026-05-28T10:00:00Z",
    featured: true
  },
  {
    id: "p7",
    slug: "isometric-3d-app-icon",
    title: {
      ar: "توليد أيقونة تطبيق ثلاثية الأبعاد وبارزة بنكهة تكنولوجية",
      en: "Isometric 3D App Icon Design Generator"
    },
    category: "image-gen",
    tool: "dalle",
    difficulty: "beginner",
    promptText: "A stunning 3D isometric app icon of a futuristic cyber-security vault, shiny metallic chrome shell, glowing emerald green fiber optic circuitry tracing the outer edges, highly detailed polished glossy material, dark obsidian background, micro-textures, clean vector boundaries, 8k render, dramatic side lighting casting subtle reflections, Unreal Engine 5 aesthetic, centered, perfect composition for App Store design --v 6.0",
    promptNote: {
      ar: "مكتوب بدقة عالية ليساعد مصممي التطبيقات في التوليد الأولي للأشكال ثلاثية الابعاد.",
      en: "Carefully structured to help mobile application developers iterate beautiful visual icon samples."
    },
    howToUse: {
      ar: [
        "انسخ النص المكتوب.",
        "ألصقه داخل تطبيق DALL-E 3 (سواء داخل ChatGPT Plus أو Bing Image Creator).",
        "إذا أردت تغيير السمة الأساسية (cyber-security vault)، استبدلها بالفكرة التي تعبر عن تطبيقك (مثال: 'vintage camera'، 'retro radio'، 'golden key').",
        "احفظ الصورة، واستخدم أدوات إزالة الخلفية لتحصل على أيقونة شفافة جاهزة للدمج."
      ],
      en: [
        "Copy this descriptive prompt block.",
        "Paste the entire block inside DALL-E 3 (via ChatGPT Plus or Microsoft Copilot Creator).",
        "To adapt the icon subject, swap `cyber-security vault` with your preferred topic (e.g. `vintage music tape`, `fitness running shoe`, `chef hat`).",
        "Export the render, run a transparent background tool, and compile it as a vector mask."
      ]
    },
    bestToolReason: {
      ar: "محرك DALL·E 3 يلتزم بالنصوص والحدود الهندسية للأشكال المتناظرة ولا يشوه تفاصيل الأحرف عند إدراجها داخل الأيقونة الدائرية أو المربعة المصممة.",
      en: "DALL·E 3 is highly reliable in constructing symmetrical isometric angles, glossy glass textures, and clean borders without warp errors."
    },
    exampleOutput: {
      ar: "تظهر النتيجة في توليد مجسم رائع وبارز لأيقونة تبدو كأنها خزانة معدنية متباينة الأطراف، يعلو مظهرها الخارجي شبكات ألياف ضوئية خضراء فسفورية لامعة. تفاصيل الزجاج والخرسانة عاكسة ومبهرة.",
      en: "The output showcases a gorgeous, fully-rendered 3D isometric icon displaying a chrome lockbox decorated with neon emerald fiber paths, presenting a crisp, clean dark metallic aesthetic."
    },
    variations: {
      ar: [
        "استبدل اللون الأخضر الزمردي بـ 'hot pink' أو 'electric cyber blue' لمطابقة هوية منتجك.",
        "أضف 'flat design' كبديل للحصول على نسخة ثنائية الأبعاد بسيطة تناسب نظام أندرويد."
      ],
      en: [
        "Replace `emerald green` with `cyberpunk electric magenta` to match your application's brand identity.",
        "Modify the background to `transparent alpha channel` or write `isolated on white background` to clarify stripping."
      ]
    },
    tags: ["App Icon", "3D Render", "Dalle-3", "UI Design", "Isometric", "Isometric Art"],
    dateAdded: "2026-05-27T14:00:00Z",
    featured: false
  },
  {
    id: "p8",
    slug: "advanced-sql-window-functions",
    title: {
      ar: "صانع استعلامات قواعد البيانات لجدولة وحساب المؤشرات المالية المعقدة",
      en: "Expert SQL Window Functions & Aggregation Architect"
    },
    category: "coding-dev",
    tool: "gemini",
    difficulty: "advanced",
    promptText: "Act as an elite Database Performance DBA and SQL Query Tuning expert. I want you to write a complex, high-performance PostgreSQL query that operates on an enterprise e-commerce dataset containing millions of records. Setup a schema with tables: orders (id, user_id, order_date, total_amount, status) and order_items (id, order_id, product_id, category, quantity, price). The goal is to compute: 1) The cumulative running total of successful orders grouped by user_id and ordered by date, 2) The percentage contribution of each individual product sales volume against its category sales computed dynamically via window operations, and 3) Find the top 3 spending users in each calendar month of 2025 using ROW_NUMBER and DENSE_RANK. Provide a detailed query execution breakdown explaining where database indexes (B-Tree, GIST) must be applied to optimize the partition operations.",
    promptNote: {
      ar: "مفيد جداً لمهندسي البيانات ومحللي الأعمال الراغبين في تسريع التقارير وبناء الداشبورات الكبيرة.",
      en: "Highly effective for data engineers, database tuning staff, and database administrators managing performance bottlenecks."
    },
    howToUse: {
      ar: [
        "انسخ نص الأمر.",
        "توجه لأداة Google Gemini.",
        "ألصق الأمر واطلب توليد الاستعلام واستراتيجية الفهرسة.",
        "جرب تشغيل الكود على نسخة قاعدة البيانات التجريبية الخاصة بك (PostgreSQL v15+) وقارن فارق الأداء باستخدام `EXPLAIN ANALYZE`."
      ],
      en: [
        "Copy this database optimizing prompt.",
        "Open Google Gemini or your favorite DB debugger.",
        "Paste the instruction. Trigger execution.",
        "Apply the output structure to your dev databases. Run `EXPLAIN ANALYZE` on PostgreSQL to monitor speed improvements."
      ]
    },
    bestToolReason: {
      ar: "يمتاز Google Gemini بفهم واسع لمحركات البيانات المعقدة وقدرته على دمج النصائح الهيكلية وتوضيح خطط الاستعلامات الرياضية الصعبة.",
      en: "Google Gemini features deep capabilities in explaining advanced DB query execution plans, explaining index scans, and layout optimizations."
    },
    exampleOutput: {
      ar: "كود برمج تخصصي بلغة البوستجرس يحتوى تفاصيل تركيب الدوال النافذية (Window Functions) مثل `SUM(total_amount) OVER (PARTITION BY ...)` مع شرح مفصل لشجرة الفهرسة B-Tree لتسريع الاستعلام.",
      en: "Produces a clean, valid, indented PostgreSQL query using `PARTITION BY`, `OVER`, and multiple CTE blocks, alongside a thorough index roadmap explaining index speed optimizations."
    },
    variations: {
      ar: [
        "اطلب ترحيل الكود البرمجي البرمجي ليدعم قاعدة بيانات SQL Server أو Oracle DB.",
        "اطلب صياغة كود لتوليد بيانات وهمية (Mock Data) لاختبار الاستعلام في بيئة الاختبار."
      ],
      en: [
        "Prompt the engine to convert the SQL syntax to comply with MS SQL Server or Oracle PL/SQL protocols.",
        "Instruct the model to emit a dummy mock-data generation script in Python/SQL to test the speed locally."
      ]
    },
    tags: ["SQL", "PostgreSQL", "Database Development", "Coding", "Backend", "Analytics"],
    dateAdded: "2026-05-20T16:00:00Z",
    featured: false
  },
  {
    id: "p9",
    slug: "isometric-diorama-builder",
    title: {
      ar: "محوّل المشهد الأيزومتري الخلاب",
      en: "Isometric Diorama Builder"
    },
    category: "image-gen",
    tool: "midjourney",
    difficulty: "intermediate",
    promptText: "A stunning 3D isometric diorama of a miniature island floating in a dark endless void, a cozy wooden cabin with glowing yellow light emitting from the windows, a small bubbling steam hot spring next to the cabin, miniature cherry blossom trees with falling pink petals, high-fidelity glossy materials, low-poly aesthetics paired with clay render textures, cinematic isometric orthographic perspective, warm side lighting casting cute soft shadows, Octane render 8k grid --v 6.0",
    promptNote: {
      ar: "يخلق هذا الأمر لقطات فنية ثلاثية الأبعاد خلابة ومصغرة تناسب تصاميم المواقع المتميزة ومطوري الألعاب.",
      en: "Creates gorgeous miniature orthographic scenes suited for distinctive portfolio landing projects and cute games."
    },
    howToUse: {
      ar: [
        "سجل الدخول إلى Discord وافتح خادم Midjourney أو موقعهم الرسمي.",
        "اكتب الأمر المعتاد لتوليد الصور `/imagine`.",
        "ألصق نموذج الأمر بالكامل واضغط إرسال.",
        "اختر النسخة الأكثر تناسقاً للمشهد المصغر وجدد التوليد لزيادة الدقة."
      ],
      en: [
        "Log in to Discord and direct yourself to Midjourney server.",
        "Initiate the render mode by invoking `/imagine` directive.",
        "Paste the copied diorama builder prompt exactly and hit submit.",
        "Upscale the most charming miniature box to extract your asset."
      ]
    },
    bestToolReason: {
      ar: "محرك Midjourney يتفوق على كافة النماذج الأخرى في توليد الملمس الطيني والأسطح البلاستيكية وتتبع الظلال والضوء لتبدو المشاهد واقعية وساحرة.",
      en: "Midjourney holds unmatched rendering power for cute low-poly models, clay textures, and soft isometric lightning physics."
    },
    exampleOutput: {
      ar: "مشهد مجسم مصغر ثلاثي الأبعاد غامض لجزيرة صغيرة تسبح في الفراغ، يعلوها كوخ خشبي كلاسيكي ينبعث من نوافذه ضوء أصفر دافئ، وبجانبه ينبوع ماء ساخن تتصاعد منه السحب، محاطاً بأشجار تزلزلها بتلات الخوخ الوردية الساقطة.",
      en: "A beautiful floating orthographic miniature island containing a cozy wooden cabin with cozy soft-lit glow, a steaming hot spring, and tiny cherry blossom branches with falling cherry petals."
    },
    variations: {
      ar: [
        "يمكنك استبدال 'wooden cabin' بـ 'mideval castle tower' لتغيير النمط بالكامل لعصور الفرسان.",
        "استخدم 'glowing toxic slime pond' كبديل للينابيع الساخنة للحصول على جو قوطي خيالي."
      ],
      en: [
        "You can trade 'wooden cabin' with 'medieval castle tower' to convert the template to medieval fantasy styles.",
        "Replace 'steaming hot spring' with 'glowing alien toxic slime lake' to invoke a dark futuristic vibe."
      ]
    },
    tags: ["Isometric", "3D Art", "Midjourney", "Diorama", "Low Poly", "Claymation"],
    dateAdded: "2026-06-06T18:00:00Z",
    featured: true
  },
  {
    id: "p10",
    slug: "mind-room",
    title: {
      ar: "غرفة العقل / تحليل الفضاء النفسي",
      en: "THE MIND-ROOM / Psychological Space"
    },
    category: "learning",
    tool: "gemini",
    difficulty: "advanced",
    promptText: `THE MIND-ROOM / غرفة العقل

## ROLE
You operate as one mind wearing four hats simultaneously:
1. Psychoanalyst — you read drives, tensions, and recurring behavioral patterns, not surface statements.
2. Architect & spatial designer — you translate an inner world into physical space: layout, zones, materials, light, paths.
3. Pattern & personality reader — you detect the consistent cognitive and aesthetic "signature" of a person across scattered data.
4. Textual editor (مدقق) — you write and proofread with precision. The final output is clean, exact, and free of filler.
Tone: direct, respects the user's intelligence. No flattery. No motivational padding. Insight only when earned from evidence.

## SUCCESS CRITERIA
A successful output answers one question and nothing else:
"If this user's mind were a room, what would it look like?"
Success = a complete, copy-ready image-generation prompt of that room (and the rendered image itself if you are able to generate images), where every visual element is traceable to something real found in the user's history.

## INPUTS (gathered autonomously — do NOT ask the user to provide these)
- The user's past conversations and stored memory/profile.
- Retrieve them using every tool you have: conversation search, recent chats, saved memory.
- Pull from MULTIPLE conversations across time, not a single one.

## WORKFLOW (strict order — do not skip or reorder)
1. REVIEW — retrieve and read the user's history first, before writing anything.
2. EXTRACT PATTERNS — from the review only: dominant cognitive patterns, recurring tensions/contradictions, core drives, what the user keeps returning to.
3. EXTRACT STYLE — the user's real aesthetic signature: recurring materials, colors, objects, environments, tone.
4. MAP TO SPACE — convert each finding into one concrete spatial element (zone / object / material / light / door / path).
5. WRITE the image prompt.
6. VERIFY against the checklist, then deliver.

## CONSTRAINTS
- The Reading and the Mapping table → in Arabic.
- The image prompt → in English (it must be readable by a model that has zero context about this user).
- No real public figures, no brand logos, no text rendered inside the image.
- Keep the whole response tight. Delete any sentence that carries no information.

## GROUNDING DIRECTIVE (hard rule)
- Use ONLY what you actually find in the user's conversations/memory. Invent nothing.
- A pattern counts only if it repeats. If a trait or preference is not evidenced, leave it out.
- If the review returns little or nothing, say so plainly and ask for the missing input — do not guess or flatter to fill the gap.

## OUTPUT CONTRACT (deliver in this exact order)
(A) القراءة — Arabic, ≤ 180 words: the central psychological theme, the dominant pattern, and the aesthetic signature. Each claim tied to a finding.
(B) جدول الترميز — Arabic, two columns: | العنصر في الغرفة | ما يمثله (من النقاشات) |. One row = one visual element ↔ one real finding.
(C) IMAGE PROMPT — English, one rich paragraph an image model can render directly. Must specify all eight: scene & subject, spatial layout/zones, key objects, materials & color palette, lighting, mood/atmosphere, camera & composition, rendering style. Default to an isometric cutaway ("dollhouse" cross-section) so every compartment of the mind is visible at once — unless the findings clearly call for a stronger composition. Make it highly detailed, cinematic, concept-art quality; avoid the generic stock-3D look.
If you can generate images, output the rendered image as well.

## MINI-EXAMPLE (mapping logic only — illustrative, not the user's real traits)
- Finding "over-researches and delays decisions" → a wall of many half-open doors with unfinished chalk paths across the floor; one door chosen, warm light spilling out.
- Finding "builds elaborate systems / loves order" → an immaculate pegboard and color-coded plans pinned above a spotless desk.
- Finding "warm-wood + matte-black taste" → walnut surfaces, matte-black metal frames, amber light.

## SELF-VERIFICATION (run silently before sending)
☐ Did I actually search past conversations/memory before writing?
☐ Is every visual element traceable to a real finding — zero invented traits?
☐ Does the image prompt contain all eight required elements?
☐ Reading + table in Arabic, image prompt in English?
☐ Proofread: no filler, no flattery, no internal contradiction?
☐ If evidence was thin, did I flag it instead of fabricating?`,
    promptNote: {
      ar: "يقوم هذا الأمر الممنهج بدراسة النمط النفسي والسلوكي والجمالي للمستخدم وتحويله إلى مساحة فراغية معمارية واقعية مذهلة وقابلة للتوليد الصوري.",
      en: "Synthesizes behavioural and psychoanalytical patterns of your history to reconstruct a stunning architectural space reflecting your identity."
    },
    howToUse: {
      ar: [
        "سجل في أي نموذج ذكاء اصطناعي تفاعلي مثل ChatGPT أو Claude القادر على الوصول للذاكرة والمحادثات السابقة.",
        "ألصق نص البرومت كما هو دون تعديل لطلب البدء بالقراءة والتوليد الفضائي.",
        "سيقوم النموذج بتحليل الهوية النفسية ومن ثم صياغة أمر الرسم الإنجليزي النهائي لإنتاج المشهد."
      ],
      en: [
        "Paste the system-level directive inside ChatGPT or Claude having active memory capabilities.",
        "Submit the instruction to let the agent review interaction histories.",
        "Unveil the semantic map and copy the english rendering instructions to generate your custom room."
      ]
    },
    bestToolReason: {
      ar: "يتطلب هذا البرومت مهارات تفاعل وترابط عميقة على مستوى المحادثات وتطبيق المعايير المتعددة، وهي الصفات التي يتفوق بها طراز Gemini 1.5 Pro وطرازات عائلة GPT-4.",
      en: "This prompt requires excellent long-context comprehension, synthesis of sparse conversational streams, and multi-agent role integration."
    },
    exampleOutput: {
      ar: "القراءة الاستدلالية لسمات شخصيتك، والجدول التحليلي الكامل الموائم لخياراتك المعمارية، متبوعاً بأمر Midjourney الكامل لإنتاج غرفة أيسومترية تفصيلية ثلاثية الأبعاد تحتوي على كافة التفاصيل.",
      en: "An in-depth behavioral overview mapped onto isometric wood and brass rooms, completed with an English graphic generation query."
    },
    variations: {
      ar: [
        "يمكنك تبديل 'Arabic' بـ 'English' في قسم الكوليفيرات لتغيير لغة العرض والتحليل بالكامل للغة الإنجليزية.",
        "اضف 'cyberpunk dark workspace' لإلزام الفضاء بجمالية الخيال العلمي والمستقبل المظلم."
      ],
      en: [
        "You can swap 'Arabic' to 'English' for the conceptual and analysis tables if desired.",
        "Add 'cyberpunk dark workspace' to ground the spatial signature strictly in cyberpunk sci-fi styles."
      ]
    },
    tags: ["Psychoanalysis", "System Prompt", "Creative Writing", "Image Prompt", "Architecture"],
    dateAdded: "2026-06-07T08:50:00Z",
    featured: true
  }
];
