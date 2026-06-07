export interface Category {
  id: string;
  name: { ar: string; en: string };
  colorClass: string; // Tailwind class corresponding to the palette (e.g. bg-accent, bg-brutal-pink, bg-brutal-cyan, bg-brutal-lime)
  hexColor: string;   // Hex color for styling fallback
  iconName: string;   // Lucide icon name string
  description: { ar: string; en: string };
}

export interface Tool {
  id: string;
  name: string;
  url: string;
  note: { ar: string; en: string };
}

export const categories: Category[] = [
  {
    id: "image-gen",
    name: { ar: "توليد الصور والفن", en: "Image Generation & Art" },
    colorClass: "bg-brutal-lime",
    hexColor: "#C6FF3D",
    iconName: "Image",
    description: {
      ar: "أوامر مذهلة مخصصة لإنتاج تصاميم فنية، صور واقعية، خلفيات، رموز ورسومات ثلاثية الأبعاد باستخدام أرقى محركات التوليد المبتكرة.",
      en: "Breathtaking prompts optimized to render concept art, hyper-realistic photos, web icons, assets, and graphics via advanced diffusion engines."
    }
  },
  {
    id: "writing-copy",
    name: { ar: "الكتابة والإنشاء الإبداعي", en: "Creative Writing & Copy" },
    colorClass: "bg-brutal-pink",
    hexColor: "#FF4D8D",
    iconName: "PenTool",
    description: {
      ar: "كتابة المقالات، رسائل البريد الاحترافية، منشورات التواصل الاجتماعي، والتقارير بأعلى درجات المصداقية والتناسق اللغوي.",
      en: "Draft compelling newsletters, cold sales emails, engaging social posts, and professional reports with highly coherent tone styles."
    }
  },
  {
    id: "coding-dev",
    name: { ar: "البرمجة والتطوير", en: "Programming & Dev" },
    colorClass: "bg-brutal-cyan",
    hexColor: "#00E0D5",
    iconName: "Code",
    description: {
      ar: "هيكلة الأكواد البرمجية، اكتشاف وإصلاح العيوب (Debugging)، إنشاء استعلامات SQL، وشرح التقنيات البرمجية المعقدة بنقرات بسيطة.",
      en: "Scaffold full-featured clean code, debug syntax errors, build complex SQL schema, and decipher logical architectures instantly."
    }
  },
  {
    id: "study-learning",
    name: { ar: "التعليم والتعلم الذاتي", en: "Study & Lifelong Learning" },
    colorClass: "bg-accent",
    hexColor: "#FFE600",
    iconName: "BookOpen",
    description: {
      ar: "تبسيط النظريات العلمية المعقدة، وضع خطط دراسية ومناقشة تقارير، وصياغة أسئلة تفاعلية ومحاكاة للامتحانات الشخصية.",
      en: "Simplify complex conceptual topics, design highly tailored study roadmaps, compile flashcards, and simulate hard oral exams."
    }
  },
  {
    id: "marketing-biz",
    name: { ar: "التسويق والأعمال التجارية", en: "Marketing & Business Strategy" },
    colorClass: "bg-brutal-lime",
    hexColor: "#C6FF3D",
    iconName: "Briefcase",
    description: {
      ar: "أدوات التخطيط الاستراتيجي، إستراتيجيات السيو (SEO)، إعداد إعلانات مميزة وتحليل المنافسين وسلوك السوق.",
      en: "Formulate bulletproof SaaS launch plans, SEO keyword mapping, write highly clickable ad copies, and dissect micro-market stats."
    }
  },
  {
    id: "productivity-hacks",
    name: { ar: "تحسين الإنتاجية وتنظيم الوقت", en: "Productivity & Organisation" },
    colorClass: "bg-brutal-pink",
    hexColor: "#FF4D8D",
    iconName: "Sparkles",
    description: {
      ar: "تنظيم جدول اليوم، تلخيص الاجتماعات الطويلة، تذكيرات ذكية وهيكلة المهام اليومية المتراكمة بطريقة سلسة.",
      en: "Summarize dry transcript logs, prioritize overwhelming task backlogs, draft strict meeting agendas, and optimize personal schedules."
    }
  }
];

export const tools: Tool[] = [
  {
    id: "midjourney",
    name: "Midjourney",
    url: "https://www.midjourney.com",
    note: {
      ar: "أفضل مولد صور فني على الإطلاق، يتميز بإنتاج صور سينمائية فائقة الدقة الفنية.",
      en: "The gold standard for cinematic digital art, stunning lighting, and hyperrealistic concept renders."
    }
  },
  {
    id: "dalle",
    name: "DALL·E 3",
    url: "https://chat.openai.com",
    note: {
      ar: "يتميز بالالتزام الدقيق جدًا بالنصوص المكتوبة والأبعاد الهندسية والرموز الإرشادية.",
      en: "Exceptional text rendering accuracy, layout control, and geometric understanding inside ChatGPT."
    }
  },
  {
    id: "gemini",
    name: "Google Gemini",
    url: "https://gemini.google.com",
    note: {
      ar: "رائد في تحليل النوافذ السياقية الطويلة والبحث الفوري المترابط على الويب وشرح المفاهيم.",
      en: "Superb for deep web-grounded research, processing massive contextual data, and real-time knowledge synthesis."
    }
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    url: "https://chatgpt.com",
    note: {
      ar: "الأداة الأكثر شهرة وتنوعًا، تقدم أجوبة سريعة ومتوازنة لمختلف أنواع المهام اليومية والكتابة.",
      en: "The most widely used multi-purpose assistant, optimal for creative brainstorming, translations, and everyday tasks."
    }
  },
  {
    id: "claude",
    name: "Claude AI",
    url: "https://claude.ai",
    note: {
      ar: "أفضل نموذج على الإطلاق للكتابة الطويلة والترجمة والمهام المعقدة التي تتطلب نبرة طبيعية وأمن برمجي ودقة عالية.",
      en: "State-of-the-art capability in logical reasoning, writing natural long-form prose and programming complex features."
    }
  },
  {
    id: "leonardo",
    name: "Leonardo.Ai",
    url: "https://leonardo.ai",
    note: {
      ar: "منصة ممتازة لتوليد الصور تمنحك إعدادات ومستودعات نماذج مدربة مسبقًا بدقة للتعديل والتحكم الكامل.",
      en: "Powerful image suite that provides fine-tuned custom models and comprehensive canvas edit controls."
    }
  },
  {
    id: "runway",
    name: "Runway Gen-3",
    url: "https://runwayml.com",
    note: {
      ar: "القمّة الحالية ومولد الفيديوهات الاحترافي لتوليد لقطات وحركات واقعية للغاية.",
      en: "Industry-leading professional text-to-video diffusion and realistic motion generation platform."
    }
  }
];
