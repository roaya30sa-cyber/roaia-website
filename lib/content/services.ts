import type { ServiceDetail } from "@/lib/content/types";

/**
 * Full bilingual content for each service detail page.
 * `slug` matches dict.services.items[].id and `icon` keys into serviceIcons.
 * The `tenders` service carries a spotlight block for Etimad platform
 * management and RFP / tender-document (كراسات الشروط) preparation.
 */

export const serviceDetails: ServiceDetail[] = [
  /* ----------------------------- Tenders ----------------------------- */
  {
    slug: "tenders",
    icon: "tenders",
    ar: {
      title: "إدارة العروض والمناقصات",
      kicker: "TENDER MANAGEMENT",
      tagline: "التميّز في إدارة المناقصات والعقود الحكومية",
      hero: "نحوّل تقديمكم للمنافسات الحكومية من اجتهاد فردي إلى منظومة منضبطة ترفع معدل الفوز وتقلّل حالات الاستبعاد.",
      overview:
        "تُعدّ المنافسات الحكومية في المملكة بوابة لأكبر فرص النمو، لكنها تخضع لمعايير دقيقة في الامتثال والتأهيل والتسعير. نتولّى في «رؤية» دورة العرض الكاملة على منصة «اعتماد» — من رصد الفرصة وقراءة كراسة الشروط، مروراً بإعداد العرضين الفني والمالي، وصولاً إلى التفاوض على العقد وإدارته. نمزج الفهم العميق لأنظمة المشتريات الحكومية بمنهجية واضحة تربط كل قدرة لديكم بمعايير لجنة التقييم.",
      problem: {
        title: "التحدّي",
        body: "تخسر كثير من المنشآت مناقصات هي مؤهلة للفوز بها بسبب أخطاء إجرائية ونواقص في المستندات لا علاقة لها بكفاءتها الفنية الفعلية.",
        points: [
          "استبعاد فني أو مالي بسبب نقص مستند أو تجاوز موعد على منصة اعتماد.",
          "عرض فني لا يربط قدرات المنشأة بمعايير التقييم ووزن كل معيار.",
          "تسعير تخميني غير مبني على تحليل تكاليف أو على ترسيات سابقة.",
          "غياب آلية لرصد الفرص وفرزها حسب احتمالية الفوز والعائد.",
        ],
      },
      solution: {
        title: "الحل الذي نقدّمه",
        body: "نبني لكم مكتباً متكاملاً لإدارة العروض: مصفوفة امتثال لكل بند في كراسة الشروط، نماذج موحّدة للعرضين الفني والمالي، محرك تسعير قائم على بيانات حقيقية، ومتابعة يومية لمنصة اعتماد. النتيجة عروض مكتملة في وقتها وقابلة للفوز فعلاً.",
      },
      process: [
        { no: "01", title: "رصد الفرص", text: "متابعة منصة اعتماد وفرز المنافسات حسب التأهّل واحتمالية الفوز والعائد المتوقّع." },
        { no: "02", title: "تحليل كراسة الشروط", text: "تفكيك متطلبات المنافسة وبناء مصفوفة امتثال تغطّي كل بند فني ومالي وتعاقدي." },
        { no: "03", title: "إعداد العرض", text: "صياغة العرض الفني وربطه بمعايير التقييم، وبناء العرض المالي على تحليل تكاليف دقيق." },
        { no: "04", title: "التقديم والمتابعة", text: "رفع العرض في موعده على المنصة ومتابعة الاستفسارات وردود اللجنة حتى الترسية." },
        { no: "05", title: "التعاقد والإدارة", text: "مراجعة بنود العقد، دعم التفاوض، وإدارة الالتزامات التعاقدية بعد الترسية." },
      ],
      deliverables: [
        "مصفوفة امتثال كاملة لكراسة الشروط لكل منافسة.",
        "عرض فني احترافي مرتبط بمعايير لجنة التقييم.",
        "عرض مالي تنافسي مبني على تحليل تكاليف مباشرة وغير مباشرة.",
        "ملف تأهيل ومستندات جاهزة ومحدّثة على منصة اعتماد.",
        "تقرير دوري بالفرص المرصودة وتوصيات التقديم.",
      ],
      faq: [
        {
          q: "هل تديرون حساب المنشأة على منصة اعتماد بالكامل؟",
          a: "نعم، ندير دورة العرض كاملة على منصة اعتماد — من رصد الفرص ورفع المستندات إلى تقديم العروض ومتابعة ردود اللجان — مع إبقاء صلاحية القرار النهائي بيدكم.",
        },
        {
          q: "ماذا لو لم نفز بالمناقصة؟",
          a: "نحلّل أسباب الاستبعاد أو الخسارة في كل منافسة ونغذّي بها العروض القادمة، فيتحسّن معدل الفوز تدريجياً ربعاً بعد ربع.",
        },
        {
          q: "هل تتعاملون مع منصة «فرصة» إلى جانب «اعتماد»؟",
          a: "نعم، نغطّي المنافسات على منصة اعتماد الحكومية وكذلك فرص القطاع الخاص على منصة فرصة وغيرها.",
        },
      ],
      spotlight: {
        title: "إدارة منصة «اعتماد» وإعداد كراسات الشروط",
        lead: "محور تخصّصنا الأعمق: نتقن تفاصيل منصة اعتماد ونحوّل كراسة الشروط من عبء إجرائي إلى أداة فوز.",
        items: [
          {
            title: "الإدارة الكاملة لحساب اعتماد",
            text: "تهيئة ملف المنشأة، تحديث وثائق التأهيل، رصد المنافسات يومياً، ورفع العروض في مواعيدها دون تأخير أو نقص.",
          },
          {
            title: "هندسة كراسات الشروط",
            text: "قراءة دقيقة لكل بند في كراسة الشروط، وبناء مصفوفة امتثال تضمن تغطية كل متطلب فني ومالي وتعاقدي قبل التقديم.",
          },
          {
            title: "إعداد العروض الفنية",
            text: "صياغة عرض فني يربط خبرات المنشأة وكوادرها ومنهجيتها مباشرة بمعايير التقييم ووزن كل معيار لدى اللجنة.",
          },
          {
            title: "العروض المالية والمحتوى المحلي",
            text: "تسعير تنافسي مبني على تحليل التكاليف، وإعداد ملفات المحتوى المحلي بما يعزّز موقفكم التنافسي في الترسية.",
          },
        ],
      },
    },
    en: {
      title: "Tender & Bid Management",
      kicker: "TENDER MANAGEMENT",
      tagline: "Excellence in managing government tenders and contracts",
      hero: "We turn your government bidding from an individual effort into a disciplined system that raises your win rate and cuts disqualifications.",
      overview:
        "Government tenders in the Kingdom are a gateway to the largest growth opportunities, yet they are governed by exacting standards in compliance, qualification, and pricing. At Roaia we own the full bid cycle on the Etimad platform — from spotting the opportunity and reading the tender document, through preparing the technical and financial proposals, to negotiating and managing the contract. We combine deep knowledge of government procurement rules with a clear methodology that maps every one of your capabilities to the evaluation committee's criteria.",
      problem: {
        title: "The Challenge",
        body: "Many firms lose tenders they are fully qualified to win because of procedural errors and document gaps that have nothing to do with their actual technical competence.",
        points: [
          "Technical or financial disqualification over a missing document or a missed Etimad deadline.",
          "A technical proposal that fails to map company capabilities to the evaluation criteria and their weights.",
          "Guesswork pricing not grounded in cost analysis or in past awards.",
          "No mechanism to scan opportunities and triage them by win probability and return.",
        ],
      },
      solution: {
        title: "Our Solution",
        body: "We build you a complete bid management office: a compliance matrix for every clause in the tender document, standardized templates for the technical and financial proposals, a pricing engine grounded in real data, and daily Etimad monitoring. The result is proposals that are complete on time and genuinely winnable.",
      },
      process: [
        { no: "01", title: "Opportunity Scanning", text: "Monitor Etimad and triage tenders by eligibility, win probability, and expected return." },
        { no: "02", title: "Tender-Document Analysis", text: "Break down the requirements and build a compliance matrix covering every technical, financial, and contractual clause." },
        { no: "03", title: "Proposal Preparation", text: "Draft the technical proposal mapped to the evaluation criteria, and build the financial proposal on rigorous cost analysis." },
        { no: "04", title: "Submission & Follow-up", text: "Submit on time, manage clarifications and committee responses through to award." },
        { no: "05", title: "Contracting & Management", text: "Review contract clauses, support negotiation, and manage contractual obligations after award." },
      ],
      deliverables: [
        "A complete tender-document compliance matrix for every bid.",
        "A professional technical proposal mapped to the evaluation committee's criteria.",
        "A competitive financial proposal built on direct and indirect cost analysis.",
        "A qualification file and documents kept current on the Etimad platform.",
        "A periodic report of scanned opportunities with submission recommendations.",
      ],
      faq: [
        {
          q: "Do you fully manage our account on the Etimad platform?",
          a: "Yes. We run the full bid cycle on Etimad — from scanning opportunities and uploading documents to submitting proposals and tracking committee responses — while you retain final decision authority.",
        },
        {
          q: "What if we don't win the tender?",
          a: "We analyze the causes of disqualification or loss on each bid and feed them into the next ones, so the win rate improves steadily quarter after quarter.",
        },
        {
          q: "Do you handle the Forsa platform alongside Etimad?",
          a: "Yes. We cover government tenders on Etimad as well as private-sector opportunities on Forsa and similar platforms.",
        },
      ],
      spotlight: {
        title: "Etimad Platform Management & Tender-Document Preparation",
        lead: "Our deepest specialty: we master the details of the Etimad platform and turn the tender document from a procedural burden into a winning tool.",
        items: [
          {
            title: "Full Etimad Account Management",
            text: "Set up the company profile, keep qualification documents current, monitor tenders daily, and submit proposals on time with no delays or gaps.",
          },
          {
            title: "Tender-Document Engineering",
            text: "A precise reading of every clause in the tender document, and a compliance matrix that ensures every technical, financial, and contractual requirement is covered before submission.",
          },
          {
            title: "Technical Proposal Preparation",
            text: "A technical proposal that maps the firm's experience, staff, and methodology directly to the committee's evaluation criteria and their weights.",
          },
          {
            title: "Financial Proposals & Local Content",
            text: "Competitive pricing built on cost analysis, plus local-content files that strengthen your competitive position in the award.",
          },
        ],
      },
    },
  },

  /* ----------------------------- Finance ----------------------------- */
  {
    slug: "finance",
    icon: "finance",
    ar: {
      title: "حلول التمويل والاستثمار",
      kicker: "FINANCE & INVESTMENT",
      tagline: "ضمان السيولة واستقرار النمو المالي",
      hero: "نصمّم حلولاً تمويلية واستثمارية تؤمّن السيولة وتموّل توسّعاتكم بأفضل الشروط الممكنة.",
      overview:
        "النمو المستدام يحتاج رأس مال في الوقت المناسب وبالكلفة المناسبة. نعمل كوسيط تمويلي معتمد يربطكم بالجهات الممولة، ونهيّئ منشأتكم مالياً لتلبية متطلباتها: من إعداد الملف التمويلي ودراسة الجدوى، إلى التفاوض على الشروط وإعادة هيكلة رأس المال العامل. هدفنا أن يصل التمويل إليكم دون أن يضغط على سيولتكم اليومية أو ربحيتكم.",
      problem: {
        title: "التحدّي",
        body: "تتعثّر طلبات التمويل غالباً لأسباب لا ترتبط بجدوى المشروع، بل بطريقة عرضه والملف المالي الداعم له.",
        points: [
          "قوائم مالية غير مهيأة لمتطلبات الجهات الممولة ونسب التغطية.",
          "غياب دراسة جدوى وتوقعات تدفقات نقدية مقنعة.",
          "دورة تحصيل طويلة تضغط على رأس المال العامل.",
          "قبول أول عرض تمويلي دون مفاضلة على الكلفة والضمانات.",
        ],
      },
      solution: {
        title: "الحل الذي نقدّمه",
        body: "نُعدّ ملفاً تمويلياً متكاملاً، نفاضل بين عدّة جهات ممولة، ونتفاوض نيابة عنكم على الكلفة وفترة السماح والضمانات. ثم نعيد هيكلة رأس المال العامل لتقصير دورة التحصيل وتحرير السيولة.",
      },
      process: [
        { no: "01", title: "التقييم المالي", text: "مراجعة الوضع المالي وتحديد الحاجة التمويلية الحقيقية وأنسب أدواتها." },
        { no: "02", title: "إعداد الملف", text: "بناء دراسة جدوى وتوقعات تدفقات نقدية وتنقيح القوائم وفق متطلبات الممولين." },
        { no: "03", title: "المفاضلة والتفاوض", text: "عرض الملف على جهات تمويل متعددة والمفاضلة على أساس الكلفة والشروط." },
        { no: "04", title: "الإغلاق والهيكلة", text: "إتمام التمويل وربط جدول السحب بمراحل المشروع وإعادة هيكلة رأس المال العامل." },
      ],
      deliverables: [
        "ملف تمويلي متكامل مع دراسة جدوى وتوقعات مالية.",
        "مقارنة عروض تمويل من عدّة جهات معتمدة.",
        "اتفاقية تمويل بشروط متفاوض عليها لصالحكم.",
        "خطة لإعادة هيكلة رأس المال العامل وتحسين السيولة.",
      ],
      faq: [
        {
          q: "هل أنتم جهة تمويل أم وسيط؟",
          a: "نحن وسيط تمويلي معتمد؛ لا نُقرض بأنفسنا بل نربطكم بأنسب الجهات الممولة ونتفاوض على الشروط نيابةً عنكم.",
        },
        {
          q: "ما أنواع التمويل التي تغطّونها؟",
          a: "تمويل المشاريع والتوسّعات، تسهيلات رأس المال العامل، تمويل سلسلة التوريد، والاستشارات الاستثمارية.",
        },
        {
          q: "هل تخدمون الشركات الناشئة؟",
          a: "نعم، شريطة وجود نموذج عمل واضح؛ نساعد في تجهيز الملف بما يناسب أدوات التمويل المتاحة لمرحلة الشركة.",
        },
      ],
    },
    en: {
      title: "Finance & Investment Solutions",
      kicker: "FINANCE & INVESTMENT",
      tagline: "Securing liquidity and stable financial growth",
      hero: "We design financing and investment solutions that secure liquidity and fund your expansion on the best possible terms.",
      overview:
        "Sustainable growth needs capital at the right time and at the right cost. We act as an accredited financing intermediary that connects you with lenders and prepares your firm financially to meet their requirements: from building the financing file and feasibility study to negotiating terms and restructuring working capital. Our aim is to get financing to you without straining your day-to-day liquidity or profitability.",
      problem: {
        title: "The Challenge",
        body: "Financing applications often stall for reasons unrelated to the project's viability, and everything to do with how it is presented and the financial file behind it.",
        points: [
          "Financial statements not prepared to lender requirements and coverage ratios.",
          "No feasibility study or convincing cash-flow projections.",
          "A long collection cycle that squeezes working capital.",
          "Accepting the first financing offer without comparing cost and collateral.",
        ],
      },
      solution: {
        title: "Our Solution",
        body: "We prepare a complete financing file, compare several lenders, and negotiate on your behalf over cost, grace period, and collateral. We then restructure working capital to shorten the collection cycle and free up liquidity.",
      },
      process: [
        { no: "01", title: "Financial Assessment", text: "Review the financial position and define the real financing need and the most suitable instruments." },
        { no: "02", title: "File Preparation", text: "Build a feasibility study and cash-flow projections and refine the statements to lender requirements." },
        { no: "03", title: "Comparison & Negotiation", text: "Present the file to multiple lenders and compare on cost and terms." },
        { no: "04", title: "Closing & Structuring", text: "Close the financing, tie the drawdown schedule to project milestones, and restructure working capital." },
      ],
      deliverables: [
        "A complete financing file with a feasibility study and financial projections.",
        "A comparison of financing offers from several accredited lenders.",
        "A financing agreement on terms negotiated in your favor.",
        "A plan to restructure working capital and improve liquidity.",
      ],
      faq: [
        {
          q: "Are you a lender or an intermediary?",
          a: "We are an accredited financing intermediary; we do not lend ourselves but connect you with the most suitable lenders and negotiate terms on your behalf.",
        },
        {
          q: "What types of financing do you cover?",
          a: "Project and expansion finance, working-capital facilities, supply-chain financing, and investment advisory.",
        },
        {
          q: "Do you serve startups?",
          a: "Yes, provided there is a clear business model; we help prepare the file to fit the financing instruments available for the company's stage.",
        },
      ],
    },
  },

  /* --------------------------- Development --------------------------- */
  {
    slug: "development",
    icon: "development",
    ar: {
      title: "التطوير المؤسسي والامتثال",
      kicker: "BUSINESS DEVELOPMENT",
      tagline: "رفع الكفاءة التشغيلية وفتح آفاق تعاقدية جديدة",
      hero: "نعيد هندسة إجراءاتكم ونؤهّل منشأتكم كمورد معتمد لتفتح أبواب التعاقد مع كبرى الجهات.",
      overview:
        "كثير من الفرص التعاقدية تُغلق أمام المنشآت لا لضعف قدرتها، بل لعدم اكتمال تأهيلها كمورد معتمد أو لتعثّر إجراءاتها الداخلية. نعمل على جبهتين: تأهيل منشأتكم لدى الجهات الكبرى وقوائم الموردين المعتمدين، وإعادة هندسة العمليات الداخلية لرفع الكفاءة وتقليل الهدر. نقدّم ذلك ضمن نظام باقات مرن يناسب حجمكم سواء شهرياً أو سنوياً أو حسب المشروع.",
      problem: {
        title: "التحدّي",
        body: "تُحرم المنشأة من فرص كبرى بسبب عدم تأهّلها كمورد معتمد، أو لأن إجراءاتها الداخلية بطيئة ومكلفة وغير موثّقة.",
        points: [
          "عدم التأهّل في قوائم الموردين المعتمدين لدى الجهات الكبرى.",
          "إجراءات داخلية غير موثّقة تتفاوت بين الموظفين والأقسام.",
          "ضعف في ملفات المحتوى المحلي المطلوبة للتعاقد.",
          "هدر تشغيلي وتكاليف خفية بسبب غياب تحسين العمليات.",
        ],
      },
      solution: {
        title: "الحل الذي نقدّمه",
        body: "نتولّى تسجيل وتأهيل منشأتكم كمورد معتمد، ونعيد هندسة الإجراءات الأساسية وتوثيقها، ونجهّز ملفات المحتوى المحلي. كل ذلك عبر باقات مرنة تتيح لكم الدفع بما يناسب احتياجكم الفعلي.",
      },
      process: [
        { no: "01", title: "التشخيص", text: "تقييم وضع التأهيل الحالي وخريطة الإجراءات الداخلية وتحديد الفجوات." },
        { no: "02", title: "التأهيل", text: "تسجيل المنشأة كمورد معتمد لدى الجهات وقوائم الموردين المستهدفة." },
        { no: "03", title: "إعادة الهندسة", text: "تبسيط الإجراءات وتوثيقها وإزالة الخطوات غير ذات القيمة المضافة." },
        { no: "04", title: "التمكين", text: "تدريب الفريق على الإجراءات الجديدة وضمان استدامتها وقياس أثرها." },
      ],
      deliverables: [
        "تسجيل وتأهيل كمورد معتمد لدى الجهات المستهدفة.",
        "دليل إجراءات موثّق ومبسّط للعمليات الأساسية.",
        "ملفات محتوى محلي جاهزة للتعاقد.",
        "خطة تحسين تشغيلي بمؤشرات أداء قابلة للقياس.",
      ],
      faq: [
        {
          q: "ما المقصود بنظام الباقات المرن؟",
          a: "نتيح خيارات تعاقد شهرية أو سنوية أو حسب المشروع، لتدفعوا مقابل النطاق الذي تحتاجونه فعلاً دون التزام زائد.",
        },
        {
          q: "كم تستغرق عملية التأهيل كمورد معتمد؟",
          a: "تختلف حسب الجهة ومتطلباتها، لكننا نسرّعها بتجهيز كل المستندات مسبقاً وفق قائمة تحقّق واضحة.",
        },
        {
          q: "هل تشمل الخدمة إعداد ملفات المحتوى المحلي؟",
          a: "نعم، نُعدّ ملفات المحتوى المحلي بما يعزّز تأهّلكم وموقفكم التنافسي في التعاقدات الحكومية والكبرى.",
        },
      ],
    },
    en: {
      title: "Business Development & Compliance",
      kicker: "BUSINESS DEVELOPMENT",
      tagline: "Raising operational efficiency and opening new contracting opportunities",
      hero: "We re-engineer your processes and qualify your firm as an accredited vendor to open the doors to contracting with major entities.",
      overview:
        "Many contracting opportunities close to firms not for lack of capability, but because their vendor qualification is incomplete or their internal processes are stalled. We work on two fronts: qualifying your firm with major entities and approved-vendor lists, and re-engineering internal processes to raise efficiency and cut waste. We deliver this within a flexible package system that fits your size — monthly, annually, or per project.",
      problem: {
        title: "The Challenge",
        body: "A firm is denied major opportunities because it is not qualified as an accredited vendor, or because its internal processes are slow, costly, and undocumented.",
        points: [
          "Not qualified on the approved-vendor lists of major entities.",
          "Undocumented internal processes that vary between staff and departments.",
          "Weak local-content files required for contracting.",
          "Operational waste and hidden costs from a lack of process improvement.",
        ],
      },
      solution: {
        title: "Our Solution",
        body: "We handle registering and qualifying your firm as an accredited vendor, re-engineer and document core processes, and prepare local-content files — all through flexible packages that let you pay according to your real need.",
      },
      process: [
        { no: "01", title: "Diagnosis", text: "Assess the current qualification status, map internal processes, and identify gaps." },
        { no: "02", title: "Qualification", text: "Register the firm as an accredited vendor with target entities and vendor lists." },
        { no: "03", title: "Re-engineering", text: "Simplify and document processes and remove non-value-adding steps." },
        { no: "04", title: "Enablement", text: "Train the team on the new processes and ensure their sustainability and measure their impact." },
      ],
      deliverables: [
        "Registration and qualification as an accredited vendor with target entities.",
        "A documented, simplified procedures manual for core operations.",
        "Local-content files ready for contracting.",
        "An operational improvement plan with measurable KPIs.",
      ],
      faq: [
        {
          q: "What does the flexible package system mean?",
          a: "We offer monthly, annual, or per-project engagement options, so you pay for the scope you actually need with no excess commitment.",
        },
        {
          q: "How long does vendor qualification take?",
          a: "It varies by entity and its requirements, but we accelerate it by preparing all documents upfront against a clear checklist.",
        },
        {
          q: "Does the service include preparing local-content files?",
          a: "Yes. We prepare local-content files that strengthen your qualification and competitive position in government and large contracts.",
        },
      ],
    },
  },

  /* ------------------------------- ISO ------------------------------- */
  {
    slug: "iso",
    icon: "iso",
    ar: {
      title: "تأهيل الأيزو والاعتمادات",
      kicker: "ISO CERTIFICATION",
      tagline: "شهادات الأيزو العالمية وتأهيل المنشآت",
      hero: "نؤهّل منشأتكم للحصول على شهادات الأيزو من أول مراجعة خارجية، ونحوّل المواصفة إلى نظام عمل حقيقي.",
      overview:
        "شهادات الأيزو ليست ورقة على الحائط، بل شرط للتأهّل في كثير من المنافسات والعقود الكبرى وبوابة لرفع كفاءة العمليات. نتولّى رحلة التأهيل كاملة: تحليل الفجوة، توثيق الإجراءات وبناء أنظمة الإدارة، التدريب والتدقيق الداخلي، وصولاً إلى إدارة المراجعة مع جهة المنح المعتمدة حتى صدور الشهادة.",
      problem: {
        title: "التحدّي",
        body: "تسعى المنشآت لشهادات الأيزو لتلبية متطلبات السوق، لكنها تصطدم بإجراءات غير موثّقة ومتفاوتة بين الأقسام وغياب نظام واضح لإدارة المخاطر.",
        points: [
          "إجراءات داخلية غير موثّقة تتفاوت من قسم لآخر.",
          "غياب نظام لإدارة المخاطر والجودة والسلامة المهنية.",
          "عدم الجاهزية لمتطلبات المراجعة الخارجية.",
          "حاجة عاجلة للشهادة لتأهّل المنافسات والعقود.",
        ],
      },
      solution: {
        title: "الحل الذي نقدّمه",
        body: "نحلّل الفجوة بين واقعكم ومتطلبات المواصفة، نبني دليل جودة وأنظمة إدارة موثّقة، ندرّب الفرق، وننفّذ تدقيقاً داخلياً قبل المراجعة الخارجية لنضمن المنح من أول محاولة.",
      },
      process: [
        { no: "01", title: "تحليل الفجوة", text: "مقارنة الوضع القائم بمتطلبات المواصفة المستهدفة وإعداد خطة معالجة." },
        { no: "02", title: "التوثيق", text: "بناء دليل الجودة والسياسات والإجراءات وسجلات المخاطر اللازمة." },
        { no: "03", title: "التدريب والتطبيق", text: "تأهيل الفرق وتعيين منسقي جودة وسلامة وتطبيق النظام عملياً." },
        { no: "04", title: "التدقيق والمنح", text: "تدقيق داخلي ومراجعة إدارية ثم إدارة مرحلتي المراجعة الخارجية حتى المنح." },
      ],
      deliverables: [
        "تقرير تحليل فجوة وخطة معالجة واضحة.",
        "دليل جودة وأنظمة إدارة موثّقة بالكامل.",
        "سجل مخاطر وخطط استجابة للطوارئ.",
        "إدارة كاملة لمراجعة جهة المنح حتى صدور الشهادة.",
      ],
      faq: [
        {
          q: "أي شهادات أيزو تغطّون؟",
          a: "أبرزها ISO 9001 لإدارة الجودة، وISO 14001 للإدارة البيئية، وISO 45001 للصحة والسلامة المهنية، إضافة إلى مواصفات أخرى حسب القطاع.",
        },
        {
          q: "كم يستغرق التأهيل حتى المنح؟",
          a: "غالباً بين ثلاثة وستة أشهر حسب حجم المنشأة وجاهزيتها، ونعمل على ضغط هذه المدة بمنهجية منظّمة.",
        },
        {
          q: "هل تضمنون الحصول على الشهادة من أول مراجعة؟",
          a: "نهيّئكم لاجتياز المراجعة الخارجية من أول محاولة عبر التدقيق الداخلي المسبق ومعالجة كل الملاحظات قبلها.",
        },
      ],
    },
    en: {
      title: "ISO Certification & Accreditation",
      kicker: "ISO CERTIFICATION",
      tagline: "Global ISO certifications and organizational readiness",
      hero: "We prepare your firm to earn ISO certifications on the first external audit and turn the standard into a real operating system.",
      overview:
        "ISO certifications are not a plaque on the wall; they are a prerequisite for qualifying in many major tenders and contracts and a gateway to higher operational efficiency. We own the full readiness journey: gap analysis, documenting procedures and building management systems, training and internal audit, through to managing the audit with the accredited certification body until the certificate is issued.",
      problem: {
        title: "The Challenge",
        body: "Firms pursue ISO certifications to meet market requirements but run into undocumented procedures that vary between departments and a lack of any clear risk-management system.",
        points: [
          "Undocumented internal procedures that vary from one department to another.",
          "No system for managing risk, quality, and occupational safety.",
          "Not ready for external audit requirements.",
          "An urgent need for the certificate to qualify for tenders and contracts.",
        ],
      },
      solution: {
        title: "Our Solution",
        body: "We analyze the gap between your reality and the standard's requirements, build a documented quality manual and management systems, train teams, and run an internal audit before the external one to ensure certification on the first attempt.",
      },
      process: [
        { no: "01", title: "Gap Analysis", text: "Compare the current state with the target standard's requirements and build a remediation plan." },
        { no: "02", title: "Documentation", text: "Build the quality manual, policies, procedures, and the required risk registers." },
        { no: "03", title: "Training & Implementation", text: "Train teams, appoint quality and safety coordinators, and put the system into practice." },
        { no: "04", title: "Audit & Certification", text: "Internal audit and management review, then manage both external audit stages through to certification." },
      ],
      deliverables: [
        "A gap-analysis report with a clear remediation plan.",
        "A fully documented quality manual and management systems.",
        "A risk register and emergency response plans.",
        "Full management of the certification-body audit through to issuance.",
      ],
      faq: [
        {
          q: "Which ISO certifications do you cover?",
          a: "Chiefly ISO 9001 for quality management, ISO 14001 for environmental management, and ISO 45001 for occupational health and safety, plus other standards by sector.",
        },
        {
          q: "How long does readiness to certification take?",
          a: "Usually three to six months depending on the firm's size and readiness, and we work to compress that with a structured methodology.",
        },
        {
          q: "Do you guarantee certification on the first audit?",
          a: "We prepare you to pass the external audit on the first attempt through a prior internal audit and by closing all findings beforehand.",
        },
      ],
    },
  },

  /* ----------------------------- Strategy ----------------------------- */
  {
    slug: "strategy",
    icon: "strategy",
    ar: {
      title: "الحلول الاستراتيجية والاستشارات",
      kicker: "STRATEGIC SOLUTIONS",
      tagline: "خطط استراتيجية ودراسات جدوى دقيقة",
      hero: "نرسم لمنشأتكم خارطة طريق واضحة مبنية على تحليل دقيق للسوق ودراسات جدوى تصمد أمام الأرقام.",
      overview:
        "القرارات الكبرى تحتاج أساساً من البيانات لا من الحدس. نقدّم استشارات استراتيجية تبدأ بفهم السوق والمنافسين وتنتهي بخطة قابلة للتنفيذ بمؤشرات واضحة. سواء كنتم تخطّطون لتوسّع، أو دخول سوق جديد، أو إعادة هيكلة، نوفّر لكم الدراسة والتحليل والخارطة التي توجّه استثماركم.",
      problem: {
        title: "التحدّي",
        body: "تُتّخذ قرارات مصيرية بالاعتماد على الانطباع بدل التحليل، فتُهدر الموارد في اتجاهات غير مدروسة.",
        points: [
          "غياب رؤية استراتيجية واضحة طويلة المدى.",
          "قرارات توسّع أو استثمار دون دراسة جدوى موثوقة.",
          "ضعف فهم السوق والمنافسين وحجم الفرصة.",
          "هياكل تنظيمية لا تواكب نمو المنشأة وأهدافها.",
        ],
      },
      solution: {
        title: "الحل الذي نقدّمه",
        body: "نُجري تحليلاً معمّقاً للسوق والمنافسين، نُعدّ دراسات جدوى اقتصادية، ونصوغ خطة استراتيجية لخمس إلى عشر سنوات مع مؤشرات أداء ومبادرات تنفيذية، إضافة إلى استشارات إعادة الهيكلة عند الحاجة.",
      },
      process: [
        { no: "01", title: "التشخيص", text: "تحليل الوضع الراهن للمنشأة وبيئتها الداخلية وقدراتها التنافسية." },
        { no: "02", title: "تحليل السوق", text: "دراسة السوق والمنافسين وحجم الفرصة واتجاهات القطاع." },
        { no: "03", title: "صياغة الاستراتيجية", text: "بناء الأهداف والمبادرات وخارطة الطريق ومؤشرات الأداء." },
        { no: "04", title: "التمكين والمتابعة", text: "ترجمة الاستراتيجية إلى خطط تنفيذية ومتابعة مؤشرات التحقّق." },
      ],
      deliverables: [
        "دراسة جدوى اقتصادية متكاملة عند الحاجة.",
        "تحليل سوق ومنافسين موثّق بالأرقام.",
        "خطة استراتيجية (5–10 سنوات) بمؤشرات ومبادرات.",
        "توصيات إعادة هيكلة تنظيمية عند الحاجة.",
      ],
      faq: [
        {
          q: "ما الفرق بين دراسة الجدوى والخطة الاستراتيجية؟",
          a: "دراسة الجدوى تجيب عن جدوى فكرة أو مشروع محدّد، بينما الخطة الاستراتيجية ترسم اتجاه المنشأة ككل لسنوات قادمة. نقدّم الاثنتين بترابط.",
        },
        {
          q: "هل تساعدون في تنفيذ الاستراتيجية وليس فقط إعدادها؟",
          a: "نعم، نترجم الاستراتيجية إلى مبادرات تنفيذية ومؤشرات أداء، وندعم متابعة التحقّق بدل تركها حبراً على ورق.",
        },
        {
          q: "هل تخدمون قطاعات محدّدة؟",
          a: "نخدم قطاعات متعددة، ونكيّف منهجيتنا التحليلية وفق طبيعة كل قطاع وتحدياته.",
        },
      ],
    },
    en: {
      title: "Strategic Solutions & Consulting",
      kicker: "STRATEGIC SOLUTIONS",
      tagline: "Precise strategic plans and feasibility studies",
      hero: "We chart a clear road map for your firm, built on rigorous market analysis and feasibility studies that hold up against the numbers.",
      overview:
        "Major decisions need a foundation of data, not intuition. We provide strategic consulting that begins with understanding the market and competitors and ends with an executable plan with clear indicators. Whether you are planning an expansion, entering a new market, or restructuring, we provide the study, analysis, and road map that guide your investment.",
      problem: {
        title: "The Challenge",
        body: "Pivotal decisions are made on impression rather than analysis, wasting resources on ill-considered directions.",
        points: [
          "No clear long-term strategic vision.",
          "Expansion or investment decisions without a reliable feasibility study.",
          "Weak understanding of the market, competitors, and the size of the opportunity.",
          "Organizational structures that do not keep pace with the firm's growth and goals.",
        ],
      },
      solution: {
        title: "Our Solution",
        body: "We run an in-depth market and competitor analysis, prepare economic feasibility studies, and craft a five-to-ten-year strategic plan with KPIs and execution initiatives, plus restructuring advisory when needed.",
      },
      process: [
        { no: "01", title: "Diagnosis", text: "Analyze the firm's current state, internal environment, and competitive capabilities." },
        { no: "02", title: "Market Analysis", text: "Study the market, competitors, opportunity size, and sector trends." },
        { no: "03", title: "Strategy Formulation", text: "Build the goals, initiatives, road map, and performance indicators." },
        { no: "04", title: "Enablement & Tracking", text: "Translate the strategy into execution plans and track the validation indicators." },
      ],
      deliverables: [
        "A complete economic feasibility study when needed.",
        "A market and competitor analysis documented with figures.",
        "A strategic plan (5–10 years) with indicators and initiatives.",
        "Organizational restructuring recommendations when needed.",
      ],
      faq: [
        {
          q: "What is the difference between a feasibility study and a strategic plan?",
          a: "A feasibility study answers whether a specific idea or project is viable, while a strategic plan charts the direction of the whole firm for the coming years. We deliver both, linked together.",
        },
        {
          q: "Do you help execute the strategy and not just prepare it?",
          a: "Yes. We translate the strategy into execution initiatives and KPIs and support tracking the results rather than leaving it as ink on paper.",
        },
        {
          q: "Do you serve specific sectors?",
          a: "We serve multiple sectors and adapt our analytical methodology to the nature and challenges of each.",
        },
      ],
    },
  },

  /* ------------------------------ Digital ------------------------------ */
  {
    slug: "digital",
    icon: "digital",
    ar: {
      title: "التحول الرقمي والتسويق",
      kicker: "DIGITAL & MARKETING",
      tagline: "أتمتة العمليات وبناء حضور رقمي موثوق",
      hero: "نربط أقسامكم بأنظمة تخطيط موارد حديثة ونبني لكم حضوراً رقمياً يعزّز المصداقية ويجذب العملاء.",
      overview:
        "التحول الرقمي ليس ترفاً بل ضرورة تنافسية. نساعدكم على أتمتة عملياتكم وتوحيدها على أنظمة تخطيط الموارد (ERP)، وبناء حضور رقمي احترافي عبر إدارة السمعة والمحتوى والإعلان الموجّه. نمزج الجانب التشغيلي (الأنظمة) بالجانب التسويقي (الحضور والسمعة) لتحصلوا على أثر متكامل.",
      problem: {
        title: "التحدّي",
        body: "تعمل كثير من المنشآت بأنظمة منفصلة وجداول يدوية، وبحضور رقمي ضعيف لا يعكس قيمتها الحقيقية في السوق.",
        points: [
          "أنظمة منفصلة وبيانات متضاربة بين الأقسام.",
          "إغلاق مالي بطيء وغياب تقارير لحظية للإدارة.",
          "حضور رقمي ضعيف وسمعة غير مُدارة.",
          "إنفاق تسويقي غير موجّه نحو العملاء الصحيحين.",
        ],
      },
      solution: {
        title: "الحل الذي نقدّمه",
        body: "نختار ونطبّق نظام تخطيط موارد مناسب (Odoo · Oracle · Bitrix24)، ونوحّد العمليات ونبني لوحات أداء لحظية. وعلى الجانب التسويقي، ندير السمعة الرقمية ومنصّات التواصل والإعلان الموجّه للأعمال (B2B).",
      },
      process: [
        { no: "01", title: "تقييم الجاهزية", text: "تحليل العمليات والأنظمة الحالية وتحديد فرص الأتمتة والتحسين." },
        { no: "02", title: "اختيار الحل", text: "المفاضلة بين أنظمة ERP واختيار الأنسب لحجم المنشأة وميزانيتها." },
        { no: "03", title: "التطبيق والربط", text: "تهيئة الوحدات وترحيل البيانات وربط الأقسام وبناء لوحات الأداء." },
        { no: "04", title: "الحضور الرقمي", text: "إدارة السمعة والمحتوى والإعلان الموجّه وقياس الأثر التسويقي." },
      ],
      deliverables: [
        "نظام ERP مطبّق وموحّد للعمليات الأساسية.",
        "لوحات أداء لحظية للإدارة العليا.",
        "خطة حضور رقمي وإدارة سمعة فعّالة.",
        "حملات إعلانية موجّهة (B2B) بمؤشرات قابلة للقياس.",
      ],
      faq: [
        {
          q: "أي أنظمة ERP تطبّقون؟",
          a: "نعمل مع حلول رائدة مثل Odoo وOracle وBitrix24، ونختار الأنسب وفق حجم منشأتكم وطبيعة عملياتها وميزانيتها.",
        },
        {
          q: "هل تشمل الخدمة ترحيل البيانات من أنظمتنا القديمة؟",
          a: "نعم، نتولّى ترحيل البيانات التاريخية وتنظيفها وضبط الأرصدة الافتتاحية لضمان انتقال سلس.",
        },
        {
          q: "هل تديرون التسويق الرقمي بشكل مستمر؟",
          a: "نقدّم الإعداد والإطلاق، كما نوفّر إدارة مستمرة للسمعة والمحتوى والحملات ضمن باقات شهرية مرنة.",
        },
      ],
    },
    en: {
      title: "Digital Transformation & Marketing",
      kicker: "DIGITAL & MARKETING",
      tagline: "Automating operations and building a credible digital presence",
      hero: "We connect your departments to modern ERP systems and build you a digital presence that boosts credibility and attracts customers.",
      overview:
        "Digital transformation is not a luxury but a competitive necessity. We help you automate and unify your operations on ERP systems, and build a professional digital presence through reputation management, content, and targeted advertising. We blend the operational side (systems) with the marketing side (presence and reputation) so you get an integrated impact.",
      problem: {
        title: "The Challenge",
        body: "Many firms run on separate systems and manual spreadsheets, with a weak digital presence that does not reflect their true value in the market.",
        points: [
          "Separate systems and conflicting data between departments.",
          "A slow financial close and no real-time reporting for management.",
          "A weak digital presence and an unmanaged reputation.",
          "Marketing spend not directed at the right customers.",
        ],
      },
      solution: {
        title: "Our Solution",
        body: "We select and deploy a suitable ERP system (Odoo · Oracle · Bitrix24), unify operations, and build real-time dashboards. On the marketing side, we manage digital reputation, social platforms, and targeted business-to-business (B2B) advertising.",
      },
      process: [
        { no: "01", title: "Readiness Assessment", text: "Analyze current processes and systems and identify automation and improvement opportunities." },
        { no: "02", title: "Solution Selection", text: "Compare ERP systems and select the best fit for the firm's size and budget." },
        { no: "03", title: "Implementation & Integration", text: "Configure modules, migrate data, connect departments, and build dashboards." },
        { no: "04", title: "Digital Presence", text: "Manage reputation, content, and targeted advertising and measure the marketing impact." },
      ],
      deliverables: [
        "A deployed ERP system unifying core operations.",
        "Real-time dashboards for senior management.",
        "An effective digital-presence and reputation-management plan.",
        "Targeted B2B advertising campaigns with measurable indicators.",
      ],
      faq: [
        {
          q: "Which ERP systems do you deploy?",
          a: "We work with leading solutions such as Odoo, Oracle, and Bitrix24, and select the best fit for your firm's size, operations, and budget.",
        },
        {
          q: "Does the service include migrating data from our old systems?",
          a: "Yes. We handle migrating and cleansing historical data and setting opening balances for a smooth transition.",
        },
        {
          q: "Do you manage digital marketing on an ongoing basis?",
          a: "We provide setup and launch, and also offer ongoing management of reputation, content, and campaigns within flexible monthly packages.",
        },
      ],
    },
  },
];

export const serviceSlugs = serviceDetails.map((s) => s.slug);

export function getServiceDetail(slug: string): ServiceDetail | undefined {
  return serviceDetails.find((s) => s.slug === slug);
}
