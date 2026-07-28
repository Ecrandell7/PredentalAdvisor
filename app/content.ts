export type ApplicantStage =
  | "exploring"
  | "early-college"
  | "dat-prep"
  | "applying"
  | "interviewing";

export type GuideSection = {
  id: string;
  title: string;
  summary: string;
  bullets: string[];
  note?: string;
};

export type GuideSource = {
  label: string;
  url: string;
};

export type GuideData = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  readingTime: string;
  stage: ApplicantStage;
  quickAnswer: string;
  actions: string[];
  sections: GuideSection[];
  sources?: GuideSource[];
  nextSlug?: string;
};

export const stageOptions: Array<{
  id: ApplicantStage;
  label: string;
  shortLabel: string;
  title: string;
  description: string;
  nextSlug: string;
  nextLabel: string;
}> = [
  {
    id: "exploring",
    label: "Exploring dentistry",
    shortLabel: "Exploring",
    title: "Decide with real exposure, not assumptions.",
    description:
      "Learn what dentists actually do, shadow thoughtfully, and test whether the work fits your values before building an application plan.",
    nextSlug: "start-here",
    nextLabel: "Start with the essentials",
  },
  {
    id: "early-college",
    label: "Building my foundation",
    shortLabel: "Early college",
    title: "Protect the foundation while your schedule is flexible.",
    description:
      "Sequence prerequisites, build steady study habits, and begin experiences early enough that they can become meaningful.",
    nextSlug: "roadmap",
    nextLabel: "Map the full journey",
  },
  {
    id: "dat-prep",
    label: "Preparing for the DAT",
    shortLabel: "DAT prep",
    title: "Turn content knowledge into a testing plan.",
    description:
      "Choose a realistic date, understand the current score scale, and protect enough time for focused review and full-length practice.",
    nextSlug: "dat-strategy",
    nextLabel: "Build a DAT strategy",
  },
  {
    id: "applying",
    label: "Preparing to apply",
    shortLabel: "Applying",
    title: "Move from preparation to organized execution.",
    description:
      "Coordinate AADSAS, writing, letters, school research, and costs before the pressure of submission season arrives.",
    nextSlug: "aadsas-guide",
    nextLabel: "Open the AADSAS guide",
  },
  {
    id: "interviewing",
    label: "Preparing for interviews",
    shortLabel: "Interviewing",
    title: "Practice sound judgment, specific answers, and professional presence.",
    description:
      "Know your application, rehearse flexible answer frameworks, and prepare for traditional, MMI, and virtual formats.",
    nextSlug: "interviews",
    nextLabel: "Prepare for interviews",
  },
];

export const journeyMilestones = [
  { id: "fit", label: "Explore whether dentistry fits", slug: "start-here" },
  { id: "timeline", label: "Build an application timeline", slug: "roadmap" },
  { id: "experiences", label: "Develop meaningful experiences", slug: "experiences-guide" },
  { id: "dat", label: "Create a DAT plan", slug: "dat-strategy" },
  { id: "story", label: "Shape your application story", slug: "personal-statement-guide" },
  { id: "schools", label: "Research and shortlist schools", slug: "school-list-builder" },
  { id: "costs", label: "Estimate application costs", slug: "application-costs" },
  { id: "interviews", label: "Prepare to interview", slug: "interviews" },
];

const officialSources: GuideSource[] = [
  {
    label: "ADEA AADSAS",
    url: "https://www.adea.org/godental/Apply/apply-to-adea-aadsas",
  },
  {
    label: "ADA Dental Admission Test",
    url: "https://www.ada.org/education/testing/exams/dental-admission-test-dat",
  },
];

