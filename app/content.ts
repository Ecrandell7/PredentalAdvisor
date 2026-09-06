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
  guidance?: "Check the requirement" | "Suggested approach" | "Optional";
  steps?: string[];
  example?: { before: string; after: string; explanation: string };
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
  outcome: string;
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
    title: "Learn what dentists do before you plan to apply.",
    description:
      "See the work firsthand, ask questions, and decide whether the responsibilities of dentistry fit you.",
    nextSlug: "start-here",
    nextLabel: "Start with the essentials",
  },
  {
    id: "early-college",
    label: "Building my foundation",
    shortLabel: "Early college",
    title: "Build strong academic and study habits.",
    description:
      "Protect your GPA, begin meaningful experiences, and improve your study habits before courses become more demanding.",
    nextSlug: "roadmap",
    nextLabel: "Map the full journey",
  },
  {
    id: "dat-prep",
    label: "Preparing for the DAT",
    shortLabel: "DAT prep",
    title: "Build a realistic DAT study plan.",
    description:
      "Choose a date that fits your course load. Learn the current score scale and leave enough time for review and full-length practice tests.",
    nextSlug: "dat-strategy",
    nextLabel: "Build a DAT strategy",
  },
  {
    id: "applying",
    label: "Preparing to apply",
    shortLabel: "Applying",
    title: "Organize your application before the cycle opens.",
    description:
      "Put AADSAS tasks, writing, letters, school research, and costs into one plan before submission season begins.",
    nextSlug: "aadsas-guide",
    nextLabel: "Open the AADSAS guide",
  },
  {
    id: "interviewing",
    label: "Preparing for interviews",
    shortLabel: "Interviewing",
    title: "Prepare clear examples and practice answering naturally.",
    description:
      "Know your application, prepare examples you can adapt, and practice traditional, MMI, and virtual interview formats.",
    nextSlug: "interviews",
    nextLabel: "Prepare for interviews",
  },
];

export const journeyMilestones = [
  { id: "fit", label: "Learn whether dentistry fits", slug: "start-here" },
  { id: "timeline", label: "Build your application timeline", slug: "roadmap" },
  { id: "experiences", label: "Grow through meaningful experiences", slug: "experiences-guide" },
  { id: "dat", label: "Prepare a DAT plan", slug: "dat-strategy" },
  { id: "story", label: "Shape your application story", slug: "personal-statement-guide" },
  { id: "schools", label: "Build a school list with purpose", slug: "school-list-builder" },
  { id: "costs", label: "Plan the full application cost", slug: "application-costs" },
  { id: "interviews", label: "Prepare for the conversation", slug: "interviews" },
];

