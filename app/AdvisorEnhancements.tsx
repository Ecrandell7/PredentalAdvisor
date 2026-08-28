"use client";

import {
  AlertTriangle,
  ArrowRight,
  BadgeDollarSign,
  BookOpenCheck,
  CalendarDays,
  CheckCircle2,
  CircleDollarSign,
  ExternalLink,
  FileCheck2,
  Flag,
  GraduationCap,
  HeartHandshake,
  Landmark,
  MapPinned,
  PiggyBank,
  ReceiptText,
  RotateCcw,
  School,
  ShieldAlert,
  Sparkles,
  Target,
  Trophy,
  UserRoundCheck,
  WalletCards,
} from "lucide-react";
import Link from "next/link";
import verifiedApplicationValues from "./data/verifiedApplicationValues";

const values = verifiedApplicationValues as typeof verifiedApplicationValues & Record<string, any>;
const dat = values.dat;
const aadsas = values.aadsas;
const fap = values.feeAssistanceProgram;
const planning = values.costPlanning;

function SourceLinks({ links }: { links: Array<{ label: string; url: string }> }) {
  return (
    <div className="enhancement-sources" aria-label="Official sources">
      {links.map((link) => (
        <a href={link.url} key={link.url} target="_blank" rel="noreferrer">
          {link.label} <ExternalLink size={13} />
        </a>
      ))}
    </div>
  );
}

export function DatCostReference({ compact = false }: { compact?: boolean }) {
  const fees = [
    {
      label: "DAT examination",
      value: dat.examFee.display,
      note: "Your initial fee includes score reporting to the programs selected when you apply.",
      icon: BadgeDollarSign,
    },
    {
      label: "Additional score report (optional)",
      value: dat.additionalScoreReportFee.display,
      note: "This fee applies when you request a report after the initial application.",
      icon: ReceiptText,
    },
    {
      label: "Score audit (optional)",
      value: dat.scoreAuditFee.display,
      note: "Must be requested within 30 days of the report date.",
      icon: FileCheck2,
    },
    {
      label: "Eligibility extension (optional)",
      value: dat.eligibilityExtensionFee.display,
      note: "Adds 45 days and is available once per submitted application.",
      icon: CalendarDays,
    },
  ];

  return (
    <div className={`dat-cost-reference ${compact ? "compact" : ""}`} id="dat-cost-reference">
      <div className="enhancement-heading">
        <span className="eyebrow">2026 official DAT costs</span>
        <h3>Review the full cost before scheduling the DAT.</h3>
        <p>The exam fee is non-refundable and non-transferable. Review rescheduling fees and possible sales tax before you pay.</p>
      </div>

      <div className="cost-reference-grid">
        {fees.map(({ label, value, note, icon: Icon }) => (
          <article className="cost-reference-card" key={label}>
            <span className="enhancement-icon"><Icon size={20} /></span>
            <small>{label}</small>
            <strong>{value}</strong>
            <p>{note}</p>
          </article>
        ))}
      </div>

      <div className="reschedule-reference">
        <div>
          <span className="enhancement-icon"><RotateCcw size={19} /></span>
          <span>
            <small>Rescheduling</small>
            <strong>Earlier changes cost less</strong>
          </span>
        </div>
        <dl>
          <div><dt>30+ business days</dt><dd>{dat.rescheduleFees.thirtyPlusBusinessDays.display}</dd></div>
          <div><dt>5–29 business days</dt><dd>{dat.rescheduleFees.fiveToTwentyNineBusinessDays.display}</dd></div>
          <div><dt>1–4 business days</dt><dd>{dat.rescheduleFees.oneToFourBusinessDays.display}</dd></div>
        </dl>
      </div>

      <div className="dat-cost-notes">
        <article>
          <BookOpenCheck size={20} />
          <div>
            <strong>Official practice materials</strong>
            <p>{dat.practiceModuleFee.display} per module or {dat.fullPracticeTestFee.display} for the full six-module practice test.</p>
          </div>
        </article>
        <article>
          <HeartHandshake size={20} />
          <div>
            <strong>Partial fee waiver</strong>
            <p>{dat.feeWaiverPercent.display} of the exam fee for eligible first-time candidates, plus one full practice test.</p>
          </div>
        </article>
        <article className="warning-note">
          <ShieldAlert size={20} />
          <div>
            <strong>Late arrival or no-show</strong>
            <p>Missing the appointment or arriving too late for admission can cost the full examination fee.</p>
          </div>
        </article>
      </div>

      {!compact && (
        <SourceLinks
          links={[
            { label: "2026 ADA Candidate Guide", url: dat.examFee.sourceUrl },
            { label: "Official ADA practice tests", url: dat.practiceModuleFee.sourceUrl },
          ]}
        />
      )}
    </div>
  );
}