export const guides: GuideData[] = [
  {
    slug: "start-here",
    title: "Start Here",
    eyebrow: "Your first clear step",
    description:
      "A grounded introduction to the profession, the academic path, and the experiences that help you make an informed decision.",
    readingTime: "8 min",
    stage: "exploring",
    quickAnswer:
      "Begin by learning what daily dental work is actually like. Pair firsthand exposure with an honest look at the academic, financial, and interpersonal demands before committing to an application timeline.",
    actions: [
      "Arrange a conversation or shadowing experience with a practicing dentist.",
      "Review prerequisite patterns at several schools you might realistically consider.",
      "Write down what attracts you to patient care, precision work, and long-term relationships.",
    ],
    sections: [
      {
        id: "fit",
        title: "Is dentistry the right path?",
        summary:
          "Dentistry blends biomedical science, detailed hand skills, communication, business realities, and long-term patient care.",
        bullets: [
          "Look beyond income or family expectations and identify what genuinely draws you to the work.",
          "Consider whether you enjoy focused, precise work and repeated interaction with patients who may be anxious.",
          "Treat shadowing as investigation: notice workflow, team dynamics, physical demands, and difficult moments.",
        ],
      },
      {
        id: "daily-work",
        title: "What dentists actually do",
        summary:
          "The profession extends well beyond procedures. Dentists diagnose, educate, coordinate teams, manage risk, and make judgment calls throughout the day.",
        bullets: [
          "Clinical care includes prevention, restorative work, treatment planning, pain management, and referrals.",
          "Communication and trust-building matter because many patients arrive with fear, cost concerns, or complex health histories.",
          "Practice settings vary widely: private practice, community clinics, hospitals, academia, military service, research, and public health.",
        ],
      },
      {
        id: "academics",
        title: "Academic readiness",
        summary:
          "Most programs expect a strong science foundation and evidence that you can manage demanding coursework consistently.",
        bullets: [
          "Common prerequisites include biology, general chemistry, organic chemistry, physics, and English, but requirements differ by school.",
          "Protect comprehension and study habits rather than treating prerequisites as boxes to check.",
          "If your record has weaknesses, focus on a sustained upward pattern instead of a single quick fix.",
        ],
      },
      {
        id: "exposure",
        title: "Shadowing, service, and experience",
        summary:
          "Experiences should help you understand the profession and demonstrate a pattern of service, responsibility, and reflection.",
        bullets: [
          "Seek exposure to more than one practice type when possible.",
          "Choose service you can sustain and discuss with specificity rather than collecting disconnected hours.",
          "Keep a private reflection log with observations, questions, and moments that changed your understanding.",
        ],
      },
      {
        id: "dexterity",
        title: "Manual dexterity",
        summary:
          "Fine motor control is part of clinical dentistry, but it can be developed through deliberate, hands-on practice.",
        bullets: [
          "Examples include drawing, sculpture, sewing, instrument performance, model building, laboratory work, and crafts.",
          "Be ready to explain what the activity taught you about precision, patience, and improvement.",
        ],
      },
      {
        id: "myths",
        title: "Common myths",
        summary:
          "Strong metrics matter, but no single number or experience guarantees an offer.",
        bullets: [
          "A high GPA does not replace reflection, dental exposure, communication, or fit.",
          "The DAT is one standardized comparison point, not the whole application.",
          "Meeting a minimum is different from presenting a competitive, coherent application.",
          "Application preparation begins well before fall; AADSAS cycles generally open in late spring.",
        ],
      },
    ],
    sources: officialSources,
    nextSlug: "roadmap",
  },
  {
    slug: "roadmap",
    title: "Dental School Roadmap",
    eyebrow: "See the complete process",
    description:
      "A stage-by-stage map from early exploration through application and interviews, with readiness checks along the way.",
    readingTime: "9 min",
    stage: "early-college",
    quickAnswer:
      "Work backward from your intended application cycle. Build prerequisites, experiences, DAT preparation, letters, and writing on separate but coordinated timelines.",
    actions: [
      "Choose a tentative application year and work backward.",
      "Map prerequisite completion before your intended DAT window.",
      "Identify the two weakest areas in your current profile and give them sustained time.",
    ],
    sections: [
      {
        id: "explore",
        title: "Explore and verify fit",
        summary:
          "Use early exposure to understand the profession before the application itself becomes your focus.",
        bullets: [
          "Shadow across settings and speak with dental students or dentists about both satisfying and difficult parts of the work.",
          "Begin service and involvement based on genuine interest, not a predicted checklist.",
        ],
      },
      {
        id: "foundation",
        title: "Build the academic foundation",
        summary:
          "Sequence science courses carefully and address study habits before upper-level work and DAT preparation overlap.",
        bullets: [
          "Track both overall and science performance.",
          "Build relationships with faculty through consistent engagement, not a last-minute letter request.",
          "Review school-specific prerequisites before assuming a universal course list.",
        ],
      },
      {
        id: "prepare",
        title: "Prepare for the DAT and application",
        summary:
          "The most crowded period combines testing, writing, letters, school research, and ongoing coursework or employment.",
        bullets: [
          "Avoid scheduling the DAT before completing the subjects it covers.",
          "Draft activity descriptions and personal-statement material before the application opens.",
          "Create a realistic application budget before choosing how broadly to apply.",
        ],
      },
      {
        id: "apply",
        title: "Submit with quality and control",
        summary:
          "Early can help in a rolling process, but complete and accurate is more important than racing an unfinished application.",
        bullets: [
          "Request transcripts and letters early enough to avoid preventable delays.",
          "Proof every entry and preserve a copy of what you submit.",
          "Return supplemental applications thoughtfully and track school-specific requirements.",
        ],
      },
      {
        id: "readiness",
        title: "When to apply—and when to wait",
        summary:
          "Waiting can be strategic when a core part of the application is not ready.",
        bullets: [
          "Green flags include sustained academic readiness, informed dental exposure, strong letters, a coherent motivation, and a funded application plan.",
          "Reasons to wait can include an unresolved academic pattern, rushed testing, thin exposure, unclear motivation, or an unaffordable school list.",
          "No school is a true safety; readiness is about presenting your strongest realistic application, not guaranteeing an outcome.",
        ],
      },
    ],
    sources: officialSources,
    nextSlug: "experiences-guide",
  },
  {
    slug: "experiences-guide",
    title: "Experiences Guide",
    eyebrow: "Depth over box-checking",
    description:
      "Build meaningful shadowing, service, work, research, leadership, and manual-dexterity experiences—and learn how to reflect on them.",
    readingTime: "11 min",
    stage: "early-college",
    quickAnswer:
      "Choose experiences that help you understand patients, dentistry, responsibility, and service. Consistency and thoughtful reflection are usually more useful than a long list of brief activities.",
    actions: [
      "Choose one dental exposure and one community commitment you can sustain.",
      "Keep brief reflection notes after meaningful moments.",
      "Ask what changed in your skills, assumptions, or goals—not only how many hours you logged.",
    ],
    sections: [
      {
        id: "shadowing",
        title: "Dental shadowing",
        summary:
          "Shadowing helps you test your assumptions and understand clinical workflow, decision-making, and patient communication.",
        bullets: [
          "Observe general dentistry before narrowing your view to specialties.",
          "Ask questions at appropriate times and respect privacy, infection control, and office workflow.",
          "Notice why treatment is recommended, how options are explained, and how the team manages anxious patients.",
        ],
      },
      {
        id: "service",
        title: "Volunteering and service",
        summary:
          "Service is strongest when it reflects dependable involvement and real attention to the community rather than a required total.",
        bullets: [
          "Non-dental service can be highly meaningful when it shows empathy, reliability, and awareness of barriers.",
          "Be able to describe what the community needed and how you responded.",
        ],
      },
      {
        id: "work",
        title: "Employment",
        summary:
          "Paid work can demonstrate maturity, time management, teamwork, and accountability.",
        bullets: [
          "Do not discount nonclinical jobs; explain the transferable skills and responsibilities clearly.",
          "Dental assisting or office work can add depth, but it does not replace reflection or broader service.",
        ],
      },
      {
        id: "research",
        title: "Research",
        summary:
          "Research can show curiosity, patience, analytical thinking, and comfort with uncertainty.",
        bullets: [
          "Understand the question, your role, the methods, and what the team learned.",
          "Publication is not the only useful outcome; intellectual ownership and persistence matter.",
        ],
      },
      {
        id: "leadership",
        title: "Leadership",
        summary:
          "Leadership is influence and responsibility, not simply holding a title.",
        bullets: [
          "Strong examples involve improving a process, resolving conflict, supporting others, or taking responsibility for an outcome.",
          "Describe what changed because of your contribution and what you would do differently.",
        ],
      },
      {
        id: "traits",
        title: "Dexterity and distinctive experience",
        summary:
          "Manual skills, military service, creative work, athletics, caregiving, and other long-term commitments can add important context.",
        bullets: [
          "Connect the experience to specific skills without forcing every activity into a dentistry narrative.",
          "Show how the experience shaped your judgment, discipline, perspective, or ability to work with people.",
        ],
      },
    ],
    sources: officialSources,
    nextSlug: "dat-strategy",
  },
  {
    slug: "dat-strategy",
    title: "DAT Strategy",
    eyebrow: "Plan the test in context",
    description:
      "Understand timing, the current score scale, test sections, costs, and retake rules before committing to a study schedule.",
    readingTime: "10 min",
    stage: "dat-prep",
    quickAnswer:
      "Take the DAT after the core sciences it covers and early enough that a retake would not derail your cycle. Build a schedule around diagnostic results, targeted review, and realistic full-length practice.",
    actions: [
      "Read the current ADA Candidate Guide before scheduling.",
      "Take a diagnostic and identify content versus pacing problems.",
      "Select a date that protects focused study time and application timing.",
    ],
    sections: [
      {
        id: "role",
        title: "The DAT in your application",
        summary:
          "The DAT provides a standardized point of comparison alongside your academic record, experiences, writing, and school fit.",
        bullets: [
          "A score should be interpreted with the rest of the application rather than as a guarantee.",
          "Individual programs may weigh scores and subsections differently.",
        ],
      },
      {
        id: "sections",
        title: "Scored sections",
        summary:
          "The exam includes Survey of the Natural Sciences, Perceptual Ability, Reading Comprehension, and Quantitative Reasoning.",
        bullets: [
          "Use the current ADA specifications rather than an old prep outline.",
          "Practice under timed conditions only after building enough content familiarity to learn from the result.",
        ],
      },
      {
        id: "scale",
        title: "Current score scale",
        summary:
          "DAT reporting changed on March 1, 2025, from the legacy 1–30 scale to a 200–600 scale in 10-point increments.",
        bullets: [
          "Use the official concordance material when comparing older discussions or school statistics.",
          "Do not translate scores informally when an official table is available.",
        ],
      },
      {
        id: "timing",
        title: "Timing the exam",
        summary:
          "Current ADA guidance favors testing after covered subjects—especially organic chemistry—and well before the admission cycle.",
        bullets: [
          "Apply and schedule roughly 60–90 days before the intended date when possible.",
          "Account for course load, work, travel, and the time required to review full-length exams.",
        ],
      },
      {
        id: "retakes",
        title: "Retesting rules",
        summary:
          "The verified 2026 seed lists a 60-day waiting period and a maximum of four administrations in a rolling 12-month period.",
        bullets: [
          "After three or more attempts, additional permission and proof of a recent application may be required.",
          "Retake only with a specific diagnosis and a materially different preparation plan.",
          "Verify current rules in the Candidate Guide before acting.",
        ],
      },
      {
        id: "cost",
        title: "Costs to plan for",
        summary:
          "The verified 2026 exam fee is $580; rescheduling, added score reports, preparation materials, and travel can add to the total.",
        bullets: [
          "Schools selected at application are included for score reporting under the current seed guidance.",
          "A limited fee-waiver program may reduce the exam fee for eligible candidates.",
        ],
      },
    ],
    sources: officialSources,
    nextSlug: "whole-person-review",
  },
  {
    slug: "whole-person-review",
    title: "Whole-Person Review",
    eyebrow: "See the complete application",
    description:
      "Understand how academics, experiences, character, communication, and mission fit work together.",
    readingTime: "9 min",
    stage: "applying",
    quickAnswer:
      "Admissions decisions are not made from one metric. A credible application connects readiness, informed motivation, service, judgment, and school fit into a coherent whole.",
    actions: [
      "Audit your application across academic, experiential, and personal dimensions.",
      "Identify evidence for the qualities you claim.",
      "Research each school’s mission before deciding it belongs on your list.",
    ],
    sections: [
      {
        id: "overview",
        title: "What whole-person review means",
        summary:
          "Metrics can indicate preparation, while experiences and narrative help explain how you developed and what you may contribute.",
        bullets: [
          "Academic readiness, DAT performance, and course rigor remain important.",
          "Service, dental exposure, leadership, employment, research, and life context add depth.",
          "Letters and interviews provide outside evidence of reliability, communication, and character.",
        ],
      },
      {
        id: "academics",
        title: "Academic readiness",
        summary:
          "Committees can consider level, trend, context, and consistency—not only a single cumulative number.",
        bullets: [
          "An upward trend can support a readiness argument when it is sustained.",
          "A strong DAT can add evidence but does not erase every academic concern.",
          "Explain disruptions honestly and concisely when the application provides appropriate context.",
        ],
      },
      {
        id: "nonacademic",
        title: "Experiences and qualities",
        summary:
          "Experiences are most persuasive when they demonstrate decisions, reflection, and growth.",
        bullets: [
          "Show empathy, ethical judgment, teamwork, resilience, curiosity, and accountability through examples.",
          "Avoid listing adjectives without evidence.",
          "Manual dexterity is one part of readiness, not a substitute for patient-centered motivation.",
        ],
      },
      {
        id: "mission",
        title: "Mission fit",
        summary:
          "Schools may emphasize community health, rural care, research, public service, academic leadership, or other priorities.",
        bullets: [
          "Compare stated priorities with your actual record rather than inventing alignment for an essay.",
          "Use school-specific programs as evidence only when you understand what they do.",
          "Fit goes both ways: location, cost, curriculum, and support should also work for you.",
        ],
      },
      {
        id: "coherence",
        title: "Put it together",
        summary:
          "Your activities, statement, school list, letters, and interview answers should describe the same person from different angles.",
        bullets: [
          "Resolve contradictions before submission.",
          "Let each section add new evidence instead of repeating the same story.",
          "No whole-person framework can guarantee acceptance.",
        ],
      },
    ],
    sources: officialSources,
    nextSlug: "personal-statement-guide",
  },
  {
    slug: "personal-statement-guide",
    title: "Personal Statement Guide",
    eyebrow: "Build a specific, honest story",
    description:
      "Choose meaningful evidence, answer why dentistry, and revise toward specificity rather than drama.",
    readingTime: "10 min",
    stage: "applying",
    quickAnswer:
      "A strong statement uses specific experiences to explain how your understanding of dentistry developed and why the profession fits your values, skills, and goals.",
    actions: [
      "List three moments that changed your understanding of dentistry or patient care.",
      "Write the lesson from each moment before drafting narrative detail.",
      "Ask whether every paragraph advances the answer to why dentistry.",
    ],
    sections: [
      {
        id: "story",
        title: "Find your story",
        summary:
          "The best topic is not necessarily the most dramatic; it is the one that reveals development, reflection, and a credible connection to dentistry.",
        bullets: [
          "Favor moments with choices, observations, or change over a résumé summary.",
          "Use enough detail to make the experience concrete, then spend more space interpreting it.",
          "Protect patient privacy and avoid identifying information.",
        ],
      },
      {
        id: "why",
        title: "Answer why dentistry",
        summary:
          "Move beyond generic interest in science, helping people, or working with your hands.",
        bullets: [
          "Explain what is distinctive about dental care and the kind of responsibility it requires.",
          "Connect motivation to informed exposure rather than an abstract ideal.",
          "Avoid portraying dentistry as a backup or comparing it dismissively with other professions.",
        ],
      },
      {
        id: "structure",
        title: "Build depth and structure",
        summary:
          "A clear narrative usually moves from experience to reflection to a more informed commitment.",
        bullets: [
          "Open with substance, not a forced quotation or cinematic scene.",
          "Use transitions to show development across experiences.",
          "End with forward direction rather than repeating the introduction.",
        ],
      },
      {
        id: "avoid",
        title: "What to avoid",
        summary:
          "Common weak patterns include résumé repetition, unsupported claims, exaggerated hardship, and generic praise of the profession.",
        bullets: [
          "Do not claim certainty you could not realistically have before meaningful exposure.",
          "Do not make income, prestige, or lifestyle the central motivation.",
          "Do not let editors replace your voice with polished but impersonal language.",
        ],
      },
      {
        id: "edit",
        title: "Revise in passes",
        summary:
          "Separate structural editing from sentence-level polishing.",
        bullets: [
          "First test the argument and order; then test paragraph purpose; then refine language.",
          "Read aloud for rhythm, vagueness, and sentences you would never naturally say.",
          "Ask reviewers what they learned about you before asking whether they liked the essay.",
        ],
      },
    ],
    sources: officialSources,
    nextSlug: "aadsas-guide",
  },
  {
    slug: "aadsas-guide",
    title: "AADSAS Guide",
    eyebrow: "Organize the application cycle",
    description:
      "Use the verified 2026–27 dates, fees, academic-update windows, and submission guidance as a planning reference.",
    readingTime: "8 min",
    stage: "applying",
    quickAnswer:
      "Prepare your materials before submission opens, submit a complete and accurate application during the summer when possible, and track school-specific requirements separately from AADSAS.",
    actions: [
      "Create one calendar for official cycle dates and school-specific deadlines.",
      "Request letters and transcripts before they become the pacing constraint.",
      "Budget the primary application before finalizing your school list.",
    ],
    sections: [
      {
        id: "dates",
        title: "Verified 2026–27 cycle dates",
        summary:
          "The seed lists May 12, 2026 as opening day and June 2, 2026 as the first submission date.",
        bullets: [
          "First academic update window: August 13–September 29, 2026.",
          "Second academic update window: December 1, 2026–February 5, 2027.",
          "Cycle close: February 5, 2027; final official-document summary deadline: February 11, 2027.",
          "Verify dates directly before acting because cycle details can change.",
        ],
      },
      {
        id: "fees",
        title: "Application fees",
        summary:
          "The verified seed lists $264 for the first school and $115 for each additional school.",
        bullets: [
          "Two schools: $379; five schools: $724; ten schools: $1,299.",
          "Supplemental fees are separate and vary by school.",
          "Use the cost planner before expanding the list.",
        ],
      },
      {
        id: "fap",
        title: "Fee Assistance Program",
        summary:
          "For the seeded cycle, the FAP window was April 15–May 15, 2026 and coverage applied to three dental-school applications.",
        bullets: [
          "The seed lists a $494 waiver value.",
          "Covered applications may need to be submitted together to use the full benefit.",
          "Confirm eligibility, timing, and current terms on the official FAP site.",
        ],
      },
      {
        id: "updates",
        title: "Academic updates",
        summary:
          "Academic-update windows let applicants report eligible coursework after initial submission.",
        bullets: [
          "Plan transcript timing around the official window rather than assuming updates are continuous.",
          "Follow AADSAS instructions for verification and do not treat an update as a substitute for accurate initial entry.",
        ],
      },
      {
        id: "early",
        title: "Applying early",
        summary:
          "Summer submission can be strategically useful, especially in rolling processes, but incomplete or error-filled work is not improved by speed.",
        bullets: [
          "Prepare writing and activity details before opening day.",
          "Allow time for processing, which the source guidance notes can take several weeks.",
          "Track supplementals and required responses after the primary application is submitted.",
        ],
      },
    ],
    sources: officialSources,
    nextSlug: "application-costs",
  },
  {
    slug: "mistakes-to-avoid",
    title: "Mistakes to Avoid",
    eyebrow: "Protect the work you have done",
    description:
      "Recognize the planning, writing, school-list, DAT, AADSAS, interview, and professionalism mistakes that create avoidable risk.",
    readingTime: "9 min",
    stage: "applying",
    quickAnswer:
      "Most preventable problems come from rushing, weak fit research, generic reflection, poor tracking, or relying on one metric to carry the application.",
    actions: [
      "Audit deadlines and requirements in one tracker.",
      "Remove any school you would not genuinely attend.",
      "Review every claim in your writing for specific evidence.",
    ],
    sections: [
      {
        id: "timing",
        title: "Applying before you are ready",
        summary:
          "Early timing cannot compensate for an unresolved academic concern, rushed DAT, thin exposure, or unfinished writing.",
        bullets: [
          "Use a readiness decision, not peer pressure, to choose the cycle.",
          "Build buffer for transcripts, letters, verification, and supplementals.",
        ],
      },
      {
        id: "school-list",
        title: "Building a weak school list",
        summary:
          "Prestige-only, geography-only, or reach-only lists ignore mission, residency, cost, and realistic fit.",
        bullets: [
          "Research in-state preference and school mission.",
          "Estimate total application cost before adding schools.",
          "Do not apply anywhere you would refuse to attend.",
        ],
      },
      {
        id: "writing",
        title: "Generic essays and descriptions",
        summary:
          "Broad claims about helping people or loving science reveal little without specific experience and reflection.",
        bullets: [
          "Use concrete decisions, observations, and lessons.",
          "Avoid repeating the same story across every section.",
          "Proofread names, programs, and school-specific references.",
        ],
      },
      {
        id: "letters",
        title: "Poor recommendation planning",
        summary:
          "A famous or senior writer is not automatically stronger than someone who knows your work well.",
        bullets: [
          "Confirm each school’s letter requirements.",
          "Ask early and provide useful context, deadlines, and submission instructions.",
          "Choose writers who can provide specific evidence.",
        ],
      },
      {
        id: "dat-aadsas",
        title: "DAT and AADSAS errors",
        summary:
          "Common risks include testing too early, misreading the current score scale, inaccurate course entry, and ignoring processing time.",
        bullets: [
          "Use current official guides rather than old forum summaries.",
          "Preserve copies of submissions and confirmations.",
          "Do not submit unreviewed entries simply to be early.",
        ],
      },
      {
        id: "interview",
        title: "Interview and professionalism errors",
        summary:
          "Over-rehearsed scripts, shallow school research, lateness, casual communication, and dismissive behavior can undermine credibility.",
        bullets: [
          "Practice frameworks and examples, not memorized speeches.",
          "Treat every interaction as professional.",
          "Prepare ethical reasoning by explaining tradeoffs rather than guessing a preferred phrase.",
        ],
      },
    ],
    sources: officialSources,
    nextSlug: "interviews",
  },
  {
    slug: "interviews",
    title: "Dental School Interviews",
    eyebrow: "Answer with substance",
    description:
      "Prepare for traditional, panel, MMI, open-file, closed-file, and virtual interviews without sounding scripted.",
    readingTime: "10 min",
    stage: "interviewing",
    quickAnswer:
      "Know your application, research the school, prepare flexible examples, and practice explaining your reasoning aloud. The goal is familiarity and presence—not memorization.",
    actions: [
      "Review every part of your submitted application.",
      "Prepare six flexible examples covering teamwork, conflict, service, resilience, ethics, and growth.",
      "Practice aloud with follow-up questions and time limits.",
    ],
    sections: [
      {
        id: "purpose",
        title: "What the interview evaluates",
        summary:
          "An invitation means the school sees potential on paper; the conversation adds evidence about communication, judgment, motivation, and fit.",
        bullets: [
          "Be ready to explain why dentistry and why that program.",
          "Expect questions about inconsistencies, decisions, and lessons in your record.",
          "Professional warmth is more credible than a rehearsed performance.",
        ],
      },
      {
        id: "formats",
        title: "Common formats",
        summary:
          "Schools may use one-on-one or panel conversations, multiple mini interviews, group exercises, or asynchronous video responses.",
        bullets: [
          "Traditional interviews often explore your experiences and goals in depth.",
          "MMIs emphasize structured reasoning, communication, and adaptability across short stations.",
          "Group formats may evaluate listening, collaboration, and how you make space for others.",
        ],
      },
      {
        id: "file",
        title: "Open-file and closed-file interviews",
        summary:
          "An interviewer may know your entire application, selected information, or very little beyond your name.",
        bullets: [
          "In open-file settings, be prepared for detailed follow-up on any entry.",
          "In closed-file settings, provide enough context without reciting your résumé.",
        ],
      },
      {
        id: "prepare",
        title: "A practical preparation system",
        summary:
          "Prepare content, delivery, and logistics as separate workstreams.",
        bullets: [
          "Content: application review, school research, examples, and questions for the program.",
          "Delivery: concise structure, natural pacing, listening, and follow-up handling.",
          "Logistics: route or connection, time zone, attire, technology, materials, and contact details.",
        ],
      },
      {
        id: "questions",
        title: "Recurring question families",
        summary:
          "Questions often center on motivation, fit, experiences, strengths, setbacks, teamwork, ethics, and current issues.",
        bullets: [
          "Answer with a clear point, specific example, reflection, and relevance.",
          "For ethical scenarios, identify stakeholders, missing information, competing duties, and a defensible next step.",
          "Never invent knowledge; explain how you would clarify uncertainty.",
        ],
      },
      {
        id: "natural",
        title: "Prepare without sounding scripted",
        summary:
          "Memorize facts and examples, not exact sentences.",
        bullets: [
          "Practice multiple phrasings of the same idea.",
          "Pause before answering rather than filling silence.",
          "Record practice to identify pacing and filler words, not to manufacture a persona.",
        ],
      },
    ],
    sources: officialSources,
    nextSlug: "dress-and-professionalism",
  },
  {
    slug: "dress-and-professionalism",
    title: "Dress & Professionalism",
    eyebrow: "Make the details quiet and reliable",
    description:
      "Prepare attire, grooming, etiquette, arrival, follow-up, and virtual-interview logistics so they support—not distract from—your candidacy.",
    readingTime: "8 min",
    stage: "interviewing",
    quickAnswer:
      "Choose conservative business-professional presentation, test every logistical detail, and treat everyone you encounter with consistent respect.",
    actions: [
      "Try on the complete outfit early enough to fix fit or comfort problems.",
      "Prepare travel or virtual technology with a backup plan.",
      "Practice introductions, names, and concise thank-you communication.",
    ],
    sections: [
      {
        id: "attire",
        title: "Professional attire",
        summary:
          "A well-fitted suit or equivalent business-professional outfit in a restrained palette is the safest default unless a school says otherwise.",
        bullets: [
          "Prioritize fit, comfort, and neat condition over brand or price.",
          "Keep shoes professional and comfortable enough for tours or extended standing.",
          "Carry only what you need in a simple, organized bag or portfolio.",
        ],
      },
      {
        id: "details",
        title: "Accessories and grooming",
        summary:
          "Keep details intentional and minimally distracting.",
        bullets: [
          "Choose understated accessories and avoid strong fragrance.",
          "Hair, facial hair, nails, and clothing should be clean and well maintained.",
          "Prepare for weather without letting outerwear become a last-minute problem.",
        ],
      },
      {
        id: "etiquette",
        title: "Etiquette and interaction",
        summary:
          "Professionalism is visible in how you listen, wait, navigate uncertainty, and treat staff, students, and other applicants.",
        bullets: [
          "Arrive with enough buffer to handle predictable delays.",
          "Use names when you know them and avoid monopolizing group conversations.",
          "Keep phone use out of sight unless directed otherwise.",
        ],
      },
      {
        id: "follow-up",
        title: "Thank-you notes",
        summary:
          "A brief, specific thank-you can reinforce appreciation but cannot repair a poor interview.",
        bullets: [
          "Follow the school’s stated policy and do not overwhelm interviewers with repeated contact.",
          "Reference one meaningful part of the conversation and proofread carefully.",
        ],
      },
      {
        id: "virtual",
        title: "Virtual and asynchronous interviews",
        summary:
          "The same professional expectations apply, with added responsibility for audio, lighting, framing, and connection quality.",
        bullets: [
          "Use a quiet, uncluttered space and front-facing light.",
          "Test the exact device, browser, microphone, camera, and platform.",
          "Place the camera near eye level and practice looking toward it while speaking.",
          "For recorded responses, practice concise structure under the platform’s real time limits.",
        ],
      },
    ],
    sources: officialSources,
  },
];