export const guides: GuideData[] = [
  {
    "slug": "start-here",
    "title": "Start Here",
    "eyebrow": "Learn about the profession before you apply",
    "description": "See what dentists do, learn what the profession requires, and decide whether this career fits you.",
    "readingTime": "3 min",
    "stage": "exploring",
    "quickAnswer": "Learn what dentists actually do before you plan how to become one. Shadow in a dental office, ask honest questions, and pay attention to the academic, financial, physical, and interpersonal demands of the work. Then compare those realities with what attracts you to the profession.",
    "actions": [
      "Write down what attracts you to dentistry and what you still want to understand.",
      "Choose three questions about the daily work, patient care, or training to ask a dentist.",
      "Identify one dental office or contact to approach about a conversation or shadowing."
    ],
    "sections": [
      {
        "id": "fit",
        "title": "Decide whether dentistry fits you",
        "summary": "Dentistry combines science, precise hand skills, communication, business responsibilities, and long-term patient care.",
        "bullets": [
          "Look beyond income, prestige, or family expectations. Identify what genuinely draws you to the daily work.",
          "Consider whether you can enjoy precise, repetitive work while supporting patients who may be anxious, uncomfortable, or uncertain.",
          "Use shadowing to investigate the profession: notice the workflow, team dynamics, physical demands, and difficult moments."
        ]
      },
      {
        "id": "daily-work",
        "title": "Understand the work behind the procedures",
        "summary": "Dentists do much more than perform treatment. They diagnose, educate, coordinate teams, manage risk, and make decisions that affect a patient's health and trust.",
        "bullets": [
          "Clinical care includes prevention, restorative treatment, treatment planning, pain management, and referrals.",
          "Communication matters because patients may arrive with fear, financial concerns, or complicated health histories.",
          "Practice settings include private practices, community clinics, hospitals, academia, research, and public health."
        ]
      },
      {
        "id": "academics",
        "title": "Build an academic foundation that will last",
        "summary": "Dental schools want evidence that you can understand demanding science and manage a heavy course load with consistency.",
        "bullets": [
          "Common prerequisites include biology, general chemistry, organic chemistry, physics, and English, but every school sets its own requirements.",
          "Focus on learning the material and strengthening your study habits instead of treating each prerequisite as another box to check.",
          "If your record has weaknesses, work toward a sustained upward pattern rather than searching for one quick repair."
        ],
        "guidance": "Check the requirement"
      },
      {
        "id": "exposure",
        "title": "Choose experiences that teach you something",
        "summary": "Useful experiences teach you about dentistry and show that you can serve others, accept responsibility, and reflect on what you learn.",
        "bullets": [
          "Seek exposure to more than one practice setting when the opportunity is available.",
          "Choose service you can sustain and discuss honestly instead of collecting disconnected hours.",
          "Keep a private reflection log of questions, observations, and moments that changed how you understand the profession."
        ],
        "note": "Try this: ask a local dental office whether it welcomes student observers. Briefly introduce yourself, explain that you are exploring dentistry, and ask about scheduling and office requirements. During a visit, notice one patient conversation and one example of teamwork."
      },
      {
        "id": "dexterity",
        "title": "Develop your manual skills",
        "summary": "Fine motor control matters in clinical dentistry, and it improves through patient, deliberate practice.",
        "bullets": [
          "Drawing, sculpture, sewing, musical instruments, model building, laboratory work, and crafts can all build precision.",
          "Be prepared to explain how the activity strengthened your patience, control, and ability to improve through repetition."
        ],
        "guidance": "Optional",
        "note": "These are examples of ways to practice precision, not a required set of hobbies. Start with an activity you enjoy and can sustain."
      },
      {
        "id": "myths",
        "title": "Leave the common myths behind",
        "summary": "Grades and DAT scores matter, but no single number, activity, or connection guarantees acceptance.",
        "bullets": [
          "A high GPA does not replace reflection, dental exposure, communication, or fit.",
          "The DAT offers one standardized point of comparison; it is not the entire application.",
          "Meeting a minimum is different from presenting a competitive and coherent application.",
          "Application preparation begins well before fall because AADSAS cycles generally open in late spring."
        ]
      }
    ],
    "sources": [
      {
        "label": "ADEA AADSAS",
        "url": "https://www.adea.org/godental/Apply/apply-to-adea-aadsas"
      },
      {
        "label": "ADA Dental Admission Test",
        "url": "https://www.ada.org/education/testing/exams/dental-admission-test-dat"
      }
    ],
    "nextSlug": "roadmap",
    "outcome": "Leave with three questions to investigate through shadowing or a conversation with a dentist."
  },
  {
    "slug": "roadmap",
    "title": "Dental School Roadmap",
    "eyebrow": "Plan each stage with enough time to do it well",
    "description": "See what to focus on from your first college courses through acceptance, including key considerations and ways to use a gap year with purpose.",
    "readingTime": "6 min",
    "stage": "early-college",
    "quickAnswer": "Start by planning your tentative application year. Prerequisites, meaningful experiences, DAT preparation, recommendation letters, writing, school research, and finances all take time. Giving yourself ample time makes it easier to submit a competitive application when the cycle opens.",
    "actions": [
      "Write down a tentative application year and the year you hope to start dental school.",
      "List the coursework, DAT preparation, experiences, letters, and writing you still need to address.",
      "Place the major tasks on a calendar, identify overlaps, and choose one task to start this week."
    ],
    "sections": [
      {
        "id": "timeline",
        "title": "Build your college-to-acceptance timeline",
        "summary": "Each phase has a different focus. Use this sequence as a starting point, then adjust it for your responsibilities, course load, and planned application year.",
        "bullets": [
          "Begin by protecting your academic foundation before adding more commitments than you can sustain.",
          "Plan your DAT, recommendation letters, writing, school research, and application tasks before the portal opens.",
          "Plan beyond the interview, including decisions, deposits, and your transition into dental school."
        ],
        "note": "These stages can overlap: junior year may also be your pre-application year. If you are changing careers, taking a gap year, or following a different college schedule, begin with your intended application year and work backward through the same tasks."
      },
      {
        "id": "readiness",
        "title": "Know when your application is ready",
        "summary": "Academic readiness means having evidence that you can manage demanding coursework, such as your recent performance and study habits. Use the considerations below to identify what is prepared and what needs attention; they do not predict admission.",
        "bullets": [
          "Treat concerns as areas to address, not as automatic disqualifiers.",
          "Strengthen your application through consistent work and honest reflection, not last-minute box-checking.",
          "No dental school is a true safety, so use these considerations to guide your decision rather than predict an outcome."
        ]
      },
      {
        "id": "gap-year",
        "title": "Make a gap year work for you",
        "summary": "A well-planned gap year can strengthen your academics, dental exposure, service, finances, DAT preparation, or application while giving you more time to confirm your goals.",
        "bullets": [
          "Identify the specific weakness or constraint the added time is meant to address.",
          "Choose measurable work such as retaking key courses, completing a post-baccalaureate or master’s program, sustaining employment or service, following a structured DAT plan, or gaining deeper clinical exposure.",
          "Set deadlines for letters, writing, school research, and finances so the year continues moving toward a clear application date."
        ],
        "note": "A gap year is most useful when you know what you want the added time to improve.",
        "guidance": "Optional"
      }
    ],
    "sources": [
      {
        "label": "ADEA AADSAS",
        "url": "https://www.adea.org/godental/Apply/apply-to-adea-aadsas"
      },
      {
        "label": "ADA Dental Admission Test",
        "url": "https://www.ada.org/education/testing/exams/dental-admission-test-dat"
      }
    ],
    "nextSlug": "experiences-guide",
    "outcome": "Leave with a tentative application year and the major preparation tasks placed on your calendar."
  },
  {
    "slug": "experiences-guide",
    "title": "Experiences Guide",
    "eyebrow": "Choose experiences that help you learn and contribute",
    "description": "Use shadowing, service, work, research, leadership, and hands-on activities to build useful skills and learn more about dentistry.",
    "readingTime": "3 min",
    "stage": "early-college",
    "quickAnswer": "Choose experiences that teach you about patients, dentistry, responsibility, and service. Stay involved long enough to contribute and learn. When you apply, explain what you did, what changed in your thinking, and how the experience shaped you.",
    "actions": [
      "Choose one dental-exposure or community commitment that fits your available time.",
      "Write down what you hope to learn and who will depend on your contribution.",
      "After your next session, record what happened, your role, and what you learned without including identifying patient details."
    ],
    "sections": [
      {
        "id": "shadowing",
        "title": "Shadow with purpose",
        "summary": "Shadowing helps you understand how dentists make decisions, communicate with patients, and guide a team. Reflection means explaining what an observation taught you or changed in your thinking.",
        "bullets": [
          "Begin with general dentistry before narrowing your view to specialties.",
          "Ask questions at appropriate times while respecting privacy, infection control, and the pace of the office.",
          "Notice why treatment is recommended, how options are explained, and how the team supports anxious patients."
        ],
        "note": "Keep a simple log: date and time, setting, your role, one observation, and one lesson or question. Keep it free of identifying patient details.",
        "example": {
          "before": "I shadowed a dentist and watched treatment.",
          "after": "I noticed that the dentist asked about the patient’s concerns before explaining options. This helped me see how listening shapes a treatment conversation.",
          "explanation": "The second example identifies an observation and explains its meaning. Use your own observations; you do not need to force a major lesson out of every visit."
        }
      },
      {
        "id": "service",
        "title": "Serve a community consistently",
        "summary": "Service becomes meaningful when people can depend on your involvement and you take time to understand what the community actually needs.",
        "bullets": [
          "Non-dental service can demonstrate empathy, reliability, and awareness of barriers just as clearly as dental volunteering.",
          "Be able to explain what the community needed, how you responded, and what you learned from showing up."
        ],
        "guidance": "Suggested approach",
        "steps": [
          "Identify a community need and an organization already working on it.",
          "Ask what help is useful and agree on responsibilities and a schedule you can maintain.",
          "After several sessions, review what you have contributed, what you are learning, and whether the commitment still fits."
        ]
      },
      {
        "id": "work",
        "title": "Recognize the value of employment",
        "summary": "Paid work can reveal maturity, time management, teamwork, and accountability in ways that belong in your application.",
        "bullets": [
          "Do not dismiss a nonclinical job; explain the responsibility and transferable skills with specific examples.",
          "Dental assisting or office work can add valuable depth, but it does not replace reflection or service beyond the workplace."
        ]
      },
      {
        "id": "research",
        "title": "Learn how research moves care forward",
        "summary": "Research builds curiosity, patience, analytical thinking, and the ability to keep working when the answer is unclear.",
        "bullets": [
          "Understand the question, your role, the methods, and what the team learned from the work.",
          "A publication is not the only meaningful result; intellectual ownership, persistence, and an honest understanding of the process matter."
        ],
        "guidance": "Optional",
        "note": "Consider research when it fits your interests and circumstances. Check individual program expectations rather than treating this page as a required activity list."
      },
      {
        "id": "leadership",
        "title": "Lead through responsibility",
        "summary": "Leadership means helping a group move forward and taking responsibility for the result. A title alone is not enough.",
        "bullets": [
          "Strong examples may involve improving a process, resolving conflict, supporting others, or taking responsibility for an outcome.",
          "Explain what changed because of your contribution and what the experience taught you to do differently."
        ]
      },
      {
        "id": "traits",
        "title": "Value the experiences that make you distinct",
        "summary": "Manual skills, creative work, athletics, caregiving, employment, and other long-term commitments can provide meaningful context for who you are.",
        "bullets": [
          "Connect an experience to specific skills without forcing every activity into a dentistry narrative.",
          "Show how it shaped your judgment, discipline, perspective, or ability to work with people."
        ],
        "guidance": "Optional"
      }
    ],
    "sources": [
      {
        "label": "ADEA AADSAS",
        "url": "https://www.adea.org/godental/Apply/apply-to-adea-aadsas"
      },
      {
        "label": "ADA Dental Admission Test",
        "url": "https://www.ada.org/education/testing/exams/dental-admission-test-dat"
      }
    ],
    "nextSlug": "dat-strategy",
    "outcome": "Leave with one commitment you can sustain and a simple way to record what you learn."
  },
  {
    "slug": "dat-strategy",
    "title": "DAT Strategy",
    "eyebrow": "Plan the exam around your coursework and application",
    "description": "Understand DAT timing, sections, scoring, costs, and retake rules before choosing a test date or building your study plan.",
    "readingTime": "7 min",
    "stage": "dat-prep",
    "quickAnswer": "Take the DAT after completing the science courses it covers. Schedule it early enough to leave room for a retake if needed. Start with a baseline test, identify whether knowledge or timing is holding you back, and leave time to review each full-length practice exam.",
    "actions": [
      "Read the current ADA Candidate Guide and note the scheduling requirements you need to confirm.",
      "Complete a baseline assessment and sort missed or guessed questions by the reason you struggled.",
      "Plan your next study week around those gaps, with time for practice and review."
    ],
    "sections": [
      {
        "id": "role",
        "title": "Understand the DAT's role in your application",
        "summary": "The DAT gives schools a standardized point of comparison, but it is considered alongside your academics, experiences, writing, and fit.",
        "bullets": [
          "Treat your DAT score as one part of your application, not as a guarantee of acceptance.",
          "Schools may place different weight on the overall result and individual subsections.",
          "Your DAT score isn't everything. Of course, you want to score high, but an average score may not impact your chances as much as you think. An impressive application and strong letters of recommendation may help compensate for it."
        ]
      },
      {
        "id": "sections",
        "title": "Know what each DAT section asks you to do",
        "summary": "The DAT has four timed sections. Natural Sciences combines biology, general chemistry, and organic chemistry, while the other sections test spatial reasoning, reading, and math. Knowing the question load and time limit for each section helps you balance content review with timed practice.",
        "bullets": [
          "Survey of the Natural Sciences — 100 questions in 90 minutes: 40 biology, 30 general chemistry, and 30 organic chemistry questions. Build broad recall, then practice choosing and applying the right concept quickly.",
          "Perceptual Ability — 90 questions in 60 minutes: six types of spatial problems, including apertures, view recognition, angle discrimination, paper folding, cube counting, and 3D form development. Improvement depends on repeated, timed visual practice rather than science memorization.",
          "Reading Comprehension — 50 questions in 60 minutes: three science-based passages test your ability to find details, connect ideas, and interpret an author's meaning. The needed information is in the passage, so focus on accuracy and pacing rather than outside science knowledge.",
          "Quantitative Reasoning — 40 questions in 45 minutes: algebra, data analysis, quantitative comparison, probability and statistics, and applied math. Practice setting up problems efficiently and recognizing when an estimate or comparison is faster than a full calculation.",
          "Use the ADA's current content specifications as your study checklist, and include full timed sections in your plan so that pacing and mental stamina are not surprises on test day."
        ]
      },
      {
        "id": "scale",
        "title": "Use the current score scale",
        "summary": "DAT reporting changed on March 1, 2025, from the legacy 1-30 scale to a 200-600 scale in 10-point increments.",
        "bullets": [
          "Use the official concordance material when comparing current scores with older conversations or school statistics."
        ]
      },
      {
        "id": "study-plan",
        "title": "Build a study plan and choose your resources",
        "summary": "Start with a baseline test to see where you need help. Active recall means attempting an answer from memory before checking your notes. An error log records why a question was difficult and what you will practice next.",
        "bullets": [
          "I personally used both DAT Bootcamp and DATBooster while preparing for the DAT. They are popular comprehensive options, but compare current sample lessons, access length, practice exams, answer explanations, scheduling support, and price before purchasing.",
          "Use official ADA practice questions, modules, and the full practice test to become familiar with the exam's wording and structure. Avoid stacking several overlapping subscriptions when one well-used system can cover the same need."
        ],
        "note": "I am not affiliated with, sponsored by, or compensated by DAT Bootcamp, DATBooster, or any other DAT preparation company. These names are included as examples, not endorsements.",
        "guidance": "Suggested approach",
        "steps": [
          "Complete a practice set and review questions you missed or guessed, even when a guess was correct.",
          "Identify the main problem: missing knowledge, misunderstanding the question, or running out of time.",
          "Review the relevant concept, then explain it or work through it without looking at your notes.",
          "Attempt new questions on the same concept. Record whether the original problem is still occurring.",
          "Revisit the topic in a later session. As your foundation improves, add timed sets and full-length practice, leaving time to review them."
        ],
        "example": {
          "before": "Review general chemistry.",
          "after": "I confused two concepts in a practice question. I will explain the difference from memory, answer new questions on each, and revisit them in my next review session.",
          "explanation": "The second entry turns a broad topic into an identifiable problem and a next action. Adjust the routine to your preparation and schedule."
        }
      },
      {
        "id": "timing",
        "title": "Choose a DAT date you can prepare for",
        "summary": "Current ADA guidance favors testing after the covered subjects, especially organic chemistry, and well before the admission cycle.",
        "bullets": [
          "Apply and schedule roughly 60-90 days before your intended date when possible.",
          "Plan around coursework, work, travel, and enough time to review each practice exam and learn from your mistakes."
        ],
        "guidance": "Suggested approach"
      },
      {
        "id": "retakes",
        "title": "Treat a retake as a new plan",
        "summary": "The 2026 Candidate Guide lists a 60-day waiting period and a maximum of four administrations in a rolling 12-month period.",
        "bullets": [
          "After three or more attempts, you must request permission to retest and provide proof of a recent dental school application with each subsequent application.",
          "Retake only after identifying what went wrong and making a materially different preparation plan.",
          "Verify the current rules in the Candidate Guide before acting."
        ],
        "guidance": "Check the requirement"
      },
      {
        "id": "cost",
        "title": "Plan for the complete cost",
        "summary": "The verified 2026 exam fee is $580, and rescheduling, added score reports, preparation materials, and travel can increase the total.",
        "bullets": [
          "Schools selected at application are included for score reporting under current guidance.",
          "A limited fee-waiver program may reduce the examination fee for eligible candidates."
        ]
      }
    ],
    "sources": [
      {
        "label": "ADEA AADSAS",
        "url": "https://www.adea.org/godental/Apply/apply-to-adea-aadsas"
      },
      {
        "label": "ADA Dental Admission Test",
        "url": "https://www.ada.org/education/testing/exams/dental-admission-test-dat"
      }
    ],
    "nextSlug": "whole-person-review",
    "outcome": "Leave with a repeatable study routine and a list of factors to check before choosing your test date."
  },
  {
    "slug": "whole-person-review",
    "title": "Whole-Person Review",
    "eyebrow": "Understand how schools review the full application",
    "description": "See how grades, DAT scores, experiences, character, communication, and school fit work together.",
    "readingTime": "3 min",
    "stage": "applying",
    "quickAnswer": "Admissions decisions are not based on one number. Grades and DAT scores show academic preparation. Experiences, service, writing, letters, and interviews show your motivation, judgment, and fit. Use each section of the application to provide specific evidence about who you are.",
    "actions": [
      "List examples from academics, experiences, and interactions with others that show your preparation.",
      "For each strength you claim, identify an action or observation that supports it.",
      "Choose one area needing more evidence and a realistic next step to develop it."
    ],
    "sections": [
      {
        "id": "overview",
        "title": "Understand what numbers do not show",
        "summary": "Grades and scores show part of your preparation. Experiences and reflection show how you developed and what you may contribute.",
        "bullets": [
          "Academic readiness, DAT performance, and course rigor remain important.",
          "Service, dental exposure, leadership, employment, research, and life context give those numbers depth.",
          "Letters and interviews add outside evidence of your reliability, communication, and character."
        ]
      },
      {
        "id": "academics",
        "title": "Present academic readiness in context",
        "summary": "Committees may consider course level, trends, circumstances, and consistency rather than relying only on one cumulative number.",
        "bullets": [
          "A sustained upward trend can strengthen the case that you are ready for demanding coursework.",
          "A strong DAT adds evidence, but it does not erase every academic concern.",
          "When the application provides an appropriate place, explain disruptions honestly and concisely."
        ]
      },
      {
        "id": "nonacademic",
        "title": "Show qualities through experience",
        "summary": "An experience becomes persuasive when it reveals a decision, a lesson, or a clear change in how you think and act.",
        "bullets": [
          "Demonstrate empathy, ethical judgment, teamwork, resilience, curiosity, and accountability through examples.",
          "Avoid listing positive adjectives without evidence to support them.",
          "Manual dexterity is one part of readiness, not a replacement for patient-centered motivation."
        ],
        "example": {
          "before": "I developed leadership skills.",
          "after": "When our volunteer shifts repeatedly went uncovered, I asked the group about availability and helped revise the schedule. I learned to listen before proposing a solution.",
          "explanation": "The example identifies a problem, an action, and a lesson. If you discuss an outcome, describe only what actually happened and what you can support."
        }
      },
      {
        "id": "mission",
        "title": "Make sure the program fits you too",
        "summary": "School fit means a connection between a program’s priorities and your experiences, goals, and practical needs. Programs may emphasize community health, rural care, research, public service, or other priorities.",
        "bullets": [
          "Compare those priorities with your actual record instead of inventing alignment for an essay.",
          "Mention a school-specific program only when you understand what it offers and why it matters to you.",
          "Fit must also work for you through location, cost, curriculum, clinical training, and support."
        ]
      },
      {
        "id": "coherence",
        "title": "Let every section describe the same person",
        "summary": "Your experiences, statement, school list, letters, and interview answers should be consistent while showing different parts of who you are.",
        "bullets": [
          "Resolve contradictions before submitting.",
          "Use each section to add something new instead of repeating the same story.",
          "Remember that no whole-person framework can guarantee acceptance."
        ]
      }
    ],
    "sources": [
      {
        "label": "ADEA AADSAS",
        "url": "https://www.adea.org/godental/Apply/apply-to-adea-aadsas"
      },
      {
        "label": "ADA Dental Admission Test",
        "url": "https://www.ada.org/education/testing/exams/dental-admission-test-dat"
      }
    ],
    "nextSlug": "personal-statement-guide",
    "outcome": "Leave with specific examples supporting your strengths and one area to develop further."
  },
  {
    "slug": "personal-statement-guide",
    "title": "Personal Statement Guide",
    "eyebrow": "Tell the story behind your decision",
    "description": "Explain what motivated you to pursue dentistry, how your experiences shaped that decision, and what you would bring to the profession.",
    "readingTime": "6 min",
    "stage": "applying",
    "quickAnswer": "Use this guide as a starting point, not as a required template. There is no single formula for a strong personal statement. Your final essay should give a clear, personal answer to why dentistry fits you while still sounding like your own voice.",
    "actions": [
      "Read the official prompt and character limit before drafting.",
      "Choose two or three experiences and write one sentence about what each taught you.",
      "Arrange those lessons into a rough outline that explains how your decision to pursue dentistry developed."
    ],
    "sections": [
      {
        "id": "requirements",
        "title": "Begin with the AADSAS requirements",
        "summary": "The ADEA AADSAS personal statement asks what motivated you to pursue a career in oral health. You may also discuss the strengths, experiences, background, and perspective that could contribute to your success in the profession.",
        "bullets": [
          "The maximum is 4,500 characters, including spaces, punctuation, and paragraph breaks.",
          "The same statement is sent to every program you select, so keep it general rather than naming a particular dental school.",
          "Formatting is limited. Use a blank line between paragraphs instead of relying on tabs, special fonts, or indentation.",
          "Proofread the version inside AADSAS carefully. Once you submit the application, you cannot edit the statement."
        ],
        "guidance": "Check the requirement"
      },
      {
        "id": "why",
        "title": "Give a specific answer to why dentistry",
        "summary": "Interests such as science, service, health care, artistry, or working with your hands are common among applicants. They become persuasive when you explain how real experiences connected those interests specifically to dentistry.",
        "bullets": [
          "Describe what you learned about the dentist's role in diagnosis, prevention, treatment, patient education, and long-term care.",
          "Explain what distinguishes dentistry from the other careers you considered.",
          "Show that your decision grew from meaningful exposure to the profession rather than assumptions about it.",
          "Avoid making income, prestige, schedule, or job security the center of your motivation."
        ]
      },
      {
        "id": "reflection",
        "title": "Build the statement around reflection",
        "summary": "Reflection explains what an experience taught you or changed in your thinking. After choosing an experience, move from what happened to what you understood and how that influenced your decision.",
        "bullets": [],
        "guidance": "Suggested approach",
        "steps": [
          "Describe the moment briefly enough for a reader to understand it.",
          "Identify what you noticed, questioned, or understood differently.",
          "Explain why that lesson mattered to your view of patients, responsibility, or the dentist’s role.",
          "Connect it to your decision to pursue dentistry, when that connection is supported by your experience."
        ],
        "example": {
          "before": "I watched a dentist explain treatment options.",
          "after": "I noticed how asking about the patient’s concerns changed the conversation. It helped me understand the importance of listening in dental care.",
          "explanation": "The second version adds the observer’s learning. It is an illustration, not a finished essay paragraph or wording to copy."
        }
      },
      {
        "id": "depth",
        "title": "Choose depth over the number of experiences",
        "summary": "Choose experiences that contribute different parts of your answer. Two or three are a useful starting point, not a required number. Your opening should give the reader a clear entry into the story.",
        "bullets": [
          "Write the main lesson of each possible experience in one sentence. If two lessons are the same, consider whether you need both stories.",
          "Try a rough outline: what drew your interest, what helped you understand the work, and why you want to pursue it now. Change the order if another structure better fits your experience.",
          "Protect patient privacy, and never exaggerate an experience or claim responsibilities you did not have."
        ],
        "guidance": "Suggested approach"
      },
      {
        "id": "contribution",
        "title": "Show what you would bring to the profession",
        "summary": "The statement should reveal more than enthusiasm. Help the reader understand the perspective, qualities, or habits you have developed, such as communication, patience, responsibility, curiosity, adaptability, self-awareness, or perseverance.",
        "bullets": [
          "Use an example to demonstrate a quality instead of simply calling yourself compassionate, resilient, or hardworking.",
          "Focus on behaviors and decisions that a reader can understand from the story.",
          "Keep the emphasis on what you learned and how you grew, not on presenting yourself as perfect."
        ]
      },
      {
        "id": "ending",
        "title": "End with direction, not repetition",
        "summary": "Use the conclusion to explain where your experiences have led you. It should give the essay direction without retelling each story.",
        "bullets": [
          "State the motivation your examples have developed.",
          "Connect that motivation to the responsibilities you want to prepare for in dental education and patient care.",
          "Read the opening and conclusion together: do they communicate a clear, consistent reason for pursuing dentistry?"
        ],
        "guidance": "Suggested approach"
      },
      {
        "id": "revision",
        "title": "Revise in separate passes",
        "summary": "Trying to fix the argument, organization, and grammar at the same time makes revision harder. Strengthen the message first, reflection second, and language last.",
        "bullets": [],
        "guidance": "Suggested approach",
        "steps": [
          "Purpose: Make sure a reader can state why you chose dentistry and how each experience contributes to that answer.",
          "Reflection: Check that you explain what you learned rather than only reporting what happened.",
          "Clarity: Remove clichés, repetition, and unnecessary background, then read the statement aloud.",
          "Ask a dentist, professor, prehealth advisor, or another experienced reviewer to read your statement. Ask what they learned about you, why they believe you chose dentistry, and where the message was unclear—not simply whether they liked it.",
          "Consider reviewers' opinions, but keep the final wording and perspective your own.",
          "Submission: Confirm the character count inside AADSAS and verify every sentence is accurate and written in your own words."
        ]
      }
    ],
    "sources": [
      {
        "label": "ADEA Personal Statement",
        "url": "https://www.adea.org/godental/personal-statement"
      },
      {
        "label": "ADEA AADSAS Personal Statement Instructions",
        "url": "https://help.liaisonedu.com/ADEA_AADSAS_Applicant_Help_Center/Filling_Out_Your_ADEA_AADSAS_Application/Supporting_Information/06_Personal_Statement"
      }
    ],
    "nextSlug": "aadsas-guide",
    "outcome": "Leave with two or three experiences to explore and a rough outline for your own essay."
  },
  {
    "slug": "aadsas-guide",
    "title": "AADSAS Guide",
    "eyebrow": "Prepare your application before the cycle opens",
    "description": "Understand the application steps, then use the 2026–27 dates, fees, and update windows to organize your work.",
    "readingTime": "5 min",
    "stage": "applying",
    "quickAnswer": "ADEA AADSAS is the shared application service for participating dental programs. Prepare your writing, letters, transcripts, school research, and budget before submission opens. Review your entries carefully, then track both your AADSAS status and each school’s remaining requirements.",
    "actions": [
      "Keep official cycle dates and school-specific deadlines in one calendar.",
      "Request letters and transcripts before they can delay the rest of your application.",
      "Price the primary application before deciding how many schools belong on your list."
    ],
    "sections": [
      {
        "id": "workflow",
        "title": "Follow the application from preparation to follow-up",
        "summary": "Use this sequence to organize your work. Each program sets its own requirements, so check your selected schools alongside the AADSAS instructions.",
        "bullets": [],
        "steps": [
          "Prepare: research programs and deadlines, contact recommendation writers, and draft your personal statement and experience descriptions.",
          "Enter: create your account, select programs, and complete the application sections. Use your transcripts when entering coursework; follow the official instructions for sending records and requesting evaluations (recommendation letters).",
          "Review and submit: check your entries and selected programs, then submit and pay. AADSAS allows submission before transcripts, letters, or official scores arrive; keep tracking them afterward.",
          "Monitor processing: check your overall status and each program’s status. Follow up on missing materials and respond if the application is returned for corrections.",
          "Follow through: complete each school’s additional materials, fees, and responses by its deadlines. Save a copy of your application and confirmations."
        ],
        "guidance": "Suggested approach"
      },
      {
        "id": "terms",
        "title": "Know what the application terms mean",
        "summary": "Submission, AADSAS processing, and a school’s review are separate steps. Check each status rather than assuming one completes the others.",
        "bullets": [
          "Verification: AADSAS reviews the application and academic records. A Verified status does not mean a school has made an admissions decision or received every additional item it requires.",
          "Supplemental application: additional questions or materials required by a particular school, with instructions and any fees set by that program.",
          "Academic update: a designated opportunity to update eligible coursework after submission. See the update windows below."
        ]
      },
      {
        "id": "dates",
        "title": "Plan around the verified 2026–27 dates",
        "summary": "The 2026–27 cycle opens May 12, 2026, and submission begins June 2, 2026. Put the major tasks on your calendar before the portal opens.",
        "bullets": [
          "First academic update window: August 13–September 29, 2026.",
          "Second academic update window: December 1, 2026–February 5, 2027.",
          "Cycle close: February 5, 2027; final official-document summary deadline: February 11, 2027.",
          "Verify dates directly before acting because cycle details can change."
        ],
        "guidance": "Check the requirement"
      },
      {
        "id": "fees",
        "title": "Know the application fees before choosing the list",
        "summary": "The 2026–27 application costs $264 for the first school and $115 for each additional school. Every school you add also brings another supplemental application, fee, and set of deadlines.",
        "bullets": [
          "Two schools: $379; five schools: $724; ten schools: $1,299.",
          "Supplemental fees are separate and vary by school.",
          "Use the cost planner before expanding the list."
        ],
        "guidance": "Check the requirement"
      },
      {
        "id": "fap",
        "title": "Understand the Fee Assistance Program",
        "summary": "For the 2026–27 cycle, the FAP window was April 15–May 15, 2026, and the award covered three dental school applications. This deadline arrives before AADSAS submission begins, so plan for it early.",
        "bullets": [
          "The fee waiver is valued at $494.",
          "Covered applications may need to be submitted together to use the full benefit.",
          "Confirm eligibility, timing, and current terms on the official FAP site."
        ],
        "guidance": "Check the requirement"
      },
      {
        "id": "updates",
        "title": "Plan for academic updates",
        "summary": "Academic-update windows let you report eligible coursework after your initial submission, but they do not replace accurate course entry at the start of the cycle.",
        "bullets": [
          "Plan transcript timing around the official window rather than assuming updates are continuous.",
          "Follow AADSAS instructions for verification and review every entry before submitting it."
        ],
        "guidance": "Check the requirement"
      },
      {
        "id": "early",
        "title": "Apply early only when the application is ready",
        "summary": "Summer submission can help in a rolling process, but speed does not improve unfinished writing, inaccurate entries, or a school list you have not researched.",
        "bullets": [
          "Prepare writing and activity details before opening day.",
          "Allow time for processing, which the source guidance notes can take several weeks.",
          "Track supplementals and required responses after the primary application is submitted."
        ]
      }
    ],
    "sources": [
      {
        "label": "ADEA AADSAS Quick Start Guide and FAQs",
        "url": "https://help.liaisonedu.com/ADEA_AADSAS_Applicant_Help_Center/Starting_Your_ADEA_AADSAS_Application/Getting_Started_with_Your_ADEA_AADSAS_Application/01_Quick_Start_Guide"
      },
      {
        "label": "AADSAS application statuses",
        "url": "https://help.liaisonedu.com/ADEA_AADSAS_Applicant_Help_Center/Submitting_and_Monitoring_Your_ADEA_AADSAS_Application/Before_and_After_You_Submit_Your_ADEA_AADSAS_Application/02_Check_Your_ADEA_AADSAS_Notifications_and_Status"
      },
      {
        "label": "ADEA AADSAS",
        "url": "https://www.adea.org/godental/Apply/apply-to-adea-aadsas"
      }
    ],
    "nextSlug": "application-costs",
    "outcome": "Leave with a task list covering preparation, submission, processing, and school-specific follow-up."
  },
  {
    "slug": "mistakes-to-avoid",
    "title": "Mistakes to Avoid",
    "eyebrow": "Avoid preventable application problems",
    "description": "Learn how to avoid common problems with planning, writing, school lists, the DAT, AADSAS, interviews, and professionalism.",
    "readingTime": "3 min",
    "stage": "applying",
    "quickAnswer": "Most preventable problems come from rushing, weak school research, generic writing, poor deadline tracking, or relying on one strong number. Slow down when accuracy matters. Review every entry and make sure each school genuinely fits your goals and circumstances.",
    "actions": [
      "Review your current application plan against the issues below.",
      "For each unresolved issue, write down the correction, the person or source to contact, and a deadline.",
      "Address the next time-sensitive task before adding more commitments or schools."
    ],
    "sections": [
      {
        "id": "timing",
        "title": "Do not apply before the foundation is ready",
        "summary": "An early date cannot make up for an unresolved academic concern, a rushed DAT, limited exposure, or writing that has not been fully developed.",
        "bullets": [
          "Choose your cycle based on readiness rather than pressure from classmates or a preferred timeline.",
          "Leave room for transcripts, letters, verification, and supplemental applications."
        ],
        "note": "Next action: list what is unfinished and estimate the time needed before deciding whether your intended cycle is realistic."
      },
      {
        "id": "school-list",
        "title": "Build a list around fit, not prestige",
        "summary": "A list based only on rankings, location, or reach schools can overlook mission, residency preference, cost, and whether you would actually thrive there.",
        "bullets": [
          "Research in-state preference and school mission.",
          "Estimate the full application cost before adding another school.",
          "Do not apply anywhere you would refuse to attend."
        ],
        "note": "Next action: review one school’s requirements, cost, and fit, then write down why it belongs on your list."
      },
      {
        "id": "writing",
        "title": "Replace broad claims with evidence",
        "summary": "Saying you want to help people or enjoy science offers little insight by itself. A specific experience and honest reflection show how those values developed.",
        "bullets": [
          "Use concrete decisions, observations, and lessons.",
          "Avoid repeating the same story across every section.",
          "Proofread names, programs, and school-specific references."
        ],
        "note": "Next action: highlight a broad claim in your draft and replace it with an accurate example of an action, observation, or lesson."
      },
      {
        "id": "letters",
        "title": "Choose recommendation writers who know your work",
        "summary": "A well-known or senior writer is not automatically the strongest choice. The letter becomes useful when the writer can describe your work, character, and growth with detail.",
        "bullets": [
          "Confirm each school's letter requirements.",
          "Ask early and provide useful context, deadlines, and submission instructions.",
          "Choose writers who can support their assessment with specific examples."
        ],
        "note": "Next action: compare each school’s letter requirements with your proposed writers and contact any writer whose participation is unconfirmed."
      },
      {
        "id": "dat-aadsas",
        "title": "Prevent DAT and AADSAS errors",
        "summary": "Testing too early, using an outdated score scale, entering coursework incorrectly, or forgetting processing time can delay or weaken your application.",
        "bullets": [
          "Use current official guides rather than old forum summaries.",
          "Preserve copies of submissions and confirmations.",
          "Do not submit entries you have not reviewed simply to be early."
        ],
        "note": "Next action: review your entries alongside the official instructions and record any missing materials or processing steps."
      },
      {
        "id": "interview",
        "title": "Let professionalism support your preparation",
        "summary": "Over-rehearsed answers, shallow school research, lateness, casual communication, or dismissive behavior can weaken the credibility you worked to build.",
        "bullets": [
          "Practice frameworks and examples instead of memorized speeches.",
          "Treat every interaction as part of your professional presence.",
          "For ethical questions, explain the competing responsibilities and how you reached your decision."
        ],
        "note": "Next action: run one practice conversation and ask your partner where your answer was unclear or did not address the question."
      }
    ],
    "sources": [
      {
        "label": "ADEA AADSAS",
        "url": "https://www.adea.org/godental/Apply/apply-to-adea-aadsas"
      },
      {
        "label": "ADA Dental Admission Test",
        "url": "https://www.ada.org/education/testing/exams/dental-admission-test-dat"
      }
    ],
    "nextSlug": "interviews",
    "outcome": "Leave with a short list of unresolved application tasks, each with an action and a deadline."
  },
  {
    "slug": "interviews",
    "title": "Dental School Interviews",
    "eyebrow": "Prepare to discuss your experiences clearly",
    "description": "Prepare for traditional, panel, MMI, open-file, closed-file, and virtual interviews while keeping your answers natural and specific.",
    "readingTime": "4 min",
    "stage": "interviewing",
    "quickAnswer": "Know your application and research the school. Prepare examples you can adapt and practice explaining your reasoning aloud. During the interview, listen carefully and answer the question being asked. Aim for a clear conversation, not a perfect script.",
    "actions": [
      "Review every part of the application you submitted.",
      "Prepare six flexible examples covering teamwork, conflict, service, resilience, ethics, and growth.",
      "Practice aloud with follow-up questions and realistic time limits."
    ],
    "sections": [
      {
        "id": "purpose",
        "title": "Understand what the interview adds",
        "summary": "An invitation means the school already sees potential on paper. The interview gives them a closer view of your communication, judgment, motivation, and fit.",
        "bullets": [
          "Be ready to explain why dentistry and why that program.",
          "Expect questions about decisions, inconsistencies, and lessons in your record.",
          "Professional warmth is more credible than a rehearsed performance."
        ]
      },
      {
        "id": "formats",
        "title": "Prepare for the format without changing who you are",
        "summary": "Schools may use individual or panel interviews, multiple mini interviews (MMIs), group exercises, or recorded video responses. An MMI uses a series of short stations with different prompts or tasks. In every format, listen carefully, organize your thoughts, and answer clearly.",
        "bullets": [
          "Traditional interviews often explore your experiences and goals in depth.",
          "MMIs emphasize structured reasoning, communication, and adaptability across short stations.",
          "Group formats may evaluate listening, collaboration, and how you make space for others."
        ]
      },
      {
        "id": "file",
        "title": "Know what the interviewer may know",
        "summary": "An interviewer may have your full application, selected information, or little beyond your name. Let that context shape how much background you provide.",
        "bullets": [
          "In open-file settings, be prepared for detailed follow-up on any entry.",
          "In closed-file settings, provide enough context without reciting your resume."
        ]
      },
      {
        "id": "prepare",
        "title": "Prepare content, delivery, and logistics",
        "summary": "Prepare what you will discuss, how you will communicate it, and the practical details of interview day. Handling logistics early lets you focus on the conversation.",
        "bullets": [
          "Content: application review, school research, examples, and questions for the program.",
          "Delivery: concise structure, natural pacing, listening, and follow-up handling.",
          "Logistics: route or connection, time zone, attire, technology, materials, and contact details."
        ]
      },
      {
        "id": "questions",
        "title": "Build answers from experience and reflection",
        "summary": "Common questions explore motivation, fit, strengths, setbacks, teamwork, ethics, and current issues. Ethical reasoning means explaining who is affected, what you still need to know, and how you would weigh your responsibilities before acting.",
        "bullets": [
          "Connect a specific example to what you learned and why it matters now.",
          "For ethical scenarios, identify stakeholders, missing information, competing duties, and a defensible next step.",
          "Never invent knowledge; explain how you would clarify uncertainty."
        ]
      },
      {
        "id": "natural",
        "title": "Practice until you are familiar, not scripted",
        "summary": "Know your examples well enough to use them flexibly, but leave room for the conversation to shape your answer.",
        "bullets": [
          "Practice multiple ways to express the same idea.",
          "Pause before answering instead of filling every moment of silence.",
          "Record practice to evaluate pacing and filler words, not to manufacture a persona."
        ],
        "guidance": "Suggested approach",
        "steps": [
          "Choose one question from the preceding section and one experience that could help you answer it.",
          "Give a clear main point, describe your role or decision, and explain what you learned.",
          "Ask a practice partner to add a follow-up question you have not prepared.",
          "Review whether you answered the question, supported your point, and left room for conversation. Repeat using different wording."
        ]
      }
    ],
    "sources": [
      {
        "label": "ADEA AADSAS",
        "url": "https://www.adea.org/godental/Apply/apply-to-adea-aadsas"
      },
      {
        "label": "ADA Dental Admission Test",
        "url": "https://www.ada.org/education/testing/exams/dental-admission-test-dat"
      }
    ],
    "nextSlug": "dress-and-professionalism",
    "outcome": "Leave with a set of experiences to practice discussing and a plan for your next practice session."
  },
  {
    "slug": "dress-and-professionalism",
    "title": "Dress & Professionalism",
    "eyebrow": "Prepare the practical details before interview day",
    "description": "Prepare your attire, arrival, interview-day etiquette, follow-up, and virtual setup before the interview.",
    "readingTime": "3 min",
    "stage": "interviewing",
    "quickAnswer": "Choose comfortable business-professional attire and work through the practical details before interview day. Confirm where you need to go and when to leave, or complete a practice video call using the device and platform you will use. Throughout the interview, professionalism is reflected in how you listen, communicate, and treat every person you meet.",
    "actions": [
      "Try on the complete outfit early enough to correct fit or comfort problems.",
      "For an in-person interview, confirm the route, parking or transit, check-in location, and expected arrival time.",
      "For a virtual interview, run a practice call and keep the school's contact information nearby in case you cannot connect."
    ],
    "sections": [
      {
        "id": "attire",
        "title": "Choose professional attire you can wear comfortably",
        "summary": "Follow any instructions from the school. When no dress code is provided, a well-fitted suit or an equivalent business-professional outfit is a dependable choice.",
        "bullets": [
          "Prioritize fit, comfort, and clean, wrinkle-free clothing over brand or price.",
          "Wear the complete outfit before interview day so you can sit, walk, and climb stairs comfortably.",
          "Choose professional shoes that will remain comfortable during a campus tour or extended standing.",
          "Bring only requested materials and personal necessities in a simple, organized bag or portfolio."
        ],
        "guidance": "Suggested approach"
      },
      {
        "id": "details",
        "title": "Keep grooming and accessories simple",
        "summary": "Choose grooming and accessories that help you feel prepared and keep the attention on the conversation.",
        "bullets": [
          "Choose simple accessories and avoid strong fragrance.",
          "Keep hair, facial hair, nails, and clothing clean and neat.",
          "Check the weather and bring appropriate outerwear or an umbrella if needed."
        ]
      },
      {
        "id": "etiquette",
        "title": "Show professionalism in every interaction",
        "summary": "Your interactions with staff, students, interviewers, and other applicants all contribute to the impression you make.",
        "bullets": [
          "Plan to reach the check-in location 15 to 20 minutes early, unless the school gives different instructions.",
          "Listen to the full question, pause when you need to think, and answer honestly rather than reciting a memorized response.",
          "Use people's names when you know them, and give others room to speak during group activities.",
          "Silence your phone and keep it out of sight unless the school asks you to use it."
        ]
      },
      {
        "id": "follow-up",
        "title": "Keep the thank-you message brief and specific",
        "summary": "A thank-you message is optional unless the school provides instructions. If you send one, use it to express appreciation rather than to add new arguments for your admission.",
        "bullets": [
          "Follow the school's stated policy for post-interview communication.",
          "Address the recipient correctly, mention one meaningful part of the conversation, and proofread before sending.",
          "Send one concise message and avoid repeated follow-up unless the school requests additional information."
        ],
        "guidance": "Optional"
      },
      {
        "id": "virtual",
        "title": "Prepare the room and technology for a virtual interview",
        "summary": "A practice call helps you find audio, lighting, camera, or connection problems while there is still time to correct them.",
        "bullets": [
          "Install or update the required platform, then join a practice call on the same device, browser, internet connection, microphone, and camera you plan to use.",
          "Use a quiet space with a simple background and light in front of you rather than behind you.",
          "Place the camera near eye level, frame your head and shoulders, and confirm that your voice is clear.",
          "Plug in the device, close distracting apps and notifications, and keep the interview link and school contact information accessible.",
          "If possible, identify a second device, internet connection, or location you could use if your primary setup fails.",
          "For recorded responses, practice answering within the stated preparation and response times."
        ]
      }
    ],
    "sources": [
      {
        "label": "ADEA Dental School Interviews",
        "url": "https://www.adea.org/godental/Apply/apply-to-adea-aadsas/dental-school-interview"
      },
      {
        "label": "ADEA Interview Dos and Don'ts",
        "url": "https://www.adea.org/docs/default-source/godental-documents/aadsas/adea_aadsas_interviewdos-donts_flyer_fin.pdf?sfvrsn=db05f520_1"
      }
    ],
    "outcome": "Leave with an interview-day checklist for your outfit, arrival or connection, and essential materials."
  }
];