const timeline = [
  {
    year: "First year",
    focus: "Protect your academic foundation",
    actions: ["Plan your introductory science courses in a sequence you can manage well.", "Use shadowing and conversations with dentists to understand the profession beyond its procedures.", "Build reliable study habits before your coursework becomes more demanding."],
    watch: "Develop your study routine early. The habits you build now can support you through advanced college courses and the faster pace of dental school.",
  },
  {
    year: "Second year",
    focus: "Build depth and relationships",
    actions: ["Continue your prerequisites and pay attention to the direction of both your overall and science GPAs.", "Stay involved in service and dental exposure long enough to learn and grow from them.", "Build genuine relationships with faculty before you need recommendation letters."],
    watch: "Choose commitments you care about instead of adding activities only to make your list longer. Staying involved gives you more time to contribute and learn.",
  },
  {
    year: "Junior year",
    focus: "Connect your coursework, DAT plan, and application timeline",
    actions: ["Complete the courses that cover the subjects tested on the DAT.", "Begin structured DAT preparation when your course load allows enough time to study well.", "Compare your completed and planned coursework with the requirements of programs you may pursue."],
    watch: "Leave enough time to prepare for the DAT and, if needed, retake it without disrupting your planned application cycle.",
  },
  {
    year: "Pre-application year",
    focus: "Prepare your application before the cycle opens",
    actions: ["Draft your activity descriptions and personal statement.", "Find a few trusted mentors early. Depending on the professor or dentist, they may ask for your CV or a draft of your statement so they can refine it. Ask each recommender about their preferences, and remember that many dental school applications require two letters from academic professors and one from a dentist.", "Build a school list that you have researched and can afford."],
    watch: "An early submission helps only when the application is complete, accurate, and ready for review.",
  },
  {
    year: "Application cycle",
    focus: "Submit carefully and stay organized throughout the cycle",
    actions: ["Track the deadlines.", "Give each supplemental the same care as the primary application.", "Preserve copies of every submission and confirmation."],
    watch: "Check each program's status regularly so a missing document or unanswered message does not delay your application.",
  },
  {
    year: "Interview and decisions",
    focus: "Prepare to discuss your experiences, judgment, and fit",
    actions: ["Know every part of your submitted application.", "Research each program beyond its homepage.", "Practice flexible stories, ethical reasoning, and follow-up questions."],
    watch: "Practice enough to feel prepared while keeping your answers natural and responsive.",
  },
  {
    year: "Acceptance and transition",
    focus: "Compare your options and finish the journey responsibly",
    actions: ["Review cost, curriculum, clinical training, location, and support.", "Track deposits, health requirements, housing, and cost of living.", "Maintain academic and professional commitments through matriculation."],
    watch: "Celebrate your acceptance, then compare your offers carefully and choose the school that best fits your goals and circumstances.",
  },
];

