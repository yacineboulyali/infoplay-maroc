// Concepts des auteurs, rangés dans le sous-domaine de la spécification 2026 où ils sont attendus.
// Chaque auteur : S(nom, [[concept, définition, exemple en classe d'informatique], …]).
// Les sous-domaines de la composante 1 sont rédigés en arabe, ceux de la didactique en français.
const S = (who, items) => ({ who, items: items.map(([c, d, ex]) => ({ c, d, ex })) });

export const SPEC_CONCEPTS = {
  // ======================================================================= P1 · نظريات التعلم والمقاربات البيداغوجية
  P1: [
    S('ألبرت باندورا (التعلم الاجتماعي المعرفي)', [
      ['الشعور بالفاعلية الذاتية (الكفاءة الذاتية)', 'اعتقاد الفرد في قدرته على تنظيم وإنجاز الأفعال اللازمة لبلوغ نتيجة معينة؛ يؤثر في اختيار المهام والمثابرة والجهد.', 'تلميذة تقول «لن أنجح في البرمجة أبدا»: يقترح الأستاذ تمارين متدرجة تنجح فيها تباعا فيرتفع شعورها بالقدرة.'],
      ['مصادر الفاعلية الذاتية الأربعة', 'تجارب النجاح الشخصية (أقواها)، والخبرات البديلة (رؤية نظير ينجح)، والإقناع اللفظي (تشجيع موثوق)، والحالة الفيزيولوجية والانفعالية (تدبير القلق).', 'عرض زميل في المستوى نفسه لحله لتمرين الحلقات أقوى أثرا على المتعثرين من حل الأستاذ.'],
      ['التعلم بالملاحظة (التعلم البديلي / النمذجة)', 'اكتساب سلوك جديد بملاحظة نموذج وما يترتب على سلوكه، دون ممارسة مباشرة أو تعزيز شخصي.', 'التلاميذ يتعلمون حفظ ملفاتهم بانتظام بعد مشاهدة الأستاذ يفعل ذلك في كل عرض توضيحي.'],
      ['مراحل التعلم بالملاحظة', 'الانتباه إلى النموذج، ثم الاحتفاظ (الترميز في الذاكرة)، ثم إعادة الإنتاج الحركي، ثم الدافعية لأداء السلوك.', 'في عرض لإنشاء جدول: لفت الانتباه، تلخيص الخطوات كتابة، تطبيق فوري على الحاسوب، ثم تثمين الإنجاز.'],
      ['التعزيز البديلي', 'يتأثر سلوك الملاحظ بالمكافأة أو العقاب الذي يتلقاه النموذج.', 'عندما يثني الأستاذ على تلميذ علق شيفرته جيدا، يبدأ الآخرون بالتعليق على شيفراتهم.'],
      ['الحتمية التبادلية', 'تفاعل ثلاثي مستمر بين الشخص (معارف، معتقدات) والسلوك والبيئة؛ كل عنصر يؤثر في الآخرين.', 'قاعة مجهزة ومنظمة (بيئة) تشجع الانخراط (سلوك) فيرتفع شعور التلميذ بالقدرة (شخص).'],
      ['التنظيم الذاتي', 'قدرة الفرد على مراقبة سلوكه وتقويمه وتعديله وفق أهداف ومعايير شخصية.', 'لائحة تحقق يملؤها التلميذ قبل تسليم مشروعه: هل جربت الحالات الحدية؟ هل علقت الشيفرة؟'],
    ]),
    S('إيفان بافلوف (الإشراط الكلاسيكي)', [
      ['المثير الشرطي والاستجابة الشرطية', 'مثير محايد يقترن مرارا بمثير طبيعي فيصبح قادرا وحده على إحداث الاستجابة.', 'رنين الحاسوب عند الخطأ يقترن بتوبيخ متكرر فيصبح مصدر قلق لدى التلميذ.'],
      ['الانطفاء والتعميم', 'الانطفاء: تختفي الاستجابة عند تكرار المثير الشرطي دون المثير الطبيعي. التعميم: تمتد الاستجابة إلى مثيرات مشابهة.', 'إذا لم يعد الخطأ يتبع بتوبيخ، يزول القلق تدريجيا (انطفاء)؛ القلق من «الامتحان» قد يمتد إلى كل تمرين (تعميم).'],
    ]),
    S('إدوارد ثورندايك (المحاولة والخطأ)', [
      ['قانون الأثر', 'السلوك المتبوع بنتيجة مرضية يميل إلى التكرار، والمتبوع بنتيجة مزعجة يميل إلى الاختفاء.', 'برنامج يعمل من أول تنفيذ يعزز لدى التلميذ الطريقة التي اتبعها.'],
      ['قانون التمرين وقانون الاستعداد', 'التمرين يقوي الرابط بين المثير والاستجابة؛ والتعلم يكون أنجع حين يكون المتعلم مستعدا له.', 'تمارين قصيرة متكررة على الصيغ في الجداول تثبتها.'],
    ]),
    S('بورهوس فريدريك سكينر (الإشراط الإجرائي)', [
      ['التعزيز الإيجابي والسلبي', 'الإيجابي: إضافة مثير مرغوب لتقوية سلوك. السلبي: إزالة مثير مزعج لتقوية سلوك. كلاهما يقوي السلوك.', 'إيجابي: شارة رقمية عند إتمام المستوى. سلبي: إعفاء من تمرين إضافي لمن أنهى عمله بدقة.'],
      ['العقاب', 'إضافة مثير مزعج أو حذف مثير مرغوب لإضعاف سلوك؛ وهو يختلف عن التعزيز السلبي.', 'منع التلميذ مؤقتا من الحاسوب بعد استعمال غير لائق.'],
      ['التعليم المبرمج', 'تقسيم المحتوى إلى خطوات صغيرة متدرجة، مع استجابة نشطة وتغذية راجعة فورية وتقدم حسب إيقاع المتعلم.', 'درس تفاعلي على منصة يعرض سؤالا بعد كل فقرة ولا يسمح بالمرور إلا بعد الجواب الصحيح.'],
    ]),
    S('جان بياجيه (البنائية)', [
      ['الاستيعاب والملاءمة', 'الاستيعاب: إدماج معطى جديد في بنية معرفية قائمة. الملاءمة: تعديل البنية لتتلاءم مع معطى لا يندمج.', 'يستوعب التلميذ «الحلقة Pour» كتكرار عدد معلوم؛ ثم يلائم بنيته حين يكتشف «Tant que» بعدد غير معلوم.'],
      ['التوازن (الموازنة) والصراع المعرفي', 'التعلم انتقال من اختلال (صراع بين التوقع والواقع) إلى توازن أرقى.', 'يتوقع التلميذ أن «A = B» تعني المساواة، فيفاجئه تنفيذ البرنامج: صراع يدفعه لفهم الإسناد.'],
      ['الخطاطة (السكيم)', 'بنية معرفية منظمة قابلة للتعميم تُستعمل في وضعيات متشابهة.', 'خطاطة «إدخال ← معالجة ← إخراج» يطبقها التلميذ على كل برنامج جديد.'],
    ]),
    S('ليف فيكوتسكي (السوسيوبنائية)', [
      ['منطقة النمو القريبة (الوشيكة)', 'المسافة بين ما ينجزه المتعلم وحده وما ينجزه بمساعدة راشد أو نظير أكفأ.', 'تلميذ لا يكتب الشرط المركب وحده لكنه ينجح بتلميح من زميله: هنا يجب أن يتموضع التمرين.'],
      ['الوساطة والأدوات النفسية', 'التعلم يمر عبر وسائط اجتماعية ورمزية (اللغة، العلامات، الأدوات) قبل أن يُستدمج.', 'المخطط الانسيابي أداة وسيطة تساعد على التفكير في الخوارزمية قبل كتابتها.'],
      ['الاستدماج', 'ما يتم أولا بين الأشخاص (تفاعل) يصبح لاحقا داخل الشخص (تفكير ذاتي).', 'بعد مناقشة جماعية لخطوات تصحيح الأخطاء، يصبح التلميذ يطبقها وحده.'],
    ]),
    S('مدرسة الجشطالت (كوهلر، فرتهايمر)', [
      ['الاستبصار (الإدراك المفاجئ)', 'فهم مفاجئ لبنية المشكلة ككل بعد إعادة تنظيم عناصرها، لا بالمحاولة والخطأ.', 'بعد تأمل المخطط، يدرك التلميذ فجأة أن المشكل كله يحل بحلقة واحدة.'],
    ]),
    S('ديفيد أوزوبل (التعلم ذو المعنى)', [
      ['التعلم ذو الدلالة والمنظم المتقدم', 'يحدث التعلم حين ترتبط المعرفة الجديدة بمكتسبات قائمة؛ والمنظم المتقدم إطار عام يقدم قبل التفاصيل.', 'قبل درس الشبكات، يعرض الأستاذ تشبيه «شبكة الطرق والعناوين» كمنظم متقدم.'],
    ]),
    S('دواز ومونيي (المدرسة الجنيفية)', [
      ['الصراع السوسيومعرفي', 'مواجهة وجهات نظر مختلفة بين المتعلمين تدفع كلا منهم إلى إعادة بناء تفكيره.', 'ثنائيان اقترحا خوارزميتين مختلفتين يجب أن يتفقا على الأفضل مع التعليل.'],
    ]),
    S('كارل روجرز (البيداغوجيا اللاتوجيهية)', [
      ['التعلم المتمركز حول المتعلم', 'المدرس ميسر يوفر مناخا من القبول والتعاطف والأصالة، والمتعلم يوجه تعلمه.', 'يختار التلاميذ موضوع مشروع موقع الويب، والأستاذ يرافق ولا يفرض.'],
    ]),
  ],

  // ======================================================================= P2 · النمو واستراتيجيات اكتساب المعارف
  P2: [
    S('جان بياجيه (مراحل النمو المعرفي)', [
      ['المرحلة الحسية الحركية (0-2)', 'الذكاء عملي يمر عبر الحواس والحركة؛ اكتساب ديمومة الشيء.', 'رضيع يبحث عن لعبة أخفيت تحت غطاء.'],
      ['المرحلة ما قبل الإجرائية (2-7)', 'ظهور الوظيفة الرمزية مع التمركز حول الذات وغياب الاحتفاظ.', 'طفل يظن أن كمية الماء تتغير بتغير شكل الإناء.'],
      ['مرحلة العمليات الملموسة (7-11)', 'تفكير منطقي مرتبط بالمحسوس: الاحتفاظ، التصنيف، التسلسل، المقلوبية.', 'تلميذ يصنف الأجهزة إلى وحدات إدخال وإخراج بالمعاينة.'],
      ['مرحلة العمليات الصورية (11+)', 'تفكير مجرد فرضي استنتاجي، قادر على معالجة الرموز والاحتمالات.', 'تلميذ الثانوي يتنبأ بنتيجة خوارزمية دون تنفيذها، ويختبر فرضيات حول خطأ في الشيفرة.'],
    ]),
    S('إريك إريكسون (النمو النفسي الاجتماعي)', [
      ['أزمة الهوية مقابل تشتت الأدوار', 'في المراهقة يبحث الفرد عن هوية متماسكة (قيم، توجه، أدوار)؛ فشل ذلك يولد التشتت.', 'مشروع توجيهي يربط المعلوميات بمهن ممكنة يساعد المراهق على بناء تصوره لذاته.'],
      ['المراحل الثماني', 'كل مرحلة عمرية أزمة نفسية اجتماعية تحل إيجابيا أو سلبيا (الثقة/الشك، المبادرة/الذنب، الإنجاز/الدونية…).', 'مرحلة الإنجاز مقابل الدونية: نجاحات صغيرة متكررة تحمي التلميذ من الشعور بالدونية.'],
    ]),
    S('سيغموند فرويد (التحليل النفسي)', [
      ['الهو والأنا والأنا الأعلى', 'الهو: الدوافع الغريزية؛ الأنا الأعلى: المعايير والضمير؛ الأنا: يوفق بينهما وبين الواقع.', 'تلميذ يريد اللعب (الهو) ويعرف قواعد القاعة (الأنا الأعلى) فيؤجل اللعب إلى الاستراحة (الأنا).'],
      ['المراحل النفسية الجنسية وآليات الدفاع', 'فمية، شرجية، قضيبية، كمون، تناسلية؛ وآليات دفاع كالإسقاط والتبرير والكبت.', 'تلميذ يبرر رسوبه بـ«الحاسوب سيء» (تبرير).'],
    ]),
    S('هنري فالون', [
      ['دور الانفعال والوسط في النمو', 'النمو مراحل متقطعة يتداخل فيها الانفعالي والحركي والمعرفي، ويتأثر بالوسط الاجتماعي.', 'مناخ آمن في القسم يسمح للتلميذ القلق بالمشاركة.'],
    ]),
    S('جيروم برونر', [
      ['التعلم بالاكتشاف', 'يبني المتعلم المعرفة بنفسه باستكشاف المشكلة بدل تلقي الحل جاهزا.', 'التلاميذ يكتشفون الفرق بين المرجع النسبي والمطلق بتجربة نسخ الصيغة.'],
      ['أنماط التمثيل الثلاثة', 'العملي (بالفعل)، والأيقوني (بالصورة)، والرمزي (باللغة والرموز).', 'تمثيل الفرز: ترتيب بطاقات باليد، ثم رسم المراحل، ثم كتابة الخوارزمية.'],
      ['المنهاج الحلزوني', 'تُعاد المفاهيم الكبرى عبر السنوات بمستوى أعمق في كل مرة.', 'الخوارزميات في الجذع المشترك ثم بتعمق في الباكالوريا.'],
    ]),
    S('هوارد غاردنر', [
      ['الذكاءات المتعددة', 'ذكاءات مستقلة نسبيا: لغوي، منطقي رياضي، مكاني، جسمي حركي، موسيقي، تفاعلي، ذاتي، طبيعي.', 'تقديم الخوارزمية بالنص وبالمخطط وبلعب أدوار يتيح مداخل متعددة.'],
    ]),
    S('جون فلافل', [
      ['ما وراء المعرفة', 'معرفة الفرد بعملياته المعرفية وقدرته على التخطيط لها ومراقبتها وتقويمها.', 'قبل كتابة البرنامج يخطط التلميذ، وأثناءه يراقب، وبعده يسأل: لماذا أخطأت هنا؟'],
    ]),
    S('ديسي ورايان', [
      ['الدافعية الداخلية والخارجية (نظرية التحديد الذاتي)', 'الداخلية: الانخراط لمتعة النشاط؛ الخارجية: لنتيجة خارجية. تنمو الداخلية بإشباع حاجات الاستقلالية والكفاءة والانتماء.', 'ترك حرية اختيار موضوع اللعبة المبرمجة يقوي الدافعية الداخلية أكثر من النقطة.'],
    ]),
    S('أبراهام ماسلو', [
      ['هرم الحاجات', 'حاجات فيزيولوجية، ثم الأمن، ثم الانتماء، ثم التقدير، ثم تحقيق الذات؛ إشباع القاعدة شرط لما فوقها.', 'تلميذ جائع أو خائف لا ينخرط في التعلم مهما كان النشاط جذابا.'],
    ]),
    S('ديفيد كولب', [
      ['دورة التعلم التجريبي', 'تجربة ملموسة ← ملاحظة تأملية ← تصور مجرد ← تجريب نشط.', 'تجربة شبكة فعلية، ثم ملاحظة ما حدث، ثم صياغة مفهوم العنوان IP، ثم تطبيقه في تمرين جديد.'],
    ]),
  ],

  // ======================================================================= P3 · علم النفس العصبي والمعرفي
  P3: [
    S('أتكنسون وشيفرين', [
      ['النموذج المتعدد المخازن للذاكرة', 'ذاكرة حسية (لحظية) ← ذاكرة قصيرة المدى (محدودة) ← ذاكرة طويلة المدى (دائمة)، عبر الانتباه والتكرار.', 'المعلومة التي لم ينتبه لها التلميذ أثناء العرض لا تصل أبدا إلى الذاكرة قصيرة المدى.'],
    ]),
    S('ألان بادلي', [
      ['الذاكرة العاملة', 'نظام نشط للمعالجة يضم الحلقة الفونولوجية، والمفكرة البصرية المكانية، والمنفذ المركزي، والمخزن المرحلي.', 'تتبع قيم المتغيرات في جدول مكتوب يخفف العبء عن الذاكرة العاملة.'],
    ]),
    S('جورج ميلر', [
      ['الرقم السحري 7±2 والتجزئة', 'سعة الذاكرة قصيرة المدى محدودة بنحو 7 عناصر؛ تجميع العناصر في وحدات ذات معنى يزيدها.', 'حفظ عنوان IP أسهل بأربعة أعداد بدل 12 رقما متتابعا.'],
    ]),
    S('جون سويلر', [
      ['الحمل المعرفي: الداخلي والدخيل ووثيق الصلة', 'الداخلي: تعقيد المحتوى نفسه. الدخيل: ناتج عن سوء التقديم. وثيق الصلة: مخصص لبناء الخطاطات.', 'شرح مكتوب بجانب كل جزء من المخطط يقلل الحمل الدخيل.'],
      ['أثر المثال المحلول وأثر تقسيم الانتباه', 'دراسة أمثلة محلولة تفيد المبتدئين؛ وتجزئة الانتباه بين مصدرين منفصلين تزيد الحمل.', 'تقديم برنامج محلول مع شرح قبل مطالبة المبتدئين بكتابة برنامج مماثل.'],
    ]),
    S('هيرمان إبنغهاوس', [
      ['منحنى النسيان والتكرار المتباعد', 'ننسى بسرعة بعد التعلم ثم يتباطأ النسيان؛ المراجعات المتباعدة تبطئه.', 'مراجعة قصيرة لدرس المتغيرات بعد يوم ثم أسبوع ثم شهر.'],
    ]),
    S('دونالد هب', [
      ['اللدونة المشبكية', 'الخلايا العصبية التي تنشط معا تتقوى روابطها؛ أساس التعلم والتمرين.', 'التمرين المنتظم على الكتابة بلوحة المفاتيح يجعلها آلية.'],
    ]),
    S('ستانيسلاس ديهان', [
      ['أعمدة التعلم الأربعة', 'الانتباه، والانخراط النشط، والتغذية الراجعة على الخطأ، والترسيخ (بالتكرار والنوم).', 'اختبارات قصيرة متكررة مع تصحيح فوري تجمع الانخراط والتغذية الراجعة.'],
    ]),
    S('برودبنت وتريزمان', [
      ['نظرية المصفاة الانتقائية للانتباه', 'الانتباه يصفي المثيرات ويمرر جزءا منها فقط للمعالجة.', 'تلميذ يتابع الهاتف لا يسمع تعليمات الأستاذ رغم وصولها إلى أذنه.'],
    ]),
    S('ألان بايفيو وريتشارد ماير', [
      ['الترميز المزدوج والتعلم بالوسائط المتعددة', 'المعلومة المرمزة لفظيا وبصريا معا تُتذكر أفضل؛ ويستحسن الجمع بين الصورة والكلام دون إغراق.', 'شرح شفهي مع رسم متحرك لانتقال حزمة في الشبكة.'],
    ]),
  ],

  // ======================================================================= P4 · صعوبات التعلم وعوائقه
  P4: [
    S('غاستون باشلار', [
      ['العائق الإبستمولوجي', 'معرفة سابقة أو فكرة شائعة تقاوم المعرفة الجديدة وتعيق بناءها؛ «نعرف ضد معرفة سابقة».', 'فكرة أن «الذاكرة RAM تحفظ الملفات» تعيق فهم الفرق بين الذاكرة الحية والتخزين.'],
    ]),
    S('غي بروسو', [
      ['أصول العوائق الثلاثة', 'عائق نمائي (مرتبط بمرحلة النمو)، وعائق ديداكتيكي (ناتج عن طريقة التدريس)، وعائق إبستمولوجي (مرتبط بالمعرفة نفسها).', 'تعليم الإسناد بالرمز «=» دون تمييزه عن المساواة الرياضية يخلق عائقا ديداكتيكيا.'],
    ]),
    S('مارتن سيليغمان', [
      ['العجز المتعلم', 'بعد إخفاقات متكررة لا يتحكم فيها، يتوقف الفرد عن المحاولة حتى عندما يصبح النجاح ممكنا.', 'تلميذ يرفض فتح المحرر لأنه «سيفشل حتما»: يجب إعادة بناء نجاحات صغيرة.'],
    ]),
    S('روفن فويرشتاين', [
      ['القابلية المعرفية للتعديل والتعلم بالوساطة', 'الذكاء قابل للتنمية بفضل وسيط يختار المثيرات وينظمها ويعطيها معنى.', 'الأستاذ يعيد صياغة المشكلة ويطرح أسئلة موجهة لتلميذ متعثر بدل إعطائه الحل.'],
    ]),
    S('صعوبات التعلم النوعية (التصنيفات الدولية DSM-5)', [
      ['عسر القراءة، عسر الكتابة، عسر الحساب', 'اضطرابات نمائية دائمة تمس اكتساب القراءة أو الكتابة أو الحساب رغم ذكاء عاد وتمدرس منتظم.', 'تلميذ مصاب بعسر القراءة يستفيد من خط أكبر وتعليمات قصيرة وقراءة صوتية للنصوص.'],
      ['اضطراب نقص الانتباه مع فرط الحركة', 'تشتت الانتباه والاندفاعية وفرط الحركة بشكل مستمر يؤثر في التعلم.', 'تقسيم الحصة إلى مهام قصيرة مع أدوار نشطة (توزيع المعدات) يساعده.'],
    ]),
  ],

  // ======================================================================= S1 · الثقافة المدرسية ووظائف المدرسة
  S1: [
    S('إميل دوركايم', [
      ['التربية تنشئة اجتماعية منهجية', 'التربية فعل يمارسه الراشدون على الجيل الناشئ لتنمية ما يتطلبه المجتمع من حالات فكرية وأخلاقية.', 'تعلم قواعد الاستعمال المسؤول للأنترنت جزء من التنشئة على قيم المجتمع.'],
      ['الواقعة الاجتماعية', 'طرق في التفكير والفعل خارجة عن الفرد وتمارس عليه قهرا، ويجب دراستها «كأشياء».', 'نظام الامتحانات واقعة اجتماعية تفرض على التلميذ والأستاذ معا.'],
    ]),
    S('تالكوت بارسونز', [
      ['القسم نسق اجتماعي', 'للقسم وظيفتان: التنشئة (استدماج القيم والأدوار) والانتقاء (توزيع الأفراد على الأدوار الاجتماعية).', 'تقويم المشاريع يقوم الإنجاز الفردي ويهيئ لأدوار مهنية.'],
    ]),
    S('فيليب جاكسون وفيليب بيرنو', [
      ['المنهاج الخفي', 'ما يتعلمه التلميذ دون أن يكون مصرحا به في البرامج: الانضباط، الانتظار، الامتثال، المنافسة.', 'التلميذ يتعلم أن «الصمت أمام الشاشة» هو السلوك المقبول حتى عندما يحتاج إلى مساعدة.'],
      ['مهنة التلميذ (بيرنو)', 'مجموعة الأدوار والاستراتيجيات التي يتعلمها التلميذ للتكيف مع متطلبات المدرسة، أحيانا على حساب معنى التعلم.', 'تلميذ ينسخ الحل لينال النقطة دون فهم: يمارس «مهنة التلميذ».'],
    ]),
    S('جون ديوي', [
      ['المدرسة حياة والتعلم بالعمل', 'المدرسة ليست إعدادا للحياة بل هي الحياة نفسها؛ التعلم يتم بالتجربة والنشاط.', 'إنجاز موقع ويب حقيقي لنادي المؤسسة.'],
    ]),
    S('باولو فريري وإيفان إليتش', [
      ['التربية البنكية مقابل التربية التحررية (فريري)', 'البنكية: إيداع المعارف في عقول سلبية. التحررية: حوار ووعي نقدي بالواقع.', 'نقاش نقدي حول الأخبار الزائفة بدل إملاء تعريفها.'],
      ['مجتمع بلا مدارس (إليتش)', 'نقد احتكار المؤسسة المدرسية للتعلم والدعوة إلى شبكات تعلم حرة.', 'التعلم الذاتي عبر المنصات المفتوحة يطرح أسئلة حول دور المدرسة.'],
    ]),
  ],

  // ======================================================================= S2 · المحددات الاجتماعية للفشل الدراسي
  S2: [
    S('بيير بورديو وجان كلود باسرون', [
      ['الرأسمال الثقافي', 'مجموع المعارف والكفاءات اللغوية والعادات الموروثة عائليا؛ يمنح امتيازا للتلاميذ المنحدرين من أوساط مثقفة.', 'تلميذ يملك حاسوبا في البيت منذ صغره يبدو «موهوبا» في المعلوميات.'],
      ['الهابيتوس', 'استعدادات دائمة مكتسبة من الوسط الاجتماعي توجه الإدراك والسلوك والذوق.', 'تلميذ من وسط لا يقرأ يرى المطالعة نشاطا غريبا عنه.'],
      ['إعادة الإنتاج والعنف الرمزي', 'المدرسة تعيد إنتاج الفوارق بتحويلها إلى «مواهب» فردية، وتفرض ثقافة مهيمنة كأنها مشروعة.', 'تقويم يعتمد لغة ومراجع لا يألفها إلا أبناء الفئات المحظوظة.'],
    ]),
    S('ريمون بودون', [
      ['الفردانية المنهجية (الكلفة والمنفعة)', 'الفوارق المدرسية ناتجة عن قرارات عقلانية للأسر تحسب كلفة ومخاطر ومنفعة متابعة الدراسة حسب موقعها الاجتماعي.', 'أسرة قروية تفضل توجيه ابنها إلى تكوين قصير بدل باكالوريا علوم لتقليص المخاطر.'],
    ]),
    S('باسل برنشتاين', [
      ['الشفرة اللغوية المحدودة والمفصلة', 'الأوساط الشعبية تستعمل شفرة محدودة مرتبطة بالسياق، والمدرسة تشتغل بالشفرة المفصلة المجردة.', 'تعليمة طويلة مجردة يصعب فهمها على تلميذ لم يتعود هذه الشفرة: يجب تبسيطها بمثال.'],
    ]),
    S('روزنتال وجاكوبسون', [
      ['أثر بيغماليون (النبوءة المحققة لذاتها)', 'توقعات المدرس الإيجابية أو السلبية تؤثر في سلوكه ثم في نتائج التلاميذ.', 'أستاذ يقتنع بأن «تلاميذ الآداب ضعاف في المعلوميات» فيقل تشجيعه لهم وتتراجع نتائجهم.'],
    ]),
    S('برنار شارلو', [
      ['العلاقة بالمعرفة', 'الفشل يفهم من خلال المعنى الذي يعطيه التلميذ للمدرسة والتعلم، لا من أصله الاجتماعي فقط.', 'ربط البرمجة بمشروع يهم التلميذ (لعبة، تطبيق) يغير علاقته بالمعرفة.'],
    ]),
  ],

  // ======================================================================= S3 · دينامية الجماعة وأشكال التواصل
  S3: [
    S('كورت ليفين', [
      ['دينامية الجماعة', 'الجماعة كل دينامي تتفاعل فيه القوى؛ سلوك الفرد دالة لشخصه ومجاله (السلوك = د(الشخص، البيئة)).', 'تغيير تنظيم المجموعات يغير سلوك تلميذ كان مشوشا.'],
      ['البحث الإجرائي', 'بحث يربط الفعل بالتأمل لحل مشكلة ميدانية وتحسين الممارسة.', 'أستاذ يجرب طريقة جديدة لتدبير القاعة ويقيس أثرها ثم يعدلها.'],
    ]),
    S('جاكوب مورينو', [
      ['السوسيومتري والسوسيوغرام', 'قياس علاقات الجذب والنفور داخل الجماعة وتمثيلها بيانيا: النجم، المنعزل، المنبوذ، الثنائيات.', 'استمارة اختيار شريك المشروع تكشف تلميذا منعزلا يجب إدماجه.'],
    ]),
    S('مظفر شريف وسولومون آش', [
      ['المعايير الجماعية والامتثال', 'تتكون داخل الجماعة معايير مشتركة؛ وقد يمتثل الفرد لرأي الأغلبية حتى ضد إدراكه.', 'تلميذ يغير جوابه الصحيح لأن أغلب القسم اختار جوابا آخر.'],
    ]),
    S('روبرت بيلز', [
      ['تحليل التفاعل داخل الجماعة', 'ملاحظة التفاعلات وتصنيفها إلى مجال المهمة ومجال العلاقات الاجتماعية الوجدانية.', 'شبكة ملاحظة لعمل المجموعة: من يقترح؟ من يشجع؟ من يعارض؟'],
    ]),
    S('شانون وويفر، ورومان ياكبسون', [
      ['عناصر التواصل والتشويش', 'مرسل، رسالة، قناة، مستقبل، سنن، سياق، وتغذية راجعة؛ والتشويش كل ما يعيق نقل الرسالة.', 'ضجيج المراوح والحواسيب تشويش يستدعي كتابة التعليمات على السبورة.'],
      ['وظائف اللغة الست (ياكبسون)', 'التعبيرية، الإفهامية، المرجعية، الانتباهية، الميتالغوية، الشعرية.', 'شرح معنى مصطلح «متغير» وظيفة ميتالغوية.'],
    ]),
    S('بول واتزلافيك (مدرسة بالو ألتو)', [
      ['مسلمات التواصل', 'لا يمكن ألا نتواصل؛ لكل تواصل مستوى المضمون ومستوى العلاقة؛ التواصل لفظي وغير لفظي.', 'صمت الأستاذ وتعابير وجهه أمام خطأ تلميذ رسالة في حد ذاتها.'],
    ]),
    S('شبكات التواصل (بافيلاس وليفيت)', [
      ['الدائرة، السلسلة، العجلة، الشبكة الكاملة', 'شكل الشبكة يحدد سرعة الأداء والرضا: المركزية (العجلة) سريعة، والكاملة أكثر رضا وإبداعا.', 'نقاش جماعي في دائرة بدل أسئلة موجهة كلها نحو الأستاذ.'],
    ]),
  ],

  // ======================================================================= S4 · القيادة وتقنيات التنشيط
  S4: [
    S('ليفين وليبيت ووايت', [
      ['أنماط القيادة الثلاثة', 'التسلطي: القرار للقائد وحده؛ الديمقراطي: قرار تشاركي؛ الفوضوي (الترسلي): غياب التوجيه.', 'الأستاذ الديمقراطي يناقش مع التلاميذ قواعد استعمال القاعة ويتخذها معهم.'],
    ]),
    S('بليك وموتون', [
      ['الشبكة الإدارية', 'تصنيف القيادة حسب الاهتمام بالإنتاج والاهتمام بالأفراد؛ الأمثل 9.9 (اهتمام مرتفع بهما معا).', 'أستاذ يحرص على إتمام المشروع وعلى انخراط كل تلميذ.'],
    ]),
    S('هيرسي وبلانشارد', [
      ['القيادة الموقفية', 'يتكيف نمط القيادة مع نضج الجماعة: توجيه، ثم إقناع، ثم مشاركة، ثم تفويض.', 'توجيه دقيق للمبتدئين في أول حصة، وتفويض المشروع للمجموعات المتمكنة.'],
    ]),
    S('ألكس أوسبورن', [
      ['العصف الذهني', 'إنتاج حر لأكبر عدد من الأفكار مع تأجيل النقد وقبول الأفكار الغريبة والبناء على أفكار الآخرين.', 'جمع أكبر عدد من أفكار تطبيقات تخدم المؤسسة قبل اختيار مشروع.'],
    ]),
    S('دونالد فيليبس', [
      ['تقنية فيليبس 6×6', 'مجموعات من 6 أفراد تناقش 6 دقائق، ثم يعرض مقرر كل مجموعة الخلاصة.', 'ست دقائق لكل مجموعة لاقتراح قواعد الأمن الرقمي.'],
    ]),
    S('مورينو (السيكودراما)', [
      ['لعب الأدوار', 'تقمص أدوار في موقف قريب من الواقع ثم مناقشته لتنمية المواقف والمهارات.', 'مشهد محتال وضحية في رسالة تصيد، ثم تحليل جماعي.'],
    ]),
    S('تقنيات تنشيط أخرى', [
      ['دراسة الحالة، الندوة، المائدة المستديرة، الزوبعة المتدرجة', 'دراسة الحالة: تحليل وضعية واقعية لاتخاذ قرار. الندوة: عرض خبراء أمام جمهور. المائدة المستديرة: نقاش متكافئ.', 'دراسة حالة مؤسسة تعرضت لبرنامج فدية.'],
    ]),
  ],

  // ======================================================================= E1 · القياس والتقويم
  E1: [
    S('مايكل سكريفن', [
      ['التقويم التكويني والتقويم الإجمالي', 'ميز سنة 1967 بين تقويم أثناء العملية لتحسينها (تكويني) وتقويم في نهايتها للحكم عليها (إجمالي).', 'تمرين قصير غير منقط بعد درس الشروط (تكويني) وفرض نهاية الوحدة (إجمالي).'],
    ]),
    S('بنجامين بلوم', [
      ['الصنافة المعرفية', 'تذكر، فهم، تطبيق، تحليل، تقويم، إبداع (الصيغة المعدلة)؛ تسمح بتدريج الأسئلة.', 'سؤال تذكر: عرف المتغير؛ سؤال تحليل: قارن بين خوارزميتين.'],
      ['بيداغوجيا التحكم', 'أغلب التلاميذ يتحكمون في الأهداف إذا أعطوا الوقت والتصحيحات اللازمة عبر تقويم تكويني ومعالجة.', 'لا ينتقل القسم إلى الحلقات إلا بعد تحكم 80% في الشروط.'],
    ]),
    S('جان ماري دي كيتل', [
      ['التقويم: جمع معلومات ملائمة وصادقة وثابتة', 'التقويم يعني جمع معلومات ملائمة وصادقة وثابتة، ومقارنتها بمعايير، لاتخاذ قرار.', 'شبكة تقويم بمعايير ومؤشرات قبل تصحيح مشروع.'],
      ['قاعدة الثلثين', 'تخصيص ثلثي النقطة للمعايير الدنيا وثلثها لمعايير الإتقان، ومنح فرص متعددة لإثبات كل معيار.', 'من 20 نقطة: 13-14 للمعايير الدنيا (اشتغال البرنامج، صحة النتيجة) والباقي للإتقان.'],
    ]),
    S('هنري بييرون (الدوسيمولوجيا)', [
      ['علم الامتحانات (الدوسيمولوجيا)', 'دراسة علمية للتنقيط تكشف تفاوت النقط بين المصححين وبين لحظات التصحيح.', 'الورقة نفسها تنال نقطا مختلفة من مصححين: نحتاج شبكة مشتركة.'],
    ]),
    S('روبرت غلاسر', [
      ['التقويم المعياري والتقويم المحكي', 'المعياري يقارن التلميذ بجماعته؛ المحكي يقارنه بمعيار أو هدف محدد مسبقا.', 'ترتيب التلاميذ حسب النقط (معياري) مقابل «أتقن إنشاء جدول بصيغ» (محكي).'],
    ]),
    S('خصائص أداة القياس', [
      ['الصدق والثبات والموضوعية', 'الصدق: تقيس الأداة ما وضعت لقياسه؛ الثبات: استقرار النتائج؛ الموضوعية: استقلال النتيجة عن المصحح.', 'سؤال نظري لتقويم مهارة عملية على الحاسوب يفتقد الصدق.'],
    ]),
  ],

  // ======================================================================= E2 · الدعم التربوي
  E2: [
    S('بنجامين بلوم', [
      ['التغذية الراجعة والتصحيحات', 'بعد كل تقويم تكويني تقدم تصحيحات متنوعة للمتعثرين وأنشطة إغناء للمتمكنين.', 'بعد اختبار الشروط: مجموعة تعيد بناء المفهوم بمخطط، وأخرى تنجز تحديا إضافيا.'],
    ]),
    S('ليندا علال', [
      ['التعديل التفاعلي والتراجعي والاستباقي', 'التفاعلي: أثناء النشاط؛ التراجعي: بعد تقويم؛ الاستباقي: قبل نشاط جديد بالاستفادة مما سبق.', 'تلميح فوري لتلميذ عالق (تفاعلي)، حصة دعم بعد الفرض (تراجعي)، تكييف درس الغد (استباقي).'],
    ]),
    S('فيليب بيرنو', [
      ['التقويم التكويني كتعديل للتعلمات', 'التقويم التكويني يخدم تعديل التعلم والتدريس، وهو أساس كل دعم.', 'ملاحظة أخطاء التلاميذ أثناء العمل لتعديل الشرح في اللحظة.'],
    ]),
    S('هالينا برزيسميكي وفيليب ميريو', [
      ['البيداغوجيا الفارقية في الدعم', 'تنويع المحتويات والطرائق والبنيات حسب حاجات المتعلمين داخل الهدف المشترك.', 'مجموعات حاجات مؤقتة: واحدة على المراجع النسبية وأخرى على الدوال.'],
    ]),
    S('جورج نونزياتي', [
      ['التقويم المكوِّن والتقويم الذاتي', 'يملك التلميذ معايير النجاح فيقوّم نفسه ويعدل تعلمه بنفسه.', 'التلميذ يقارن برنامجه بلائحة معايير قبل طلب المساعدة.'],
    ]),
  ],

  // ======================================================================= 1.1 · Curriculum
  '1.1': [
    S('Yves Chevallard', [
      ['Transposition didactique', 'Transformation du savoir savant en savoir à enseigner (programmes, transposition externe), puis en savoir enseigné (en classe, transposition interne).', 'La notion d’algorithme des informaticiens devient « suite d’instructions pour résoudre un problème » au tronc commun.'],
      ['Noosphère', 'Ensemble des acteurs (experts, inspecteurs, concepteurs de programmes) qui pensent et réalisent la transposition externe.', 'La commission qui rédige les orientations pédagogiques de l’informatique.'],
    ]),
    S('Guy Le Boterf et Jacques Tardif', [
      ['Compétence = savoir-agir en situation', 'Capacité à mobiliser et combiner des ressources (savoirs, savoir-faire, savoir-être) pour agir face à une famille de situations.', 'Réaliser un tableau de bord des notes de la classe mobilise formules, mise en forme et graphiques.'],
    ]),
    S('Xavier Roegiers', [
      ['Pédagogie de l’intégration et famille de situations', 'Les apprentissages ponctuels sont intégrés dans des situations complexes ; une famille regroupe des situations équivalentes pour évaluer une même compétence.', 'Situation d’intégration : créer le site de présentation d’un club en mobilisant HTML, images et liens.'],
    ]),
    S('Michel Develay', [
      ['Matrice disciplinaire', 'Principe organisateur d’une discipline qui donne cohérence à ses contenus, méthodes et valeurs.', 'En informatique : modéliser un problème, l’automatiser, le tester.'],
    ]),
    S('Jeannette Wing', [
      ['Pensée informatique (computational thinking)', 'Démarche de résolution de problèmes : décomposition, reconnaissance de motifs, abstraction, algorithmique.', 'Décomposer un jeu en sous-tâches avant de le programmer.'],
    ]),
  ],

  // ======================================================================= 1.2 · TIC
  '1.2': [
    S('Ruben Puentedura', [
      ['Modèle SAMR', 'Substitution, Augmentation, Modification, Redéfinition : du simple remplacement d’un outil à des tâches impossibles sans le numérique.', 'Redéfinition : les élèves co-écrivent en ligne un guide publié pour d’autres classes.'],
    ]),
    S('Mishra et Koehler', [
      ['Modèle TPACK', 'L’intégration réussie croise connaissances technologiques, pédagogiques et disciplinaires (contenus).', 'Choisir un simulateur de réseau (T) pour une démarche d’investigation (P) sur l’adressage IP (C).'],
    ]),
    S('Richard Mayer', [
      ['Principes de l’apprentissage multimédia', 'Cohérence (supprimer le superflu), contiguïté (texte près de l’image), modalité (image + voix), redondance à éviter.', 'Une animation commentée oralement plutôt qu’une animation chargée de texte.'],
    ]),
    S('Seymour Papert', [
      ['Constructionnisme', 'On apprend particulièrement bien en construisant un objet partageable (programme, robot, site).', 'Programmer une animation Scratch présentée à la classe.'],
    ]),
    S('Thierry Karsenti', [
      ['Usages pédagogiques et valeur ajoutée des TIC', 'Les TIC n’ont d’effet que si leur usage est pensé pédagogiquement et outillé par une formation de l’enseignant.', 'Un quiz en ligne avec feedback immédiat plutôt qu’un simple diaporama.'],
    ]),
  ],

  // ======================================================================= 1.3 · Conception de scénarios
  '1.3': [
    S('Benjamin Bloom', [
      ['Taxonomie des objectifs cognitifs', 'Connaissance, compréhension, application, analyse, synthèse, évaluation (révisée : mémoriser … créer).', 'Graduer : citer les types de boucles → écrire une boucle → choisir la boucle adaptée à un problème.'],
    ]),
    S('Robert Mager', [
      ['Objectif opérationnel', 'Un objectif précise le comportement observable, les conditions de réalisation et le critère de réussite.', '« Sans aide, en 15 min, l’élève écrit un algorithme calculant une moyenne, correct pour 3 jeux d’essai. »'],
    ]),
    S('Philippe Meirieu et Jean-Pierre Astolfi', [
      ['Situation-problème', 'Situation organisée autour d’un obstacle à franchir, assez résistante pour obliger à apprendre, mais surmontable.', 'Calculer automatiquement le prix de 200 tickets selon l’âge : la formule SI devient nécessaire.'],
    ]),
    S('Guy Brousseau', [
      ['Situation adidactique et milieu', 'Situation où l’élève agit sur un milieu qui lui renvoie des rétroactions, sans que l’enseignant donne la réponse.', 'Le programme qui ne s’exécute pas renvoie à l’élève l’information sur son erreur.'],
    ]),
    S('Tim Bell', [
      ['Informatique débranchée (CS Unplugged)', 'Enseigner les concepts informatiques par des activités sans ordinateur (cartes, jeux, mises en scène).', 'Trier des élèves par taille pour comprendre un algorithme de tri.'],
    ]),
    S('John Dewey et William Kilpatrick', [
      ['Pédagogie de projet', 'Les élèves réalisent une production concrète qui donne sens aux apprentissages.', 'Concevoir l’application de gestion de la bibliothèque du lycée.'],
    ]),
  ],

  // ======================================================================= 1.4 · Analyse de scénarios
  '1.4': [
    S('John Biggs', [
      ['Alignement constructif (pédagogique)', 'Cohérence entre objectifs visés, activités d’apprentissage et modalités d’évaluation.', 'Objectif « programmer » → activité de programmation → évaluation sur machine, pas un QCM de définitions.'],
    ]),
    S('Ralph Tyler', [
      ['Rationale de Tyler', 'Quatre questions pour concevoir et analyser un enseignement : buts, expériences d’apprentissage, organisation, évaluation.', 'Analyser une fiche : quels buts ? quelles activités ? quel ordre ? quelle évaluation ?'],
    ]),
    S('Guy Brousseau', [
      ['Analyse a priori', 'Avant la séance, anticiper stratégies des élèves, erreurs probables, variables didactiques et réponses possibles.', 'Prévoir que les élèves oublieront l’initialisation du compteur et préparer une relance.'],
      ['Variable didactique', 'Élément de la situation que l’enseignant peut modifier et qui change les stratégies des élèves.', 'Passer de 5 à 500 valeurs rend la boucle indispensable.'],
    ]),
  ],

  // ======================================================================= 2.1 · Espace, temps, groupe, matériel
  '2.1': [
    S('Jacob Kounin', [
      ['Omniprésence (withitness) et chevauchement', 'L’enseignant montre qu’il sait ce qui se passe partout et gère plusieurs événements à la fois.', 'Circuler dans la salle en surveillant les écrans tout en aidant un binôme.'],
      ['Fluidité et momentum', 'Transitions rapides et rythme soutenu sans temps morts ni ruptures.', 'Consignes affichées pour passer de la démonstration au TP en 1 minute.'],
    ]),
    S('Walter Doyle', [
      ['Caractéristiques de la classe', 'Multidimensionnalité, simultanéité, immédiateté, imprévisibilité, visibilité publique, historicité.', 'Pendant un TP, un poste plante, un élève demande de l’aide et un autre se dissipe en même temps.'],
    ]),
    S('Johnson & Johnson, Robert Slavin', [
      ['Apprentissage coopératif', 'Interdépendance positive, responsabilité individuelle, interactions, habiletés sociales, réflexion sur le groupe.', 'Projet en groupe avec rôles (codeur, testeur, rapporteur) et note individuelle partielle.'],
    ]),
  ],

  // ======================================================================= 2.2 · Hétérogénéité
  '2.2': [
    S('Halina Przesmycki', [
      ['Différenciation successive et simultanée', 'Successive : varier les méthodes pour tous au fil de la séance. Simultanée : plusieurs activités en même temps selon les besoins.', 'Pendant que certains font un exercice guidé, d’autres traitent un défi.'],
    ]),
    S('Carol Ann Tomlinson', [
      ['Quatre leviers de différenciation', 'Différencier les contenus, les processus, les productions et l’environnement (structures).', 'Production au choix : un algorithme écrit ou un organigramme.'],
    ]),
    S('Philippe Meirieu', [
      ['Groupes de besoin et pédagogie différenciée', 'Organiser des regroupements temporaires selon les besoins identifiés, pour garder un objectif commun.', 'Atelier de 15 minutes pour les élèves qui confondent = et ==.'],
    ]),
    S('Robert Burns', [
      ['Postulats de Burns', 'Il n’y a pas deux apprenants qui apprennent au même rythme, avec les mêmes techniques, au même moment.', 'Plan de travail permettant à chacun d’avancer à son rythme.'],
    ]),
    S('Lev Vygotski', [
      ['Zone proximale de développement (ZPD)', 'Proposer des tâches juste au-dessus de ce que l’élève fait seul, avec une aide adaptée.', 'Exercices à paliers avec indices gradués.'],
    ]),
  ],

  // ======================================================================= 2.3 · Mise en œuvre normale
  '2.3': [
    S('Guy Brousseau', [
      ['Contrat didactique', 'Ensemble des attentes implicites réciproques entre enseignant et élèves à propos du savoir.', 'Les élèves pensent qu’un exercice a toujours une seule réponse « attendue ».'],
      ['Dévolution', 'L’enseignant fait accepter à l’élève la responsabilité de résoudre le problème.', '« À vous de trouver comment le programme peut décider seul du tarif. »'],
      ['Institutionnalisation', 'L’enseignant donne un statut officiel au savoir construit, décontextualisé et réutilisable.', 'Trace écrite : « La structure conditionnelle Si … Alors … Sinon … »'],
      ['Situations d’action, de formulation, de validation', 'Agir sur le milieu, formuler sa stratégie, puis la prouver ou la défendre.', 'Tester son programme, l’expliquer à son binôme, puis justifier devant la classe.'],
    ]),
    S('Jerome Bruner', [
      ['Étayage (six fonctions)', 'Enrôlement, réduction des degrés de liberté, maintien de l’orientation, signalisation des caractéristiques déterminantes, contrôle de la frustration, démonstration.', 'Le professeur réduit le problème à un seul cas, puis élargit.'],
    ]),
    S('Alain Rieunier, Philippe Meirieu', [
      ['Consigne efficace', 'Une consigne précise le but, la tâche, les conditions, les ressources et le critère de réussite.', '« En binôme, 20 min, écrivez un programme qui… ; il doit fonctionner pour 0, 12 et 65 ans. »'],
    ]),
  ],

  // ======================================================================= 2.4 · Contraintes et imprévus
  '2.4': [
    S('Philippe Perrenoud', [
      ['Agir dans l’urgence, décider dans l’incertitude', 'L’enseignant prend sans cesse des décisions rapides sans toute l’information ; il s’appuie sur des routines et des schèmes d’action.', 'Réseau coupé : basculer en 1 minute vers l’activité débranchée prévue.'],
    ]),
    S('Walter Doyle', [
      ['Imprévisibilité et immédiateté', 'La classe est un environnement où les événements surgissent sans prévenir et exigent une réponse immédiate.', 'Un élève découvre un site interdit : recadrage immédiat et proportionné.'],
    ]),
    S('Maurice Tardif et Claude Lessard', [
      ['Savoirs d’expérience', 'Savoirs pratiques construits en situation qui permettent de faire face aux imprévus.', 'L’enseignant expérimenté prépare toujours une version papier de son TP.'],
    ]),
  ],

  // ======================================================================= 2.5 · Analyse d’une mise en œuvre
  '2.5': [
    S('Donald Schön', [
      ['Praticien réflexif : réflexion dans l’action et sur l’action', 'Dans l’action : ajuster en temps réel. Sur l’action : analyser après coup pour améliorer.', 'Reformuler une consigne mal comprise (dans), noter dans son journal pourquoi elle l’était (sur).'],
    ]),
    S('Guy Brousseau', [
      ['Effet Topaze', 'L’enseignant souffle la réponse en vidant la tâche de son enjeu.', '« Il faut mettre un SI, non ? » : l’élève n’a plus rien à chercher.'],
      ['Effet Jourdain', 'L’enseignant reconnaît un savoir savant dans un comportement banal de l’élève.', '« Bravo, tu viens de faire de la récursivité ! » pour un simple copier-coller.'],
      ['Glissement métacognitif', 'Les moyens d’enseigner deviennent l’objet d’enseignement.', 'La séance sur les conditions devient une séance sur les menus de l’éditeur.'],
      ['Usage abusif de l’analogie', 'L’analogie remplace le raisonnement et l’élève cherche des indices au lieu de comprendre.', '« C’est comme l’exercice d’hier » : l’élève recopie sans analyser.'],
    ]),
    S('Marguerite Altet', [
      ['Analyse de pratiques', 'Observation et analyse des interactions enseignant-élèves (articulation pédagogie / didactique).', 'Grille d’observation : temps de parole, questions, engagement.'],
    ]),
  ],

  // ======================================================================= 3.1 · Types d’évaluation
  '3.1': [
    S('Michael Scriven', [
      ['Évaluation formative et sommative', 'Formative : pendant, pour réguler. Sommative : à la fin, pour faire le bilan.', 'Quiz non noté après la leçon / contrôle de fin de séquence.'],
    ]),
    S('Benjamin Bloom', [
      ['Évaluation diagnostique', 'Avant l’apprentissage, pour identifier prérequis et besoins.', 'Test de 5 questions sur les références de cellules avant les fonctions.'],
    ]),
    S('Georgette Nunziati', [
      ['Évaluation formatrice', 'L’élève s’approprie les critères et s’auto-évalue ; elle développe l’autorégulation.', 'Grille de critères utilisée par l’élève avant de rendre son site web.'],
    ]),
    S('Robert Glaser', [
      ['Évaluation critériée vs normative', 'Critériée : par rapport à un critère fixé ; normative : par rapport au groupe.', '« A atteint le critère : programme fonctionnel pour 3 jeux d’essai. »'],
    ]),
    S('Linda Allal', [
      ['Régulations interactive, rétroactive, proactive', 'Les trois moments où l’évaluation formative régule l’apprentissage.', 'Aide pendant le TP / remédiation après le test / adaptation de la séance suivante.'],
    ]),
  ],

  // ======================================================================= 3.2 · Concevoir des situations d’évaluation
  '3.2': [
    S('Xavier Roegiers', [
      ['Situation d’intégration (situation d’évaluation)', 'Situation complexe, nouvelle, signifiante, qui exige de mobiliser plusieurs ressources.', 'Concevoir le tableur de gestion d’une coopérative scolaire.'],
    ]),
    S('Jean-Marie De Ketele et François-Marie Gerard', [
      ['Critères et indicateurs', 'Critère : qualité attendue de la production (pertinence, correction, cohérence) ; indicateur : signe observable et précis.', 'Critère « correction » ; indicateur « le programme affiche le bon tarif pour 12 ans ».'],
      ['Validité, fidélité, pertinence', 'L’épreuve mesure ce qu’elle doit mesurer, de façon stable, et est adaptée aux objectifs.', 'Évaluer la programmation sur machine plutôt que par récitation.'],
    ]),
    S('Bloom (tableau de spécification)', [
      ['Tableau de spécification', 'Tableau croisant contenus et niveaux cognitifs, pondérés, pour équilibrer une épreuve.', '30 % de questions d’application, 40 % d’analyse sur les structures de contrôle.'],
    ]),
    S('Grant Wiggins', [
      ['Évaluation authentique', 'Tâche proche des situations réelles d’usage des savoirs.', 'Retrouver un fichier dans une arborescence réelle plutôt que définir « dossier ».'],
    ]),
  ],

  // ======================================================================= 3.3 · Techniques de correction
  '3.3': [
    S('Jean-Marie De Ketele', [
      ['Règle des 2/3 et critères minimaux', 'Deux tiers des points pour les critères minimaux, un tiers pour le perfectionnement ; trois occasions de vérifier chaque critère.', 'Le programme fonctionne (minimal) ; il est commenté et optimisé (perfectionnement).'],
    ]),
    S('Noizet et Caverni', [
      ['Biais de correction', 'Effet de halo (influence d’éléments extérieurs), de contraste et d’ordre (copie précédente), de stéréotypie (réputation de l’élève).', 'Une copie moyenne paraît bonne après une série de copies faibles (contraste).'],
    ]),
    S('Henri Piéron', [
      ['Docimologie', 'Étude scientifique de la notation, qui montre les écarts entre correcteurs.', 'Double correction et grille commune pour un examen.'],
    ]),
    S('John Hattie', [
      ['Feedback efficace', 'Le feedback le plus utile répond à : où vais-je ? où en suis-je ? quelle est la suite ? Il porte sur la tâche et la démarche, pas sur la personne.', '« Ta boucle s’arrête trop tôt : vérifie la condition pour i = N. »'],
    ]),
  ],

  // ======================================================================= 3.4 · Analyse des épreuves et des copies
  '3.4': [
    S('Henri Piéron, Laugier et Weinberg', [
      ['Variabilité inter- et intra-correcteurs', 'Une même copie peut recevoir des notes très différentes selon le correcteur et le moment.', 'Comparer les notes de deux collègues sur 5 copies communes.'],
    ]),
    S('Psychométrie classique', [
      ['Indice de difficulté (p)', 'Proportion d’élèves qui réussissent un item ; trop proche de 1, l’item est trop facile.', 'Item réussi par 95 % : il ne renseigne pas.'],
      ['Indice de discrimination', 'Écart de réussite entre groupe fort et groupe faible ; un bon item discrimine.', 'Item réussi par 90 % des forts et 20 % des faibles : très discriminant.'],
    ]),
    S('Jean-Pierre Astolfi', [
      ['Analyse des erreurs dans les copies', 'Repérer les erreurs récurrentes et leur origine pour orienter la remédiation.', 'Tableau élèves × critères montrant que 60 % confondent référence relative et absolue.'],
    ]),
  ],

  // ======================================================================= 4.1 · Erreurs significatives
  '4.1': [
    S('Jean-Pierre Astolfi', [
      ['L’erreur, indicateur des processus', 'L’erreur n’est pas une faute mais une information sur la façon dont l’élève pense.', 'Écrire « si a = b » en Python révèle la confusion affectation/comparaison.'],
      ['Typologie des huit erreurs', 'Compréhension des consignes, habitudes scolaires, représentations, opérations intellectuelles, démarches, surcharge cognitive, transfert, complexité du contenu.', 'Erreur de surcharge : l’élève oublie l’initialisation en gérant trois variables.'],
    ]),
    S('Gaston Bachelard', [
      ['Obstacle épistémologique', 'Connaissance antérieure qui résiste au nouveau savoir.', '« L’ordinateur comprend ce que je veux » empêche de penser la précision des instructions.'],
    ]),
    S('André Giordan', [
      ['Conceptions (représentations) et modèle allostérique', 'L’élève apprend à partir de ses conceptions, qu’il faut faire émerger, confronter et transformer.', 'Demander de dessiner « comment un mail voyage » avant le cours sur Internet.'],
    ]),
    S('Daniel Favre', [
      ['Statut de l’erreur : de la faute à l’information', 'Passer d’un modèle qui sanctionne l’erreur à un modèle qui l’exploite pour apprendre.', 'Afficher anonymement les erreurs fréquentes et les analyser ensemble.'],
    ]),
  ],

  // ======================================================================= 4.2 · Dispositifs de remédiation
  '4.2': [
    S('Benjamin Bloom', [
      ['Feedback-correctifs (pédagogie de maîtrise)', 'Après le test formatif, des activités correctives différentes de l’enseignement initial.', 'Reprendre les boucles avec une activité débranchée plutôt que de répéter le cours.'],
    ]),
    S('Linda Allal', [
      ['Régulation rétroactive', 'Remédiation après une évaluation formative, ciblée sur les difficultés repérées.', 'Séance de remédiation sur les références après le test de la veille.'],
    ]),
    S('Doise et Mugny', [
      ['Conflit sociocognitif en remédiation', 'Confronter des élèves aux réponses différentes pour les amener à reconstruire leur raisonnement.', 'Deux élèves aux résultats différents exécutent pas à pas le même algorithme.'],
    ]),
    S('Gérard Vergnaud et André Giordan', [
      ['Changer de registre de représentation', 'Proposer la notion sous une autre forme (schéma, manipulation, simulation) pour dépasser l’obstacle.', 'Représenter les variables comme des boîtes étiquetées.'],
    ]),
  ],

  // ======================================================================= 4.3 · Évaluer les dispositifs
  '4.3': [
    S('Daniel Stufflebeam', [
      ['Modèle CIPP', 'Évaluer un dispositif selon le Contexte, les Intrants (ressources), le Processus et le Produit (résultats).', 'Contexte : 12 élèves en difficulté ; intrants : 2 séances ; processus : groupes ; produit : 9/12 réussissent.'],
    ]),
    S('Donald Kirkpatrick', [
      ['Quatre niveaux d’évaluation', 'Réaction (satisfaction), apprentissage (acquis), comportement (transfert), résultats (effets durables).', 'Les élèves ont aimé (1), réussissent le post-test (2), réutilisent la notion en projet (3).'],
    ]),
    S('Efficacité, efficience, pertinence', [
      ['Trois critères d’évaluation d’un dispositif', 'Efficacité : objectifs atteints ; efficience : au regard des moyens ; pertinence : adapté au problème diagnostiqué.', 'Un dispositif efficace mais qui monopolise 4 séances pour 2 élèves est peu efficient.'],
    ]),
    S('Jean-Marie De Ketele', [
      ['Évaluer pour décider', 'L’évaluation d’un dispositif conduit à une décision : poursuivre, ajuster, abandonner.', 'Après un post-test décevant : ajuster le dispositif pour le groupe qui échoue encore.'],
    ]),
  ],
};