export const guideBySlug = Object.fromEntries(
  guides.map((guide) => [guide.slug, guide]),
) as Record<string, GuideData>;

export const routeCards = [
  {
    slug: "start-here",
    label: "Start Here",
    description: "Test fit and understand the first commitments.",
    group: "Start",
  },
  {
    slug: "roadmap",
    label: "Roadmap",
    description: "See the application process from exploration to interview.",
    group: "Start",
  },
  {
    slug: "whole-person-review",
    label: "Whole-Person Review",
    description: "Understand how the full application is evaluated.",
    group: "Start",
  },
  {
    slug: "experiences-guide",
    label: "Experiences",
    description: "Build depth in shadowing, service, work, and leadership.",
    group: "Prepare",
  },
  {
    slug: "dat-strategy",
    label: "DAT Strategy",
    description: "Plan timing, preparation, costs, and retakes.",
    group: "Prepare",
  },
  {
    slug: "personal-statement-guide",
    label: "Personal Statement",
    description: "Turn specific reflection into a credible narrative.",
    group: "Prepare",
  },
  {
    slug: "mistakes-to-avoid",
    label: "Mistakes to Avoid",
    description: "Reduce preventable risk before submission.",
    group: "Prepare",
  },
  {
    slug: "aadsas-guide",
    label: "AADSAS Guide",
    description: "Use verified dates, fees, and cycle guidance.",
    group: "Apply",
  },
  {
    slug: "application-costs",
    label: "Cost Planner",
    description: "Estimate official fees and flexible expenses.",
    group: "Apply",
  },
  {
    slug: "school-directory",
    label: "School Directory",
    description: "Search all 87 seeded dental programs.",
    group: "Apply",
  },
  {
    slug: "school-list-builder",
    label: "School List Builder",
    description: "Shortlist, classify, compare, and budget.",
    group: "Apply",
  },
  {
    slug: "interviews",
    label: "Interviews",
    description: "Prepare clear examples and flexible answer frameworks.",
    group: "Interview",
  },
  {
    slug: "dress-and-professionalism",
    label: "Professionalism",
    description: "Plan attire, etiquette, and virtual setup.",
    group: "Interview",
  },
  {
    slug: "resources",
    label: "Resource Library",
    description: "Browse every guide and planning tool.",
    group: "Reference",
  },
  {
    slug: "about",
    label: "About",
    description: "Learn the principles behind this independent guide.",
    group: "Reference",
  },
];

export const navGroups = ["Start", "Prepare", "Apply", "Interview", "Reference"].map(
  (label) => ({
    label,
    items: routeCards.filter((item) => item.group === label),
  }),
);