export function RoadmapTimeline() {
  const renderAction = (action: string) => {
    const emphasizedText = "two letters from academic professors and one from a dentist";
    if (!action.includes(emphasizedText)) return action;
    const [before, after] = action.split(emphasizedText);
    return <span>{before}<strong>{emphasizedText}</strong>{after}</span>;
  };

  return (
    <div className="roadmap-enhancement" aria-label="College-to-acceptance timeline">
      <div className="timeline-track">
        {timeline.map((phase, index) => (
          <article className={index === timeline.length - 1 ? "timeline-card acceptance" : "timeline-card"} key={phase.year}>
            <div className="timeline-node"><span>{String(index + 1).padStart(2, "0")}</span></div>
            <div className="timeline-card-body">
              <span className="eyebrow">{phase.year}</span>
              <h3>{phase.focus}</h3>
              <ul>
                {phase.actions.map((action) => <li key={action}><CheckCircle2 size={15} />{renderAction(action)}</li>)}
              </ul>
              <p className="timeline-watch"><AlertTriangle size={15} /><span><strong>Considerations:</strong> {phase.watch}</span></p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

const redFlags = [
  ["You need a clearer view of the daily work", "You cannot yet explain what dentists do throughout a full day or what you learned from your dental exposure."],
  ["Your recent grades still need attention", "Your recent overall or science grades raise concerns, and you do not yet have a clear improvement plan."],
  ["Your reason for dentistry is still too general", "Your explanation relies on prestige, income, or a general desire to help without showing what you understand about dental work."],
  ["Important parts of the process are still unclear", "School requirements, DAT timing, AADSAS steps, or likely costs are still largely unknown."],
  ["The application is being built around a deadline", "Your writing, letters, school list, or budget is being assembled primarily to meet a date."],
];

const greenFlags = [
  ["You can reflect on meaningful dental experience", "You can explain what you observed, how it changed your assumptions, and why the work still fits you."],
  ["Your recent work shows academic readiness", "Your recent record shows steady performance or a credible upward trajectory in demanding coursework."],
  ["Your motivation is specific to dentistry", "You can connect specific experiences to the clinical, interpersonal, and service dimensions of dentistry."],
  ["Your recommenders know your work", "Your evaluators know your work directly and can speak to qualities beyond a course grade."],
  ["Your plan is researched and realistic", "Your timeline, school list, application costs, and alternatives are researched and financially possible."],
];

export function ReadinessFlags() {
  return (
    <div className="readiness-flags">
      <div className="flag-column red-flags">
        <div className="flag-heading"><ShieldAlert size={21} /><span><small>Areas to review</small><strong>Concerns to address before applying</strong></span></div>
        {redFlags.map(([title, text]) => <article key={title}><AlertTriangle size={17} /><div><h3>{title}</h3><p>{text}</p></div></article>)}
      </div>
      <div className="flag-column green-flags">
        <div className="flag-heading"><Trophy size={21} /><span><small>Areas of strength</small><strong>What to build toward</strong></span></div>
        {greenFlags.map(([title, text]) => <article key={title}><CheckCircle2 size={17} /><div><h3>{title}</h3><p>{text}</p></div></article>)}
      </div>
    </div>
  );
}

const interviewQuestions = [
  {
    title: "Tell Me About Yourself",
    icon: UserRoundCheck,
    approach: "Briefly explain who you are, what shaped your interest in dentistry, and what brought you to this interview.",
    watch: "Do not recite your resume. Add context or reflection that the written application does not show.",
  },
  {
    title: "Why Dentistry?",
    icon: Sparkles,
    approach: "Use specific exposure, service, work, or personal experience to explain what you understand about dentistry and why it fits you.",
    watch: "A general desire to help people becomes credible only when you connect it to dentistry-specific experience.",
  },
  {
    title: "Why This School?",
    icon: School,
    approach: "Name the programs, clinical opportunities, values, research, or community work that connects this school to your goals.",
    watch: "Avoid praise that could be copied into an answer for any school.",
  },
  {
    title: "Describe an Ethical Dilemma",
    icon: ShieldAlert,
    approach: "Identify stakeholders, clarify missing information, weigh competing duties, and explain a defensible next step.",
    watch: "Do not jump to the answer you think the interviewer wants without showing your reasoning.",
  },
  {
    title: "Strengths and Weaknesses",
    icon: Target,
    approach: "Support a relevant strength with evidence. Choose a genuine growth area and explain what you are doing about it.",
    watch: "A disguised strength is not a credible weakness.",
  },
  {
    title: "Describe a Time You Failed",
    icon: Flag,
    approach: "Choose a meaningful example, take responsibility, name what changed, and show how you applied the lesson afterward.",
    watch: "Do not blame others or choose an example with no real consequence or learning.",
  },
];

export function InterviewQuestionGrid() {
  return (
    <div className="interview-question-grid" aria-label="Common interview questions">
      {interviewQuestions.map(({ title, icon: Icon, approach, watch }) => (
        <article key={title}>
          <span className="enhancement-icon"><Icon size={21} /></span>
          <h3>{title}</h3>
          <p>{approach}</p>
          <div><AlertTriangle size={14} /><span><strong>Considerations:</strong> {watch}</span></div>
        </article>
      ))}
    </div>
  );
}

const schoolListChecks = [
  ["Mission fit", "Write down the specific experiences, goals, or values that connect you to this program.", Target],
  ["Residency preference", "Verify in-state preference, citizenship rules, and whether the program meaningfully considers your applicant type.", MapPinned],
  ["Prerequisites and deadlines", "Confirm every required course, letter, test, and school-specific date before paying to apply.", FileCheck2],
  ["Affordability", "Compare application fees, tuition, living costs, travel, deposits, aid, and realistic borrowing.", WalletCards],
  ["Location and support", "Consider clinical setting, community, housing, transportation, and proximity to the people who support you.", HeartHandshake],
] as const;

export function SchoolListChecklist() {
  return (
    <section className="section school-list-guidance" aria-labelledby="school-list-check-heading">
      <div className="section-heading split-heading">
        <div><span className="eyebrow">Before you add a program</span><h2 id="school-list-check-heading">Build a list you can explain and afford.</h2></div>
        <p>Add a program when it fits your preparation, priorities, budget, and circumstances—not simply because you recognize its name.</p>
      </div>
      <div className="school-check-grid">
        {schoolListChecks.map(([title, text, Icon]) => <article key={title}><span className="enhancement-icon"><Icon size={20} /></span><h3>{title}</h3><p>{text}</p></article>)}
      </div>
      <div className="school-list-warning">
        <ShieldAlert size={21} />
        <div><strong>Signs that a school may not belong on the list</strong><p>Reconsider a list built mainly on rankings, one that ignores residency preference or prerequisites, or any program you are treating as a guaranteed safety.</p></div>
        <Link href="/application-costs">Review application costs <ArrowRight size={15} /></Link>
      </div>
    </section>
  );
}

export function ApplicationCostsReference() {
  const officialHighlights = [
    ["DAT examination", dat.examFee.display, "2026 official fee", CircleDollarSign],
    ["AADSAS first school", aadsas.fees.firstSchool.display, "2026–27 official fee", Landmark],
    ["Each additional school", aadsas.fees.additionalSchool.display, "Added after the first", GraduationCap],
    ["Typical seat deposit", planning.seatDepositRange.display, "Official ADEA range", PiggyBank],
  ] as const;

  return (
    <>
      <section className="section application-cost-overview" id="official-costs">
        <div className="section-heading split-heading">
          <div><span className="eyebrow">Official costs at a glance</span><h2>Begin with the fees you know you will need to pay.</h2></div>
          <p>Start with the required DAT and AADSAS fees, then account for the additional expenses that vary by applicant and school.</p>
        </div>
        <div className="official-cost-grid">
          {officialHighlights.map(([label, value, note, Icon]) => <article key={label}><Icon size={21} /><small>{label}</small><strong>{value}</strong><p>{note}</p></article>)}
        </div>
      </section>

      <section className="section cost-reference-section" id="dat-costs">
        <DatCostReference />
      </section>

      <section className="section aadsas-cost-section" id="aadsas-costs">
        <div className="section-heading split-heading">
          <div><span className="eyebrow">ADEA AADSAS</span><h2>Every additional school changes both the cost and the workload.</h2></div>
          <p>The first school costs {aadsas.fees.firstSchool.display}; every additional school adds {aadsas.fees.additionalSchool.display}. Supplemental fees may be separate.</p>
        </div>
        <div className="aadsas-formula">
          <article><small>1 school</small><strong>{aadsas.fees.firstSchool.display}</strong><span>Official first designation</span></article>
          <article><small>2 schools</small><strong>{aadsas.fees.examples.twoSchools.display}</strong><span>{aadsas.fees.examples.twoSchools.formula}</span></article>
          <article><small>5 schools</small><strong>{aadsas.fees.examples.fiveSchools.display}</strong><span>{aadsas.fees.examples.fiveSchools.formula}</span></article>
          <article><small>10 schools</small><strong>{aadsas.fees.examples.tenSchools.display}</strong><span>{aadsas.fees.examples.tenSchools.formula}</span></article>
        </div>
        <div className="canadian-cost-note"><Landmark size={20} /><div><strong>Participating Canadian schools</strong><p>{aadsas.canadianProgramDiscount.display}. {aadsas.canadianProgramDiscount.note}</p></div></div>
        <SourceLinks links={[{ label: "ADEA AADSAS fee guidance", url: aadsas.fees.firstSchool.sourceUrl }]} />
      </section>

      <section className="section fap-section" id="fee-assistance">
        <div className="fap-panel">
          <div><span className="eyebrow">Fee Assistance Program</span><h2>Help with the cost of applying to dental school.</h2><p>This ADEA program helps eligible applicants cover the cost of three dental school applications through ADEA AADSAS. The {fap.nextCycleLanguage.display.toLowerCase()}</p></div>
          <div className="fap-facts">
            <span><small>Waiver value</small><strong>{fap.waiverValue.display}</strong></span>
            <span><small>Coverage</small><strong>{fap.coverage.display}</strong></span>
            <span><small>Use after approval</small><strong>{fap.postApprovalSubmissionWindow.display}</strong></span>
          </div>
          <p className="fap-note">Awards are limited and first-come, first-served, so apply as soon as the next cycle opens. Approved applicants must submit the covered schools together within the stated window.</p>
          <SourceLinks links={[{ label: "ADEA Fee Assistance Program", url: fap.applicationWindow.sourceUrl }]} />
        </div>
      </section>

      <section className="section hidden-costs-section" id="variable-costs">
        <div className="section-heading split-heading">
          <div><span className="eyebrow">Often-missed expenses</span><h2>Plan for costs beyond the required fees.</h2></div>
          <p>These expenses can vary widely. Confirm current fees with each school and include the categories that apply to your application.</p>
        </div>
        <div className="hidden-cost-grid">
          <article><ReceiptText size={20} /><h3>Supplemental fees</h3><strong>{planning.supplementalFeeRange.display}</strong><p>Fees vary by school and are charged separately from the AADSAS application fee.</p></article>
          <article><BookOpenCheck size={20} /><h3>DAT preparation</h3><strong>{dat.practiceModuleFee.display}–{dat.fullPracticeTestFee.display}</strong><p>These are official ADA practice-material prices. Commercial preparation courses and subscriptions cost extra.</p></article>
          <article><MapPinned size={20} /><h3>Interview travel</h3><strong>Varies by trip</strong><p>Include airfare or mileage, lodging, food, local transportation, and parking for each in-person interview.</p></article>
          <article><FileCheck2 size={20} /><h3>Transcripts</h3><strong>Varies by school</strong><p>Fees depend on each registrar and how many colleges you attended.</p></article>
          <article><UserRoundCheck size={20} /><h3>Professional attire</h3><strong>Varies by need</strong><p>Budget based on what you already own, the interview format, and whether you need new pieces or alterations.</p></article>
          <article><PiggyBank size={20} /><h3>Seat deposit</h3><strong>{planning.seatDepositRange.display}</strong><p>Typical official ADEA range after acceptance.</p></article>
        </div>
      </section>

      <section className="section cost-planner-cta">
        <div><span className="eyebrow">Build your budget</span><h2>See how application costs can add up.</h2><p>Use the calculator to include your school list, DAT preparation, interview travel, attire, deposit, and a financial buffer.</p></div>
        <Link className="button button-primary" href="/cost-planner">Open the cost planner <ArrowRight size={17} /></Link>
      </section>
    </>
  );
}
