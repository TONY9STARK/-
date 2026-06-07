export interface IQQuestion {
  id: number;
  question: { ar: string; en: string };
  options: { ar: string[]; en: string[] };
  correctIndex: number;
  explanation: { ar: string; en: string };
}

export const iqQuestions: IQQuestion[] = [
  {
    id: 1,
    question: {
      ar: "ما هو الرقم الذي يجب أن يحل محل علامة الاستفهام في السلسلة التالية؟\n2، 5، 11، 23، 47، ؟",
      en: "Which number should replace the question mark in the following sequence?\n2, 5, 11, 23, 47, ?"
    },
    options: {
      ar: ["95", "96", "89", "101"],
      en: ["95", "96", "89", "101"]
    },
    correctIndex: 0,
    explanation: {
      ar: "النمط هو ضرب الرقم السابق في 2 ثم إضافة 1. (47 * 2 = 94 + 1 = 95).",
      en: "The pattern is: Multiply the previous number by 2 and then add 1. (47 * 2 = 94 + 1 = 95)."
    }
  },
  {
    id: 2,
    question: {
      ar: "إذا كان كل الكعك لذيذ، وبعض الأطعمة اللذيذة غالية. أي من الاستنتاجات التالية صحيح بالضرورة؟",
      en: "If all cakes are delicious, and some delicious foods are expensive. Which of the following conclusions is absolutely true?"
    },
    options: {
      ar: [
        "كل الأطعمة الغالية كعك.",
        "بعض الكعك قد يكون غالي الثمن.",
        "كل الكعك غالي الثمن.",
        "لا توجد كعكات غالية الثمن أبداً."
      ],
      en: [
        "All expensive foods are cakes.",
        "Some cakes might be expensive.",
        "All cakes are expensive.",
        "No cakes are ever expensive."
      ]
    },
    correctIndex: 1,
    explanation: {
      ar: "لأن بعض الأغذية اللذيذة غالية، والكعك كله لذيذ، فمن الممكن منطقياً أن يكون بعض من هذا الكعك ضمن الأغذية الغالية الثمن.",
      en: "Since some delicious foods are expensive and all cakes are delicious, there is a logical overlap possibility where some cakes might be expensive."
    }
  },
  {
    id: 3,
    question: {
      ar: "كتاب وقلم يبلغ سعرهما معاً 110 دولارات. إذا كان سعر الكتاب يزيد بمقدار 100 دولار عن سعر القلم، فما هو سعر القلم؟",
      en: "A book and a pen cost $110 in total. If the book costs $100 more than the pen, how much does the pen cost?"
    },
    options: {
      ar: ["10 دولارات", "5 دولارات", "15 دولار", "20 دولار"],
      en: ["$10", "$5", "$15", "$20"]
    },
    correctIndex: 1,
    explanation: {
      ar: "إذا كان القلم = س، فإن الكتاب = س + 100. المجموع: س + (س + 100) = 110، إذن 2س = 10، وبالتالي س = 5 دولارات.",
      en: "Let the pen be x. The book is x + 100. Their sum is x + (x + 100) = 110, so 2x = 10, which means x = $5."
    }
  },
  {
    id: 4,
    question: {
      ar: "ابحث عن الشكل أو الكلمة الشاذة غير المتناسبة مع المجموعة التالية:\nحديد، نحاس، أكسجين، ذهب، فضة",
      en: "Find the odd one out from the following group:\nIron, Copper, Oxygen, Gold, Silver"
    },
    options: {
      ar: ["حديد", "أكسجين", "ذهب", "فضة"],
      en: ["Iron", "Oxygen", "Gold", "Silver"]
    },
    correctIndex: 1,
    explanation: {
      ar: "الأكسجين غاز، بينما بقية العناصر معادن صلبة في درجة الحرارة الطبيعية.",
      en: "Oxygen is a gas, whereas all other items listed are solid metals at room temperature."
    }
  },
  {
    id: 5,
    question: {
      ar: "إذا قمت بلف ورق مقوى على هيئة مكعب، وكان أحد الأوجه مدهوناً باللون الأحمر وثلاثة أوجه متجاورة له مدهونة باللون الأزرق، كم وجهًا يتبقى بدون دهان؟",
      en: "If you fold a piece of cardboard into a cube, and one face is painted red and three adjacent faces are painted blue, how many unpainted faces are left?"
    },
    options: {
      ar: ["وجه واحد", "وجهان", "ثلاثة أوجه", "لا شيء"],
      en: ["1 face", "2 faces", "3 faces", "0 faces"]
    },
    correctIndex: 1,
    explanation: {
      ar: "المكعب له 6 أوجه إجمالاً. وجه واحد أحمر + 3 أوجه زرقاء = 4 أوجه مدهونة. يتبقى وجهان بدون دهان (6 - 4 = 2).",
      en: "A cube has 6 faces in total. 1 painted red + 3 painted blue = 4 painted faces. Remaining unpainted faces = 6 - 4 = 2."
    }
  },
  {
    id: 6,
    question: {
      ar: "إذا كان أحمد يسير بسرعة 6 كم/ساعة، فكم من الوقت يستغرق لقطع مسافة 15 كم؟",
      en: "If Ahmad walks at a constant speed of 6 km/h, how long will it take him to travel a distance of 15 km?"
    },
    options: {
      ar: ["ساعتان", "ساعتان ونصف", "ثلاث ساعات", "ساعة ونصف"],
      en: ["2 hours", "2.5 hours", "3 hours", "1.5 hours"]
    },
    correctIndex: 1,
    explanation: {
      ar: "الزمن = المسافة / السرعة. (15 كم / 6 كم/ساعة = 2.5 ساعة).",
      en: "Time = Distance / Speed. (15 km / 6 km/h = 2.5 hours)."
    }
  },
  {
    id: 7,
    question: {
      ar: "أكمل السلسلة الحرفية التالية:\nأ، ج، هـ، ز، ؟",
      en: "Complete the letter sequence:\nA, C, E, G, ?"
    },
    options: {
      ar: ["ط", "ي", "ك", "ح"],
      en: ["I", "J", "H", "K"]
    },
    correctIndex: 0,
    explanation: {
      ar: "الحروف تقفز بمقدار حرف واحد في كلا اللغتين (تخطي حرف واحد بين كل خطوة). ط تقابل I في الترتيب المقابل للأحرف.",
      en: "The letters skip one step each time in the alphabet (A -skip B- C -skip D- E -skip F- G -skip H- I)."
    }
  },
  {
    id: 8,
    question: {
      ar: "خمسة عمال يستطيعون بناء خمس طاولات في خمس ساعات. كم ساعة يستغرق 50 عاملًا لبناء 50 طاولة؟",
      en: "If 5 workers can build 5 tables in 5 hours, how many hours does it take 50 workers to build 50 tables?"
    },
    options: {
      ar: ["ساعة واحدة", "5 ساعات", "50 ساعة", "25 ساعة"],
      en: ["1 hour", "5 hours", "50 hours", "25 hours"]
    },
    correctIndex: 1,
    explanation: {
      ar: "العلاقة تشير إلى أن كل عامل يستغرق 5 ساعات لإنتاج طاولة واحدة بشكل متوازٍ. بالتالي 50 عاملاً سينتجون 50 طاولة في نفس الخمس ساعات.",
      en: "The rate is parallel: each single worker takes exactly 5 hours to construct 1 table. Therefore, 50 workers working in parallel take 5 hours to make 50 tables."
    }
  },
  {
    id: 9,
    question: {
      ar: "أي من الأعداد التالية لا ينتمي لنفس النمط السائد في القائمة؟\n9، 16، 25، 30، 36، 49",
      en: "Which number does not fit the prevailing mathematical pattern in the list?\n9, 16, 25, 30, 36, 49"
    },
    options: {
      ar: ["16", "30", "36", "49"],
      en: ["16", "30", "36", "49"]
    },
    correctIndex: 1,
    explanation: {
      ar: "جميع الأرقام الأخرى هي مربعات كاملة لأعداد صحيحة (3² = 9، 4² = 16، 5² = 25، 6² = 36، 7² = 49). أما الرقم 30 فليس مربعاً كاملاً.",
      en: "All other integers in the list are perfect squares (3², 4², 5², 6², 7²). 30 is not a perfect square."
    }
  },
  {
    id: 10,
    question: {
      ar: "إذا سار كلب في اتجاه الجنوب، ثم استدار لليمين، ثم استدار لليسار، ثم استدار للخلف. ما هو الاتجاه الذي يسير فيه الآن؟",
      en: "If a dog walks South, turns right, then turns left, and then turns 180 degrees backwards. What direction is it facing now?"
    },
    options: {
      ar: ["الشرق", "الغرب", "الشمال", "الجنوب"],
      en: ["East", "West", "North", "South"]
    },
    correctIndex: 2,
    explanation: {
      ar: "يسير جنوبًا -> يستدير يمينًا (يتجه غربًا) -> يسير يسارًا (يتجه جنوبًا) -> يستدير للخلف (يتجه شمالًا).",
      en: "Walking South -> turns right (faces West) -> turns left (faces South) -> turns backwards (faces North)."
    }
  },
  {
    id: 11,
    question: {
      ar: "قبل 3 سنوات، كان عمر فهد ضعفي عمر محمد. إذا كان عمر فهد الآن 15 سنة، فكم عمر محمد الآن؟",
      en: "Three years ago, Fahad was twice as old as Mohammad. If Fahad is 15 years old now, how old is Mohammad now?"
    },
    options: {
      ar: ["6 سنوات", "9 سنوات", "11 سنة", "7 سنوات"],
      en: ["6 years old", "9 years old", "11 years old", "7 years old"]
    },
    correctIndex: 1,
    explanation: {
      ar: "عمر فهد قبل 3 سنوات كان 12 سنة. في ذلك الوقت كان يبلغ ضعف عمر محمد، مما يعني عمر محمد كان حينها 6 سنوات. إذن عمر محمد الآن 9 سنوات.",
      en: "Fahad is 15 now, so 3 years ago he was 12. At that time, Mohammad was half his age (6). Today, Mohammad is 6 + 3 = 9 years old."
    }
  },
  {
    id: 12,
    question: {
      ar: "إذا كان الرمز (X) يعني الضرب، والرمز (+) يعني القسمة. فما هي قيمة العملية التالية بالاستناد إلى هذه القائمة؟\n12 + 3 X 4",
      en: "If operational symbol (X) stands for multiplication and (+) stands for division. What is the value of:\n12 + 3 X 4?"
    },
    options: {
      ar: ["16", "8", "12", "4"],
      en: ["16", "8", "12", "4"]
    },
    correctIndex: 0,
    explanation: {
      ar: "نبدأ بالتعويض: 12 تقسيم 3 ضرب 4 = (12 ÷ 3) * 4 = 4 * 4 = 16.",
      en: "Substitute the symbols: 12 division 3 multiplication 4 = (12 / 3) * 4 = 4 * 4 = 16."
    }
  },
  {
    id: 13,
    question: {
      ar: "في عائلة خالد، لديه 3 شقيقات، ولكل شقيقة شقيقان اثنان. كم عدد أفراد الأطفال (أبناء وبنات) في العائلة؟",
      en: "In Khaled's family, he has exactly 3 sisters, and every sister has exactly 2 brothers. How many children are there in the family?"
    },
    options: {
      ar: ["6 أطفال", "5 أطفال", "7 أطفال", "9 أطفال"],
      en: ["6 children", "5 children", "7 children", "9 children"]
    },
    correctIndex: 1,
    explanation: {
      ar: "الأخوات الـ3 يتشاركن نفس الأشقاء الذكور. وبما أن كل واحدة لها شقيقان، وبما أن أحدهما هو خالد، فيوجد خالد وأخ آخر (شقيقان). بالتالي المجموع 3 أخوات + شقيقان = 5 أطفال.",
      en: "The 3 sisters share the same brothers. Since each sister has 2 brothers, and Khaled is one of them, there is Khaled and another boy. Thus: 3 girls + 2 boys = 5 children."
    }
  },
  {
    id: 14,
    question: {
      ar: "ما الكلمة التي ترتبط منطقياً بـ 'شجرة' مثل ارتباط 'ريشة' بـ 'طائر'؟",
      en: "Which word relates to 'Tree' in the exact same logical way that 'Feather' relates to 'Bird'?"
    },
    options: {
      ar: ["جذر", "ورقة شجر", "غصن", "ثمرة"],
      en: ["Root", "Leaf", "Branch", "Fruit"]
    },
    correctIndex: 1,
    explanation: {
      ar: "الرياش يغطي طائر ويمثل جزءاً متكرراً وخارجياً منه، والورقة تغطي وتتوزع على الشجرة في نفس الصياغة البيولوجية الخضراء.",
      en: "Feathers cover a bird and are lightweight repeated elements detached easily; leaves cover a tree in the same structural manner."
    }
  },
  {
    id: 15,
    question: {
      ar: "إذا كانت السلسلة تسير بالشكل التالي: 100، 99، 96، 91، 84، ؟ فما هو الرقم التالي؟",
      en: "If the sequence goes: 100, 99, 96, 91, 84, ? What is the next logical number?"
    },
    options: {
      ar: ["75", "73", "77", "80"],
      en: ["75", "73", "77", "80"]
    },
    correctIndex: 0,
    explanation: {
      ar: "النمط هو طرح الأرقام الفردية المتتالية: -1، -3، -5، -7، والخطوة التالية طرح -9. (84 - 9 = 75).",
      en: "The pattern is subtracting consecutive odd numbers (-1, -3, -5, -7). Next step is subtracting 9: 84 - 9 = 75."
    }
  },
  {
    id: 16,
    question: {
      ar: "إذا كان لون السيارة (أ) أسرع من السيارة (ب) والسيارة (ب) أبطأ من السيارة (ج). هل السيارة (أ) بالضرورة أسرع من السيارة (ج)؟",
      en: "If car A is faster than car B, and car B is slower than car C. Is car A definitely faster than car C?"
    },
    options: {
      ar: ["نعم", "لا، ليس بالضرورة", "مستحيل تماماً", "كانا متساويين"],
      en: ["Yes", "No, not necessarily", "No, impossible", "They are equal"]
    },
    correctIndex: 1,
    explanation: {
      ar: "لا نعرف السرعة النسبية بين أ و ج؛ نعرف فقط أن كليهما أسرع من ب. وبالتالي المقارنة بين أ و ج غير معلومة منطقياً بدون معلومات إضافية.",
      en: "We don't know the speed ratio between A and C. Both are merely faster than B. Therefore, comparing A and C directly is not logically possible with this data."
    }
  },
  {
    id: 17,
    question: {
      ar: "أي من الأشكال هو النظير المعاكس لكلمة 'قاع' في علاقات الطرد اللغوي؟",
      en: "Which of the following is the logical opposite of the word 'Abyss/Plunge'?"
    },
    options: {
      ar: ["سطح", "قمة", "أفق", "حافة"],
      en: ["Surface", "Zenith / Peak", "Horizon", "Edge"]
    },
    correctIndex: 1,
    explanation: {
      ar: "القاع يشير إلى أدنى نقطة ممكنة، في حين أن القمة (Zenith / Peak) تشير إلى أعلى نقطة ممكنة.",
      en: "'Abyss/Plunge/Bottom' indicates the lowest possible depth point; 'Zenith/Peak' represents the highest elevation point."
    }
  },
  {
    id: 18,
    question: {
      ar: "صندوق يحوي 3 كرات زرقاء و 4 كرات حمراء. إذا سحبت كرتين عشوائيتين، فما هو أصغر عدد من الكرات يجب سحبها لضمان الحصول على كرة زرقاء واحدة على الأقل؟",
      en: "A box has 3 blue balls and 4 red balls. What is the minimum number of balls to draw blindly to guarantee drawing at least 1 blue ball?"
    },
    options: {
      ar: ["سحبتين", "3 سحبات", "5 سحبات", "4 سحبات"],
      en: ["2 draws", "3 draws", "5 draws", "4 draws"]
    },
    correctIndex: 2,
    explanation: {
      ar: "في أسوأ سيناريو ممكن، قد تسحب جميع الكرات الحمراء أولاً (4 كرات). الكرة الخامسة المسحوبة ستكون بالضرورة زرقاء اللون. إذن نحتاج 5 سحبات.",
      en: "In the absolute worst-case scenario, you draw all 4 red balls consecutively. The 5th draw must be a blue ball. Thus, 5 draws."
    }
  },
  {
    id: 19,
    question: {
      ar: "ساعة حائط تتأخر بمقدار 10 دقائق كل ساعة. إذا تم ضبطها بشكل صحيح في الساعة 12:00 ظهرًا، فما الوقت الذي ستشير إليه عندما يكون الوقت الحقيقي هو 6:00 مساءً؟",
      en: "A wall clock loses exactly 10 minutes every hour. If set accurately at 12:00 PM (noon), what time will it display when the actual time is 6:00 PM?"
    },
    options: {
      ar: ["5:00 مساءً", "5:10 مساءً", "4:50 مساءً", "5:30 مساءً"],
      en: ["5:00 PM", "5:10 PM", "4:50 PM", "5:30 PM"]
    },
    correctIndex: 0,
    explanation: {
      ar: "مرت 6 ساعات حقيقية. ستتأخر الساعة بمعدل 6 * 10 = 60 دقيقة (ساعة كاملة واحدة). وبالتالي ستعرض الساعة الـ 5:00 مساءً بدلاً من الـ 6:00.",
      en: "6 actual hours have elapsed. The clock loses 6 * 10 = 60 minutes (1 full hour). Therefore, it displays 5:00 PM."
    }
  },
  {
    id: 20,
    question: {
      ar: "أكمل السلسلة الرقمية التالية بطريقة منطقية:\n1، 2، 4، 8، 16، ؟",
      en: "Complete the numerical series logic:\n1, 2, 4, 8, 16, ?"
    },
    options: {
      ar: ["32", "24", "20", "64"],
      en: ["32", "24", "20", "64"]
    },
    correctIndex: 0,
    explanation: {
      ar: "النمط هو مضاعفة الرقم السابق في كل مرة (الضرب في ثابت 2). 16 * 2 = 32.",
      en: "The sequence doubles each preceding value (multiplying by 2). 16 * 2 = 32."
    }
  }
];
