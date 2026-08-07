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
    title: "Learn the profession before you plan the application.",
    description:
      "See the work firsthand, ask thoughtful questions, and decide whether its responsibilities fit the future you want to build.",
    nextSlug: "start-here",
    nextLabel: "Start with the essentials",
  },
  {
    id: "early-college",
    label: "Building my foundation",
    shortLabel: "Early college",
    title: "Build habits that can carry you into dental school.",
    description:
      "Protect your academic foundation, begin meaningful experiences, and develop study habits before the coursework becomes more demanding.",
    nextSlug: "roadmap",
    nextLabel: "Map the full journey",
  },
  {
    id: "dat-prep",
    label: "Preparing for the DAT",
    shortLabel: "DAT prep",
    title: "Turn preparation into a realistic testing plan.",
    description:
      "Choose a date that respects your course load, learn the current score scale, and leave enough time for focused review and full-length practice.",
    nextSlug: "dat-strategy",
    nextLabel: "Build a DAT strategy",
  },
  {
    id: "applying",
    label: "Preparing to apply",
    shortLabel: "Applying",
    title: "Organize the work before the cycle becomes urgent.",
    description:
      "Bring AADSAS, writing, letters, school research, and costs into one plan before submission season begins competing for your attention.",
    nextSlug: "aadsas-guide",
    nextLabel: "Open the AADSAS guide",
  },
  {
    id: "interviewing",
    label: "Preparing for interviews",
    shortLabel: "Interviewing",
    title: "Bring clear examples, sound judgment, and your own voice.",
    description:
      "Know your application, prepare flexible examples, and practice responding thoughtfully across traditional, MMI, and virtual formats.",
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
    "eyebrow": "Begin with the profession, not the application",
    "description": "Learn what dentistry asks of you, experience the work firsthand, and decide whether this path fits the future you want to build.",
    "readingTime": "3 min",
    "stage": "exploring",
    "quickAnswer": "If I could reduce the beginning of this process to one step, it would be this: learn what dentists actually do before planning how to become one. Shadow with purpose, ask honest questions, and consider the academic, financial, physical, and interpersonal demands alongside everything that draws you to the profession.",
    "actions": [
      "Talk with or shadow a practicing dentist and pay attention to the full day, not only the procedures.",
      "Compare prerequisites at several schools you could realistically attend.",
      "Write down what attracts you to patient care, precise work, and the responsibility of building long-term trust."
    ],
    "sections": [
      {
        "id": "fit",
        "title": "Decide whether dentistry fits you",
        "summary": "Dentistry brings science, detailed hand skills, communication, business decisions, and long-term patient care into the same profession.",
        "bullets": [
          "Look beyond income, prestige, or family expectations and identify what genuinely draws you to the work.",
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
        ]
      },
      {
        "id": "exposure",
        "title": "Choose experiences that teach you something",
        "summary": "The strongest experiences help you understand dentistry while showing a consistent pattern of service, responsibility, and reflection.",
        "bullets": [
          "Seek exposure to more than one practice setting when the opportunity is available.",
          "Choose service you can sustain and discuss honestly instead of collecting disconnected hours.",
          "Keep a private reflection log of questions, observations, and moments that changed how you understand the profession."
        ]
      },
      {
        "id": "dexterity",
        "title": "Develop your manual skills",
        "summary": "Fine motor control matters in clinical dentistry, and it improves through patient, deliberate practice.",
        "bullets": [
          "Drawing, sculpture, sewing, musical instruments, model building, laboratory work, and crafts can all build precision.",
          "Be prepared to explain how the activity strengthened your patience, control, and ability to improve through repetition."
        ]
      },
      {
        "id": "myths",
        "title": "Leave the common myths behind",
        "summary": "Strong numbers matter, but no single score, activity, or connection can guarantee an acceptance.",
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
    "nextSlug": "roadmap"
  },
  {
    "slug": "roadmap",
    "title": "Dental School Roadmap",
    "eyebrow": "Give every stage enough time to become a strength",
    "description": "Follow the path from your first college courses through acceptance, with practical priorities, warning signs, and room for an intentional gap year.",
    "readingTime": "6 min",
    "stage": "early-college",
    "quickAnswer": "Start with the year you hope to apply, then work backward. Prerequisites, meaningful experiences, DAT preparation, letters, writing, school research, and finances all require time. A strong application is usually built through steady work long before the portal opens.",
    "actions": [
      "Choose a tentative application year and map the major requirements backward from that cycle.",
      "Compare your current preparation with the readiness signals below.",
      "Consider a gap year when the extra time would create a meaningful change, not simply delay the same application."
    ],
    "sections": [
      {
        "id": "timeline",
        "title": "Build your college-to-acceptance timeline",
        "summary": "Each phase has a different purpose. Use this sequence as a guide, then adjust it to your responsibilities, course load, and intended cycle.",
        "bullets": [
          "Begin by protecting your academic foundation before adding more commitments than you can sustain.",
          "Coordinate DAT timing, letters, writing, school research, and application logistics before the portal opens.",
          "Continue planning beyond the interview through decisions, deposits, and the transition into dental school."
        ]
      },
      {
        "id": "readiness",
        "title": "Know when your application is ready",
        "summary": "Readiness cannot guarantee an acceptance. It does show that the major parts of your application are informed, credible, and prepared with enough care.",
        "bullets": [
          "Treat red flags as areas that deserve attention, not as automatic disqualifiers.",
          "Build green flags through consistent work and honest reflection instead of last-minute box-checking.",
          "No school is a true safety, so use readiness to make a better decision rather than predict an outcome."
        ]
      },
      {
        "id": "gap-year",
        "title": "Make a gap year work for you",
        "summary": "A deliberate gap year can strengthen academics, dental exposure, service, finances, testing, or the quality of your application while giving your motivation room to mature.",
        "bullets": [
          "Identify the specific weakness or constraint the added time is meant to address.",
          "Choose measurable work such as targeted coursework, sustained employment or service, a structured DAT plan, or deeper clinical exposure.",
          "Set deadlines for letters, writing, school research, and finances so the year continues moving toward a clear application date."
        ],
        "note": "A gap year has value when it changes the application, not only the calendar."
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
    "nextSlug": "experiences-guide"
  },
  {
    "slug": "experiences-guide",
    "title": "Experiences Guide",
    "eyebrow": "Build depth, then understand what it taught you",
    "description": "Develop meaningful experience through shadowing, service, work, research, leadership, and manual skills without turning the process into a checklist.",
    "readingTime": "3 min",
    "stage": "early-college",
    "quickAnswer": "Choose experiences that bring you closer to patients, dentistry, responsibility, and service. What matters is not simply that you participated, but that you stayed involved long enough to learn, contribute, and explain how the experience shaped you.",
    "actions": [
      "Choose one form of dental exposure and one community commitment you can sustain.",
      "Record a few sentences after moments that challenge your assumptions or strengthen your skills.",
      "Ask what changed in your judgment, perspective, or goals instead of focusing only on the hours."
    ],
    "sections": [
      {
        "id": "shadowing",
        "title": "Shadow with purpose",
        "summary": "Shadowing helps you move beyond assumptions by showing you how dentists make decisions, communicate with patients, and guide a clinical team.",
        "bullets": [
          "Begin with general dentistry before narrowing your view to specialties.",
          "Ask questions at appropriate times while respecting privacy, infection control, and the pace of the office.",
          "Notice why treatment is recommended, how options are explained, and how the team supports anxious patients."
        ]
      },
      {
        "id": "service",
        "title": "Serve a community consistently",
        "summary": "Service becomes meaningful when people can depend on your involvement and you take time to understand what the community actually needs.",
        "bullets": [
          "Non-dental service can demonstrate empathy, reliability, and awareness of barriers just as clearly as dental volunteering.",
          "Be able to explain what the community needed, how you responded, and what you learned from showing up."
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
        "summary": "Research develops curiosity, patience, analytical thinking, and the ability to work through uncertainty when an answer is not immediate.",
        "bullets": [
          "Understand the question, your role, the methods, and what the team learned from the work.",
          "A publication is not the only meaningful result; intellectual ownership, persistence, and an honest understanding of the process matter."
        ]
      },
      {
        "id": "leadership",
        "title": "Lead through responsibility",
        "summary": "Leadership is demonstrated through influence, service, and accountability, not simply by holding a title.",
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
    "nextSlug": "dat-strategy"
  },
  {
    "slug": "dat-strategy",
    "title": "DAT Strategy",
    "eyebrow": "Prepare for the exam and the cycle around it",
    "description": "Understand DAT timing, sections, scoring, costs, and retake rules before choosing a test date or building your study plan.",
    "readingTime": "7 min",
    "stage": "dat-prep",
    "quickAnswer": "Take the DAT after completing the core sciences it covers and early enough that a retake would not derail your application cycle. Establish your baseline, identify whether content or pacing is holding you back, and build a schedule that leaves time to review full-length exams rather than simply complete them.",
    "actions": [
      "Read the current ADA Candidate Guide before paying or scheduling.",
      "Use a baseline assessment to separate content gaps from timing and endurance problems.",
      "Choose a test date that protects focused study time and still fits your application plan."
    ],
    "sections": [
      {
        "id": "role",
        "title": "Understand the DAT's role in your application",
        "summary": "The DAT gives schools a standardized point of comparison, but it is considered alongside your academics, experiences, writing, and fit.",
        "bullets": [
          "Interpret a score within the full application instead of treating it as a promise of acceptance.",
          "Programs may place different weight on the overall result and individual subsections."
        ]
      },
      {
        "id": "sections",
        "title": "Know what the exam measures",
        "summary": "The DAT includes Survey of the Natural Sciences, Perceptual Ability, Reading Comprehension, and Quantitative Reasoning.",
        "bullets": [
          "Build your plan from the current ADA specifications rather than an older preparation outline.",
          "Add timed practice after you have enough content familiarity to understand and learn from the result."
        ]
      },
      {
        "id": "scale",
        "title": "Use the current score scale",
        "summary": "DAT reporting changed on March 1, 2025, from the legacy 1-30 scale to a 200-600 scale in 10-point increments.",
        "bullets": [
          "Use the official concordance material when comparing current scores with older conversations or school statistics.",
          "Do not estimate a conversion when the official table is available."
        ]
      },
      {
        "id": "study-plan",
        "title": "Build a study plan and choose your resources",
        "summary": "A useful study guide gives your preparation structure, but the resource cannot do the learning for you. Begin with a baseline assessment, build a schedule around the areas that need the most work, and leave enough time to practice under exam conditions.",
        "bullets": [
          "Use a baseline assessment to separate content gaps from recall, pacing, and test-stamina problems.",
          "Begin with focused content review, active recall, and targeted questions. Move toward timed sets and full-length exams as the test date approaches.",
          "Keep an error log that records what you missed, why you missed it, and what you will do differently. Return to weak topics instead of repeatedly reviewing material you already know.",
          "I personally used both DAT Bootcamp and DATBooster while preparing for the DAT. They are popular comprehensive options, but compare current sample lessons, access length, practice exams, answer explanations, scheduling support, and price before purchasing.",
          "Use official ADA practice questions, modules, and the full practice test to become familiar with the exam's wording and structure. Avoid stacking several overlapping subscriptions when one well-used system can cover the same need."
        ],
        "note": "I am not affiliated with, sponsored by, or compensated by DAT Bootcamp, DATBooster, or any other DAT preparation company. These names are included as examples, not endorsements."
      },
      {
        "id": "timing",
        "title": "Choose a date that supports the larger plan",
        "summary": "Current ADA guidance favors testing after the covered subjects, especially organic chemistry, and well before the admission cycle.",
        "bullets": [
          "Apply and schedule roughly 60-90 days before your intended date when possible.",
          "Plan around coursework, work, travel, and the time needed to review every full-length exam."
        ]
      },
      {
        "id": "retakes",
        "title": "Treat a retake as a new plan",
        "summary": "The 2026 Candidate Guide lists a 60-day waiting period and a maximum of four administrations in a rolling 12-month period.",
        "bullets": [
          "After three or more attempts, additional permission and proof of a recent application may be required.",
          "Retake only after identifying what went wrong and making a materially different preparation plan.",
          "Verify the current rules in the Candidate Guide before acting."
        ]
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
    "nextSlug": "whole-person-review"
  },
  {
    "slug": "whole-person-review",
    "title": "Whole-Person Review",
    "eyebrow": "Understand how the pieces support one another",
    "description": "See how academics, experiences, character, communication, and school fit work together to present the complete applicant.",
    "readingTime": "3 min",
    "stage": "applying",
    "quickAnswer": "Admissions decisions are not built around one number. Your application becomes credible when academic preparation, informed motivation, service, judgment, and school fit support the same story. Each section should add evidence rather than ask the reader to accept a claim without it.",
    "actions": [
      "Review your application across academic, experiential, and personal areas.",
      "Match every quality you claim with a specific example or outside evidence.",
      "Read each school's mission before deciding whether it belongs on your list."
    ],
    "sections": [
      {
        "id": "overview",
        "title": "See the applicant behind the metrics",
        "summary": "Numbers help demonstrate preparation, while experiences and reflection show how you developed and what you may contribute.",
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
        ]
      },
      {
        "id": "mission",
        "title": "Find mission fit in both directions",
        "summary": "Programs may emphasize community health, rural care, research, public service, academic leadership, or other priorities.",
        "bullets": [
          "Compare those priorities with your actual record instead of inventing alignment for an essay.",
          "Mention a school-specific program only when you understand what it offers and why it matters to you.",
          "Fit must also work for you through location, cost, curriculum, clinical training, and support."
        ]
      },
      {
        "id": "coherence",
        "title": "Let every section describe the same person",
        "summary": "Your experiences, statement, school list, letters, and interview answers should reinforce one another while adding different evidence.",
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
    "nextSlug": "personal-statement-guide"
  },
  {
    "slug": "personal-statement-guide",
    "title": "Personal Statement Guide",
    "eyebrow": "Turn experience into an honest reason for dentistry",
    "description": "Choose the moments that shaped your understanding of dentistry, explain why they mattered, and revise until the statement sounds like you.",
    "readingTime": "3 min",
    "stage": "applying",
    "quickAnswer": "A strong personal statement shows how experience changed your understanding of dentistry and why the profession fits your values, skills, and goals. The reader should learn what brought you to this point and what continues to move you forward.",
    "actions": [
      "List three moments that changed how you understood dentistry or patient care.",
      "Write what each experience taught you before adding narrative detail.",
      "Make sure every paragraph strengthens your answer to why dentistry."
    ],
    "sections": [
      {
        "id": "story",
        "title": "Choose the story that shows development",
        "summary": "The strongest topic is not always the most dramatic. Choose an experience that reveals how you observed, reflected, and developed a more informed commitment to dentistry.",
        "bullets": [
          "Focus on moments that involved a choice, realization, or change rather than summarizing your resume.",
          "Use enough detail to make the experience real, then spend more time explaining what it meant.",
          "Protect patient privacy and remove identifying information."
        ]
      },
      {
        "id": "why",
        "title": "Answer why dentistry with specificity",
        "summary": "Interest in science, service, or working with your hands can be part of the answer, but those ideas become meaningful only when you connect them to informed experience.",
        "bullets": [
          "Explain what draws you to dental care and the responsibility the profession requires.",
          "Show how shadowing, service, work, or conversation helped you understand the field more clearly.",
          "Do not present dentistry as a backup or dismiss another profession to strengthen your choice."
        ]
      },
      {
        "id": "structure",
        "title": "Move from experience to meaning",
        "summary": "A clear statement moves beyond what happened. It shows how the experience shaped your thinking and strengthened your direction.",
        "bullets": [
          "Open with substance instead of forcing a quotation or dramatic scene.",
          "Use transitions to show how one experience prepared you to understand the next.",
          "End with forward direction rather than repeating the introduction."
        ]
      },
      {
        "id": "avoid",
        "title": "Protect your voice from common weaknesses",
        "summary": "Resume repetition, unsupported claims, exaggerated hardship, and broad praise of dentistry can make an otherwise sincere statement feel distant or generic.",
        "bullets": [
          "Do not claim certainty before you had enough exposure to understand the profession.",
          "Do not make income, prestige, or lifestyle the center of your motivation.",
          "Do not let editing remove the language and perspective that make the statement yours."
        ]
      },
      {
        "id": "edit",
        "title": "Revise with a purpose each time",
        "summary": "Separate the work of strengthening your message from the work of polishing individual sentences.",
        "bullets": [
          "First test the argument and order, then the purpose of each paragraph, and finally the language.",
          "Read the statement aloud to find vague phrases and sentences you would never naturally say.",
          "Ask reviewers what they learned about you before asking whether they liked the essay."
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
    "nextSlug": "aadsas-guide"
  },
  {
    "slug": "aadsas-guide",
    "title": "AADSAS Guide",
    "eyebrow": "Prepare the application before the portal creates pressure",
    "description": "Use the verified 2026?27 dates, fees, academic-update windows, and submission guidance to organize the cycle before deadlines begin competing for your attention.",
    "readingTime": "3 min",
    "stage": "applying",
    "quickAnswer": "Prepare your writing, letters, transcripts, activities, school research, and budget before the submission window opens. Submit during the summer when possible, but only when the application is complete and accurate. A rushed early application is still a rushed application.",
    "actions": [
      "Keep official cycle dates and school-specific deadlines in one calendar.",
      "Request letters and transcripts before they can delay the rest of your application.",
      "Price the primary application before deciding how many schools belong on your list."
    ],
    "sections": [
      {
        "id": "dates",
        "title": "Build around the verified 2026?27 dates",
        "summary": "The 2026?27 cycle opens May 12, 2026, and applicants can begin submitting on June 2, 2026. Use these dates to work backward instead of waiting for the portal to set your pace.",
        "bullets": [
          "First academic update window: August 13?September 29, 2026.",
          "Second academic update window: December 1, 2026?February 5, 2027.",
          "Cycle close: February 5, 2027; final official-document summary deadline: February 11, 2027.",
          "Verify dates directly before acting because cycle details can change."
        ]
      },
      {
        "id": "fees",
        "title": "Know the application fees before choosing the list",
        "summary": "The 2026?27 application fee is $264 for the first school and $115 for each additional school. A longer list may create opportunity, but it also adds cost, supplemental work, and more deadlines to manage.",
        "bullets": [
          "Two schools: $379; five schools: $724; ten schools: $1,299.",
          "Supplemental fees are separate and vary by school.",
          "Use the cost planner before expanding the list."
        ]
      },
      {
        "id": "fap",
        "title": "Understand the Fee Assistance Program",
        "summary": "For the 2026?27 cycle, the FAP window was April 15?May 15, 2026, and coverage applied to three dental-school applications. Because the window comes early, it deserves a place in your initial planning.",
        "bullets": [
          "The fee waiver is valued at $494.",
          "Covered applications may need to be submitted together to use the full benefit.",
          "Confirm eligibility, timing, and current terms on the official FAP site."
        ]
      },
      {
        "id": "updates",
        "title": "Plan for academic updates",
        "summary": "Academic-update windows let you report eligible coursework after your initial submission, but they do not replace accurate course entry at the start of the cycle.",
        "bullets": [
          "Plan transcript timing around the official window rather than assuming updates are continuous.",
          "Follow AADSAS instructions for verification and review every entry before submitting it."
        ]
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
        "label": "ADEA AADSAS",
        "url": "https://www.adea.org/godental/Apply/apply-to-adea-aadsas"
      },
      {
        "label": "ADA Dental Admission Test",
        "url": "https://www.ada.org/education/testing/exams/dental-admission-test-dat"
      }
    ],
    "nextSlug": "application-costs"
  },
  {
    "slug": "mistakes-to-avoid",
    "title": "Mistakes to Avoid",
    "eyebrow": "Protect the work you have already invested",
    "description": "Recognize the planning, writing, school-list, DAT, AADSAS, interview, and professionalism mistakes that can create avoidable risk.",
    "readingTime": "3 min",
    "stage": "applying",
    "quickAnswer": "Most preventable problems begin with rushing, shallow school research, generic reflection, weak tracking, or expecting one strong metric to carry the entire application. Slow down where accuracy matters, and make each decision support the applicant you are presenting.",
    "actions": [
      "Keep deadlines, requirements, and submissions in one reliable tracker.",
      "Remove any school you would not genuinely attend.",
      "Match every important claim in your writing with specific evidence."
    ],
    "sections": [
      {
        "id": "timing",
        "title": "Do not apply before the foundation is ready",
        "summary": "An early date cannot make up for an unresolved academic concern, a rushed DAT, limited exposure, or writing that has not been fully developed.",
        "bullets": [
          "Choose your cycle based on readiness rather than pressure from classmates or a preferred timeline.",
          "Leave room for transcripts, letters, verification, and supplemental applications."
        ]
      },
      {
        "id": "school-list",
        "title": "Build a list around fit, not prestige",
        "summary": "A list based only on rankings, location, or reach schools can overlook mission, residency preference, cost, and whether you would actually thrive there.",
        "bullets": [
          "Research in-state preference and school mission.",
          "Estimate the full application cost before adding another school.",
          "Do not apply anywhere you would refuse to attend."
        ]
      },
      {
        "id": "writing",
        "title": "Replace broad claims with evidence",
        "summary": "Saying you want to help people or enjoy science offers little insight by itself. A specific experience and honest reflection show how those values developed.",
        "bullets": [
          "Use concrete decisions, observations, and lessons.",
          "Avoid repeating the same story across every section.",
          "Proofread names, programs, and school-specific references."
        ]
      },
      {
        "id": "letters",
        "title": "Choose recommendation writers who know your work",
        "summary": "A well-known or senior writer is not automatically the strongest choice. The letter becomes useful when the writer can describe your work, character, and growth with detail.",
        "bullets": [
          "Confirm each school's letter requirements.",
          "Ask early and provide useful context, deadlines, and submission instructions.",
          "Choose writers who can support their assessment with specific examples."
        ]
      },
      {
        "id": "dat-aadsas",
        "title": "Prevent DAT and AADSAS errors",
        "summary": "Testing before you are ready, using an outdated score scale, entering coursework inaccurately, or overlooking processing time can create problems that careful planning would have prevented.",
        "bullets": [
          "Use current official guides rather than old forum summaries.",
          "Preserve copies of submissions and confirmations.",
          "Do not submit entries you have not reviewed simply to be early."
        ]
      },
      {
        "id": "interview",
        "title": "Let professionalism support your preparation",
        "summary": "Over-rehearsed answers, shallow school research, lateness, casual communication, or dismissive behavior can weaken the credibility you worked to build.",
        "bullets": [
          "Practice frameworks and examples instead of memorized speeches.",
          "Treat every interaction as part of your professional presence.",
          "For ethical questions, explain the competing responsibilities and how you reached your decision."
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
    "nextSlug": "interviews"
  },
  {
    "slug": "interviews",
    "title": "Dental School Interviews",
    "eyebrow": "Bring your experiences into the conversation",
    "description": "Prepare for traditional, panel, MMI, open-file, closed-file, and virtual interviews while keeping your answers natural and specific.",
    "readingTime": "4 min",
    "stage": "interviewing",
    "quickAnswer": "Know your application, study the school, prepare flexible examples, and practice explaining your reasoning aloud. Listen carefully and adapt to the question in front of you. The goal is not a perfect script; it is a clear, thoughtful conversation.",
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
        "summary": "Schools may use one-on-one or panel conversations, multiple mini interviews, group exercises, or asynchronous video responses. The format changes, but your responsibility to listen and respond thoughtfully does not.",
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
        "summary": "Treat these as separate areas of preparation. Strong content is easier to communicate when the practical details are already under control.",
        "bullets": [
          "Content: application review, school research, examples, and questions for the program.",
          "Delivery: concise structure, natural pacing, listening, and follow-up handling.",
          "Logistics: route or connection, time zone, attire, technology, materials, and contact details."
        ]
      },
      {
        "id": "questions",
        "title": "Build answers from experience and reflection",
        "summary": "Common questions explore motivation, fit, strengths, setbacks, teamwork, ethics, and current issues. Begin with a clear point, then use an experience to show how you reached it.",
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
    "nextSlug": "dress-and-professionalism"
  },
  {
    "slug": "dress-and-professionalism",
    "title": "Dress & Professionalism",
    "eyebrow": "Prepare the details so they do not compete with you",
    "description": "Plan attire, grooming, etiquette, arrival, follow-up, and virtual-interview logistics so your preparation remains the focus.",
    "readingTime": "3 min",
    "stage": "interviewing",
    "quickAnswer": "Choose a conservative business-professional presentation, test the logistical details, and treat each person you meet with consistent respect. Professionalism is not one impressive moment; it is a pattern of small decisions that shows you are prepared and dependable.",
    "actions": [
      "Try on the complete outfit early enough to correct fit or comfort problems.",
      "Prepare travel or virtual technology with a backup plan.",
      "Practice introductions, names, and a concise thank-you message."
    ],
    "sections": [
      {
        "id": "attire",
        "title": "Choose attire that lets you focus",
        "summary": "A well-fitted suit or equivalent business-professional outfit in a restrained palette is the safest choice unless a school gives different guidance.",
        "bullets": [
          "Prioritize fit, comfort, and neat condition over brand or price.",
          "Choose professional shoes that remain comfortable during tours or extended standing.",
          "Carry only what you need in a simple, organized bag or portfolio."
        ]
      },
      {
        "id": "details",
        "title": "Keep grooming and accessories intentional",
        "summary": "Details should support a polished presentation without drawing attention away from the conversation.",
        "bullets": [
          "Choose understated accessories and avoid strong fragrance.",
          "Keep hair, facial hair, nails, and clothing clean and well maintained.",
          "Prepare for the weather so outerwear does not become a last-minute problem."
        ]
      },
      {
        "id": "etiquette",
        "title": "Show professionalism in every interaction",
        "summary": "How you listen, wait, handle uncertainty, and treat staff, students, and other applicants says as much as a prepared interview response.",
        "bullets": [
          "Arrive with enough buffer to handle predictable delays.",
          "Use names when you know them and make space for others in group conversations.",
          "Keep phone use out of sight unless directed otherwise."
        ]
      },
      {
        "id": "follow-up",
        "title": "Keep the thank-you message brief and specific",
        "summary": "A thoughtful thank-you can reinforce your appreciation, but it should not become repeated contact or an attempt to repair the interview afterward.",
        "bullets": [
          "Follow the school's stated policy for post-interview communication.",
          "Reference one meaningful part of the conversation and proofread carefully."
        ]
      },
      {
        "id": "virtual",
        "title": "Treat the virtual setting as part of the interview",
        "summary": "The same professional expectations apply online, with added responsibility for audio, lighting, framing, and connection quality.",
        "bullets": [
          "Use a quiet, uncluttered space with front-facing light.",
          "Test the exact device, browser, microphone, camera, and platform.",
          "Place the camera near eye level and practice looking toward it while speaking.",
          "For recorded responses, practice concise structure under the platform's real time limits."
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
    ]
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
    description: "Turn published fees and your own assumptions into a working budget.",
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