export const guideBySlug = Object.fromEntries(
  guides.map((guide) => [guide.slug, guide]),
) as Record<string, GuideData>;

export const routeCards = [
  {
    slug: "start-here",
    label: "Start Here",
    description: "Learn what the profession asks of you before committing to the path.",
    group: "Start",
  },
  {
    slug: "roadmap",
    label: "Roadmap",
    description: "Give every stage, from first-year college through acceptance, a clear purpose.",
    group: "Start",
  },
  {
    slug: "whole-person-review",
    label: "Whole-Person Review",
    description: "See how academics, experience, character, and fit support one another.",
    group: "Start",
  },
  {
    slug: "experiences-guide",
    label: "Experiences",
    description: "Choose experiences that build skill, perspective, and a reasoned commitment to dentistry.",
    group: "Prepare",
  },
  {
    slug: "dat-strategy",
    label: "DAT Strategy",
    description: "Build a realistic study, testing, cost, and retake plan.",
    group: "Prepare",
  },
  {
    slug: "personal-statement-guide",
    label: "Personal Statement",
    description: "Use specific experience and reflection to explain why dentistry fits you.",
    group: "Prepare",
  },
  {
    slug: "mistakes-to-avoid",
    label: "Mistakes to Avoid",
    description: "Protect your application from avoidable timing, research, and writing mistakes.",
    group: "Prepare",
  },
  {
    slug: "aadsas-guide",
    label: "AADSAS Guide",
    description: "Organize the cycle around verified dates, fees, and requirements.",
    group: "Apply",
  },
  {
    slug: "application-costs",
    label: "Application Costs",
    description: "See the required fees and the expenses applicants often overlook.",
    group: "Apply",
  },
  {
    slug: "cost-planner",
    label: "Cost Planner",
    description: "Combine application fees with your expected expenses to build a working budget.",
    group: "Apply",
  },
  {
    slug: "school-directory",
    label: "School Directory",
    description: "Compare 87 dental programs by location, cost, requirements, and reported context.",
    group: "Apply",
  },
  {
    slug: "school-list-builder",
    label: "School List Builder",
    description: "Build a list around fit, affordability, and programs you would genuinely attend.",
    group: "Apply",
  },
  {
    slug: "interviews",
    label: "Interviews",
    description: "Bring specific examples and thoughtful reasoning into the interview.",
    group: "Interview",
  },
  {
    slug: "dress-and-professionalism",
    label: "Professionalism",
    description: "Prepare the practical details that support a professional interview.",
    group: "Interview",
  },
  {
    slug: "resources",
    label: "Resource Library",
    description: "Find every guide and planning tool in one organized library.",
    group: "Reference",
  },
  {
    slug: "about",
    label: "About",
    description: "Learn why this independent guide was built and how to use it responsibly.",
    group: "Reference",
  },
];

export const navGroups = ["Start", "Prepare", "Apply", "Interview", "Reference"].map(
  (label) => ({
    label,
    items: routeCards.filter((item) => item.group === label),
  }),
);
